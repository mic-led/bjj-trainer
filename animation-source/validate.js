// Read-only diagnostics for legacy and articulated clips.
const fs=require('fs');
const rig=require('./build');
const mobility=require('./mobility');
const {flexion,plantPoint,groundHeight}=require('./refine');
const {V,T,anchor,localPoint,caps,near,pen,pick,best,LEN,selfK}=rig;
const {crossings}=require('./sweep');
const {socket}=require('./dynamics');
const {Vector3,Quaternion}=T;
function decode(m){
  const bytes=Buffer.from(m.d,'base64');
  if(!bytes.length || bytes.length%152) throw Error('Incomplete frame');
  const data=new Int16Array(bytes.buffer,bytes.byteOffset,bytes.length/2);
  const count=data.length/76;
  if(m.i.length<2 || m.i.length!==m.c.length || m.i[0]!==(m.way||0) || m.i.at(-1)!==count-1 ||
     m.i.some((n,i)=>!Number.isInteger(n)||i&&n<=m.i[i-1]) ||
     m.pressure!=null && Buffer.from(m.pressure,'base64').length!==42*count ||
     m.feet && m.feet.length!==12*count ||
     m.spine && m.spine.length!==8*count) throw Error('Invalid timeline');
  function rotation(array,offset){
    const q=new Quaternion().fromArray(array,offset);
    if(!Number.isFinite(q.length()) || Math.abs(q.length()-30000)>3) throw Error('Invalid rotation');
    return q.normalize();
  }
  return Array.from({length:count},(_,k)=>[0,1].map(j=>{
    const offset=k*76+j*38;
    const feet=m.feet && [0,1].map(side=>{
      const v=new Vector3().fromArray(m.feet,k*12+j*6+side*3);
      if(!(Math.abs(v.length()-30000)<2))throw Error('Invalid foot direction');
      return v.normalize();
    });
    return {feet,points:Array.from({length:11},(_,n)=>new Vector3().fromArray(data,offset+n*3).divideScalar(40)),
      q:rotation(data,offset+33),s:data[offset+37]/1000,
      spine:m.spine?rotation(m.spine,k*8+j*4):undefined};
  }));
}
function sample(a,b,t){
  const p=a.points.map((v,j)=>v.clone().lerp(b.points[j],t));
  const body={feet:a.feet?.map((v,i)=>v.clone().lerp(b.feet[i],t).normalize()),h:p[0],J:p.slice(1,5),E:p.slice(5,9),q:a.q.clone().slerp(b.q,t),
    spine:a.spine?.clone().slerp(b.spine,t),s:a.s+(b.s-a.s)*t,sh:LEN.map(()=>V(0,0,0))};
  // Playback interpolates both shoulder positions in world space.
  for(let j=0;j<2;j++){
    const delta=p[9+j].clone().sub(anchor(body,j)).applyQuaternion(body.q.clone().invert());
    if(body.spine) delta.applyQuaternion(body.spine.clone().invert());
    body.sh[j]=delta;
  }
  return body;
}

function audit(id,m,subdivisions=4,anatomy=false){
  let lastPair;
  const F=decode(m), source=require('./moves/'+id), peaks={};
  rig.setLoose(source.rig?.loose);
  rig.setSoft(source.rig?.soft);
  if(source.steps.filter(s=>!s.pose.startsWith('~')).length!==m.i.length) throw Error(id+' step count');
  const record=(name,value,part)=>{
    if(!Number.isFinite(value)) throw Error(id+' non-finite '+name);
    if(value>0 && (!peaks[name]||value>peaks[name].value)) peaks[name]={value,frame,part};
  };
  const plants=(source.rig?.plants||[]).map(([who,key,start,end])=>({who,key,start:m.i[start-1],end:m.i[end-1]}));
  const keys=source.steps.filter(s=>!s.pose.startsWith('~'));
  // Legacy sources have no explicit plants. Only infer an ankle hold if
  // every authored target in the interval stays at the same mat point.
  if(!source.rig?.plants){
    const goals=[];
    let depth;
    for(const s of source.steps){
      depth=s.depth||depth;
      const z=depth.split('/').map(row=>row.trim().split(/\s+/).map(Number));
      const feet=s.pose.replace('~','').split('/').flatMap((row,j)=>{
        const values=row.trim().split(/\s+/).map(Number);
        return [0,1].map(side=>{
          const slot=values[3]>0?side:1-side;
          return [values[8+slot*2],200-values[9+slot*2],z[j][6+slot]];
        });
      });
      goals.push(feet);
    }
    for(let i=1;i<keys.length;i++){
      const span=goals.slice(source.steps.indexOf(keys[i-1]),source.steps.indexOf(keys[i])+1);
      span[0].forEach(([x,y,z],j)=>{
        if(y<=7&&span.every(row=>row[j][0]===x&&row[j][1]===y&&row[j][2]===z))
          plants.push({who:Math.floor(j/2),key:j%2?'Lk':'Rk',start:m.i[i-1],end:m.i[i]});
      });
    }
  }
  const grips=keys.map(s=>rig.patt(s.grips));
  // Identical grip commands at consecutive keys imply a hold unless an
  // intermediate pose releases it. Changed target coordinates can mean regrip.
  const signature=g=>JSON.stringify(g);
  const persistent=keys.slice(1).map((key,i)=>{
    const span=source.steps.slice(source.steps.indexOf(keys[i])+1,source.steps.indexOf(key)+1);
    return grips[i].filter(g=>span.every(s=>rig.patt(s.grips).some(h=>signature(g)===signature(h))));
  });
  let frame=0,step=0,previous;
  // Only the last pose of a still is ever shown.
  if(source.still) step=m.i.length-2;
  for(let n=source.still?(F.length-1)*subdivisions:0;n<=(F.length-1)*subdivisions;n++){
    frame=n/subdivisions;
    const k=Math.floor(frame),next=Math.min(k+1,F.length-1);
    const pair=F[k].map((a,j)=>sample(a,F[next][j],frame-k));
    if(anatomy){
      mobility.inspect(rig,pair,lastPair,record);
      if(n%subdivisions===0)lastPair=pair;
    }
    if(n%subdivisions===0){
      const current=pair.map(caps);
      if(previous) for(const event of crossings(rig,previous,current,.35)){
        frame=k-1+event.t;
        record('swept',event.depth,event.parts);
      }
      frame=k;
      previous=current;
    }
    for(const [j,key,start,end] of source.rig?.floorLocks||[]){
      if(frame>=m.i[start-1] && frame<=m.i[end-1])
        record('floorLock',Math.abs(pick(pair[j],key)[0].a.y-groundHeight[key[1]]),j+key);
    }
    const [depth,parts]=pen(pair);
    record('overlap',-depth,parts);
    while(frame>m.i[step+1]) step++;
    const a=m.i[step],b=m.i[step+1];
    // Match the player's smoothstep clock to estimate peak point speed.
    const seconds=Math.min(1.9,Math.max(.9,(b-a)*.042));
    const u=.5-Math.sin(Math.asin(1-2*(frame-a)/(b-a))/3);
    const rate=(b-a)*6*u*(1-u)/seconds;
    const active=frame===a?m.c[step]:frame===b?m.c[step+1]:
      m.c[step].filter(c=>m.c[step+1].some(d=>c.a===d.a&&c.b===d.b&&c.o===d.o));
    for(const c of active){
      if(!c.b) continue;
      const x=pick(pair[0],c.a);
      const gap=c.b==='mat'?Math.min(...x.map(l=>Math.min(l.a.y-l.r1,l.z.y-l.r2))):
        best(x,pick(pair[c.o?0:1],c.b)).g;
      record('contactGap',gap,c.a+'-'+c.b);
    }
    for(const g of frame===a?grips[step]:frame===b?grips[step+1]:persistent[step]){
      const point=pair[g.me][g.L[0]][g.L[1]],other=pair[g.on];
      let error;
      if(g.loc) error=point.distanceTo(localPoint(other,g.loc.clone()));
      else if(g.back) error=point.distanceTo(rig.seat(other,g,g.L[0]));
      else{
        const c=caps(other).find(v=>v.n===g.part);
        const radius=c.r1+(c.r2-c.r1)*g.u+(g.L[0]==='E'?5.2:5.6);
        error=Math.abs(point.distanceTo(c.a.clone().lerp(c.z,g.u))-radius);
      }
      record('gripError',error,g.me+g.L.join('')+'>'+g.part);
    }
    for(const p of plants) if(frame>=p.start&&frame<=p.end){
      const v=plantPoint(pair[p.who],p.key);
      if(!p.origin) p.origin=v.clone();
      record('slide',Math.hypot(v.x-p.origin.x,v.z-p.origin.z),p.who+p.key);
      record('lift',v.y-groundHeight[p.key[1]],p.who+p.key);
    }
    pair.forEach((body,j)=>{
      const C=caps(body);
      const gap=Math.min(...C.flatMap(c=>[c.a.y-c.r1,c.z.y-c.r2]));
      record('floor',-gap,j);
      // A partner underneath can also provide support.
      let clearance=gap;
      if(gap>0) for(const x of C) for(const y of caps(pair[1-j])){
        const m=near(x,y);
        if(m.v.y>0) clearance=Math.min(clearance,m.v.length()-m.R);
      }
      record('unsupported',clearance,j);
      for(let l=0;l<C.length;l++)for(let r=l+1;r<C.length;r++)if(selfK(C[l],C[r])){
        const m=near(C[l],C[r]);
        record('self',selfK(C[l],C[r])*m.R-m.v.length(),j+C[l].n+'/'+C[r].n);
      }
      body.J.forEach((v,h)=>{
        const x=anchor(body,h).sub(v),y=body.E[h].clone().sub(v);
        const part=j+['Ru','Lu','Rt','Lt'][h];
        if(body.spine) record('swing',socket(rig,body,h),part);
        record('stretch',Math.max(Math.abs(x.length()-LEN[h]),Math.abs(y.length()-LEN[h])),part);
        record('overbend',180-x.angleTo(y)*180/Math.PI-flexion[h],part);
      });
      F[k][j].points.forEach((v,h)=>{
        const jump=v.distanceTo(F[next][j].points[h]);
        record('jump',jump,j+':'+h);
        record('speed',jump*rate,j+':'+h);
      });
    });
  }
  return {id,frames:F.length,peaks};
}
// Regression tolerances for the articulated rig, in model units, degrees
// and units per second. Older clips can be inspected without rewriting them.
const limits={swept:.35,swing:1,floorLock:1,overlap:.35,self:.8,contactGap:2.5,gripError:5,slide:1,lift:1,
  floor:.5,stretch:.6,overbend:1,jump:7,speed:400,unsupported:2};
function violations(result){
  return Object.entries(result.peaks).filter(([key,p])=>p.value>limits[key])
    .map(([key,p])=>result.id+' '+key+' '+p.value.toFixed(2)+' at frame '+p.frame+' '+p.part);
}
module.exports={limits,audit,decode,sample,violations};
if(require.main===module){
  const w={};
  new Function('window',fs.readFileSync(__dirname+'/../poses.js','utf8'))(w);
  const ids=process.argv.slice(2).filter(s=>!s.startsWith('--'));
  const results=(ids.length?ids:Object.keys(w.POSES)).map(id=>audit(id,w.POSES[id],10,process.argv.includes('--anatomy')));
  if(process.argv.includes('--strict')){
    const failures=results.flatMap(violations);
    if(failures.length){console.error(failures.join('\n'));process.exitCode=1}
  }
  if(process.argv.includes('--json')) console.log(JSON.stringify(results,null,2));
  else console.table(results.map(({id,frames,peaks})=>({id,frames,...Object.fromEntries(
    Object.entries(peaks).map(([key,p])=>[key,+p.value.toFixed(2)]))})));
}
