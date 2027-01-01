// Connecting motion for free flow. Solves a collision-free path between two
// position stills when no authored move joins them, and writes ../links.js.
// These are generic transitions, not techniques. Run: node links.js
const fs=require('fs'),rig=require('./build'),{decode}=require('./validate');
const {T,V,anchor,loc,pen,lens,hits,floor,remember,reset,caps}=rig;
const w={};for(const f of ['poses.js','poses2.js'])new Function('window','POSES2',fs.readFileSync(__dirname+'/../'+f,'utf8').replace(/^for\(.*$/m,''))(w);
const open=require('./library/clip'),A={};for(const [k,m] of Object.entries({...w.POSES2,...w.POSES}))A[k]=open(m);
const page=fs.readFileSync(__dirname+'/../index.html','utf8'),part=(a,b)=>{const i=page.indexOf(a);return page.slice(i,page.indexOf(b,i))};
const POSE=new Function(part('const POSE=','// counters')+';return POSE')();
const ALSO=new Function(part('const ALSO=','const tn=')+';return ALSO')();
const LATE=new Function(part('const LATE=','// counters')+';return LATE')(),start=(k,id)=>LATE[k+'>'+id]||0;
const tree=page.match(/const TREE=`([\s\S]*?)`;/)[1].trim().split('\n');
const STOP=new Function(fs.readFileSync(__dirname+'/../player.js','utf8').match(/const STOP=\{.*?\};/)[0]+';return STOP')();
// node links.js sides: only the switches between types of side control, kept beside the rest
// node links.js b9 or b11,guard-bot: only the motion into and out of those moves or positions
const ARG=process.argv[2],ONLY=ARG==='sides',ONE=ARG&&!ONLY?ARG.split(','):null,sideWindow={};new Function('window',fs.readFileSync(__dirname+'/../sides.js','utf8'))(sideWindow);
const sidePairs=Object.values(sideWindow.SIDES).flatMap(m=>m.sw.map(([to])=>m.ref+'>'+sideWindow.SIDES[to].ref));
const pairs=new Set(),joins=new Set(),LAND={},tied={};let from,main;new Function('window',fs.readFileSync(__dirname+'/../setups.js','utf8'))(tied);
const {SETUPS:SET,TIEUP:TIE}=tied;
for(const l of tree){if(l[0]==='@'){from=l.slice(1);continue}const a=l.replace(/^- /,'').split(' > '),id=l[0]==='-'?ALSO[a[1]]:a[3];if(l[0]!=='-'){main=id;if(id)LAND[id]??=a[2]}
  // from standing, only the moves that need no grip start straight from the neutral stance
  if(from==='stand'&&!TIE.defend.includes(main)){if(l[0]!=='-'&&A[id])joins.add(id+':'+(STOP[id]??A[id].i.length-1)+':0>'+a[2]);continue}
  if(A[id]){joins.add(from+'>'+id+':'+start(from,id)+':0');if(a[2]!=='tap')joins.add(id+':'+(STOP[id]??A[id].i.length-1)+':0>'+a[2])}else if(a[2]!=='tap'&&a[2]!==from)pairs.add(from+'>'+a[2])}
// moves.js holds the rest of the moves, which join the same way once they have an animation
const extra={};new Function('window',fs.readFileSync(__dirname+'/../moves.js','utf8'))(extra);
for(const {id,p,to} of extra.MOVES){LAND[id]??=to;if(!A[id])continue;if(p!=='stand'||TIE.defend.includes(id))joins.add(p+'>'+id+':'+start(p,id)+':0');if(to!=='tap')joins.add(id+':'+(STOP[id]??A[id].i.length-1)+':0>'+to)}
// standing grips: into each one, from one to the next, and into the takedowns it opens
for(const t of TIE.first)joins.add('stand>'+t);
// leg attacks shot with no grip
for(const [id,{clip}] of Object.entries(TIE.open)){joins.add('stand>'+clip+':0:0');joins.add(clip+':'+(A[clip].i.length-1)+':0>'+LAND[id])}
for(const t of TIE.mine){joins.add(t+'>stand');for(const [id,,,,to] of SET[t].open)joins.add(t+'>'+(A[id]?id+':0:0':to||LAND[id]));for(const [g] of SET[t].go)joins.add(t+'>'+(TIE.mine.includes(g)||!SET[g]?g:SET[g].p))}
const body=p=>{const b={h:p.points[0].clone(),J:p.points.slice(1,5).map(v=>v.clone()),E:p.points.slice(5,9).map(v=>v.clone()),q:p.q.clone(),s:p.s,spine:p.spine?.clone(),sh:[0,1,2,3].map(()=>V(0,0,0))};
  for(const j of [0,1]){const d=p.points[9+j].clone().sub(anchor(b,j)).applyQuaternion(b.q.clone().invert());if(b.spine)d.applyQuaternion(b.spine.clone().invert());b.sh[j]=d}return b};
const still=r=>{const [id,i,sw]=r.split(':'),m=A[id],f=decode(m)[m.i[Math.min(+i,m.i.length-1)]].map(body);return sw==='1'?[f[1],f[0]]:f};
const pts=S=>S.flatMap(b=>[b.h,...b.J.slice(2),...b.E.slice(2),anchor(b,0),anchor(b,1)]);
const turn=(S,q,t)=>S.map(b=>{const m=v=>v.clone().applyQuaternion(q).add(t);return {...b,h:m(b.h),J:b.J.map(m),E:b.E.map(m),q:q.clone().multiply(b.q),sh:b.sh.map(v=>v.clone())}});
const fit=(a,b)=>{const P=pts(a),Q=pts(b),c=X=>X.reduce((t,v)=>t.add(v),V(0,0,0)).divideScalar(X.length),p=c(P),q=c(Q);let d=0,x=0;P.forEach((u,i)=>{const ax=u.x-p.x,az=u.z-p.z,bx=Q[i].x-q.x,bz=Q[i].z-q.z;d+=ax*bx+az*bz;x+=ax*bz-az*bx});
  const r=new T.Quaternion().setFromAxisAngle(V(0,1,0),Math.atan2(x,d));p.y=q.y=0;return turn(b,r,p.sub(q.applyQuaternion(r)))};
const local=(b,v)=>v.clone().sub(b.h).applyQuaternion(b.q.clone().invert());
const N=54,CAP=2.4,to=(v,t,k)=>{const d=t.clone().sub(v).multiplyScalar(k),n=d.length();v.addScaledVector(d,n>CAP?CAP/n:1)};
const copy=b=>({...b,h:b.h.clone(),q:b.q.clone(),J:b.J.map(v=>v.clone()),E:b.E.map(v=>v.clone()),sh:b.sh.map(v=>v.clone())});
function link(a,b0,way=0){
  const b=fit(a,b0),c0=a[0].h.clone().add(a[1].h).multiplyScalar(.5),c1=b[0].h.clone().add(b[1].h).multiplyScalar(.5);
  const d0=a[1].h.clone().sub(a[0].h),d1=b[1].h.clone().sub(b[0].h),l0=d0.length(),l1=d1.length();
  const u0=d0.clone().normalize(),swing=new T.Quaternion().setFromUnitVectors(u0,d1.clone().normalize()),I=new T.Quaternion();
  // way 1 rolls around each other the long way, way 2 and 3 over either shoulder
  const ang=2*Math.acos(Math.min(1,Math.abs(swing.w))),ax=V(swing.x,swing.y,swing.z);if(ax.lengthSq()<1e-6)ax.set(0,0,1);ax.normalize();if(swing.w<0)ax.negate();
  const spin=e=>way===1?new T.Quaternion().setFromAxisAngle(ax,(ang-2*Math.PI)*e):I.clone().slerp(swing,e),lean=way>1?V(0,0,way===2?1:-1).applyQuaternion(a[0].q).setY(0).normalize():null;
  const L=[a,b].map(S=>S.map(x=>({E:x.E.map(v=>local(x,v)),J:x.J.map(v=>local(x,v))})));
  const goal=t=>{const e=t*t*(3-2*t),c=c0.clone().lerp(c1,e),d=u0.clone().applyQuaternion(spin(e)).multiplyScalar(l0+(l1-l0)*e+Math.sin(Math.PI*e)*Math.max(0,34-Math.min(l0,l1))*.6);if(lean)d.addScaledVector(lean,Math.sin(Math.PI*e)*26);
    return [0,1].map(j=>{const h=c.clone().addScaledVector(d,j?.5:-.5),q=a[j].q.clone().slerp(b[j].q,e),m=k=>L[0][j][k].map((v,i)=>v.clone().lerp(L[1][j][k][i],e).applyQuaternion(q).add(h));return {h,q,E:m('E'),J:m('J'),s:(a[j].s>2.5&&b[j].s<2.5)||(a[j].s<2.5&&b[j].s>2.5)?(e<.5?a[j].s:b[j].s):a[j].s+(b[j].s-a[j].s)*e}})};
  let S=a.map(copy);S.forEach(x=>{x.spine=undefined});const F=[S.map(copy)];reset();remember(S);
  for(let n=1;n<=N+14;n++){const G=goal(Math.min(1,n/N)),k=n>N?.35:.22;
    for(let r=0;r<26;r++){if(r<16)S.forEach((x,j)=>{const g=G[j];x.s=g.s;to(x.h,g.h,k);x.q.slerp(g.q,k);x.E.forEach((v,i)=>to(v,g.E[i],k));x.J.forEach((v,i)=>to(v,g.J[i],k));x.sh.forEach(v=>v.multiplyScalar(.98))});lens(S);hits(S);floor(S)}
    lens(S);remember(S);F.push(S.map(copy))}
  // average out single-frame pops, then clear any contact that opened up
  for(let z=0;z<4;z++){const O=F.map(f=>f.map(copy));reset();remember(F[0]);for(let i=1;i<F.length-1;i++){F[i].forEach((x,j)=>{const A=O[i-1][j],C=O[i+1][j],m=(v,u,t)=>v.multiplyScalar(.5).addScaledVector(u,.25).addScaledVector(t,.25);m(x.h,A.h,C.h);x.q.slerp(A.q.clone().slerp(C.q,.5),.5);x.E.forEach((v,t)=>m(v,A.E[t],C.E[t]));x.J.forEach((v,t)=>m(v,A.J[t],C.J[t]));x.sh.forEach((v,t)=>m(v,A.sh[t],C.sh[t]))});for(let n=0;n<16;n++){lens(F[i]);hits(F[i]);floor(F[i])}lens(F[i]);remember(F[i])}}
  const P=pts(S),Q=pts(b),miss=Math.sqrt(P.reduce((t,v,i)=>t+v.distanceToSquared(Q[i]),0)/P.length);
  let jump=0,worst=0;F.forEach((f,i)=>{worst=Math.min(worst,pen(f)[0]);if(i)f.forEach((x,j)=>[...x.E,...x.J].forEach((v,t)=>jump=Math.max(jump,v.distanceTo([...F[i-1][j].E,...F[i-1][j].J][t]))))});
  return {F,miss,jump,worst};
}
// Lead-ins worth a slower, steadier take, and how many frames they get. The path stays the one link() found.
// behind: this arm of yours (0 right, 1 left) goes round behind their back, never through them.
const GLIDE={'back-top>b207:0:0':{count:125,behind:1}};
// Spread a path out so nothing moves faster than it has to: frames go where the most movement is, then corners are rounded
// off and any contact that opens up is cleared. A limb that had to hurry round the other person now has the time.
function glide(r,{count,behind}){
  const far=(f,g)=>Math.max(...f.flatMap((x,j)=>[...x.E,...x.J,x.h].map((v,i)=>v.distanceTo([...g[j].E,...g[j].J,g[j].h][i]))));
  const mixed=(A,B,t)=>A.map((x,j)=>{const y=B[j],m=(a,b)=>a.map((v,i)=>v.clone().lerp(b[i],t));return {...x,h:x.h.clone().lerp(y.h,t),q:x.q.clone().slerp(y.q,t),E:m(x.E,y.E),J:m(x.J,y.J),sh:m(x.sh,y.sh),s:x.s+(y.s-x.s)*t}});
  const spread=src=>{const cum=[0],F=[];for(let i=1;i<src.length;i++)cum.push(cum[i-1]+Math.max(.6,far(src[i],src[i-1])));
    for(let n=0,k=0;n<count;n++){const d=cum.at(-1)*n/(count-1);while(k<src.length-2&&cum[k+1]<d)k++;F.push(mixed(src[k],src[k+1],Math.min(1,(d-cum[k])/(cum[k+1]-cum[k]))))}return F};
  let F=spread(r.F.map(f=>f.map(copy)));
  // keep an arm that passes behind their back outside their ribs, always on the back side
  const skirt=()=>{if(behind==null)return;for(const [me,them] of F)for(const [L,room] of [['J',17.5],['E',17]]){const v=me[L][behind],l=local(them,v);if(l.y<-8||l.y>52||l.z<-9)continue;const x=Math.max(-6,Math.min(6,l.x)),d=V(l.x-x,0,l.z+5),n=Math.hypot(l.x-x,l.z);if(n>=room)continue;
      const edge=Math.min(1,(l.y+8)/8,(52-l.y)/8,(l.z+9)/7);d.normalize().multiplyScalar((room-n)*edge);v.add(d.applyQuaternion(them.q))}};
  const soften=W=>{const O=F.map(f=>f.map(copy)),n=F.length,at=k=>O[Math.max(0,Math.min(n-1,k))];for(let k=1;k<n-1;k++){const w=Math.min(W,k,n-1-k);F[k].forEach((x,j)=>{let t=0;const z=()=>V(0,0,0),h=z(),E=x.E.map(z),J=x.J.map(z),sh=x.sh.map(z),q=[0,0,0,0];
    for(let d=-w;d<=w;d++){const y=at(k+d)[j],g=Math.exp(-d*d/(w*w*.35+.01)),c=y.q.dot(x.q)<0?-g:g;t+=g;h.addScaledVector(y.h,g);y.E.forEach((v,i)=>E[i].addScaledVector(v,g));y.J.forEach((v,i)=>J[i].addScaledVector(v,g));y.sh.forEach((v,i)=>sh[i].addScaledVector(v,g));q[0]+=y.q.x*c;q[1]+=y.q.y*c;q[2]+=y.q.z*c;q[3]+=y.q.w*c}
    x.h=h.multiplyScalar(1/t);x.E=E.map(v=>v.multiplyScalar(1/t));x.J=J.map(v=>v.multiplyScalar(1/t));x.sh=sh.map(v=>v.multiplyScalar(1/t));x.q.set(...q).normalize()})}};
  for(const W of [9,8,7,6,5,4]){skirt();soften(W);reset();remember(F[0]);for(let k=1;k<F.length-1;k++){for(let i=0;i<14;i++){lens(F[k]);hits(F[k]);floor(F[k])}for(let i=0;i<4;i++)lens(F[k]);remember(F[k])}}
  soften(4);
  // ease into the last pose, which doesn't move, then even out the pace once more
  const EASE=12,Z=F.at(-1).map(copy);for(let k=F.length-1-EASE;k<F.length-1;k++){const e=(F.length-1-k)/EASE;F[k]=mixed(Z,F[k],e*(2-e))}
  for(const W of [3,2]){soften(W);reset();remember(F[0]);for(let k=1;k<F.length-1;k++){for(let i=0;i<3;i++){lens(F[k]);hits(F[k]);floor(F[k])}for(let i=0;i<4;i++)lens(F[k]);remember(F[k])}}
  F=spread(F);soften(3);for(let k=1;k<F.length-1;k++)for(let i=0;i<8;i++)lens(F[k]);
  let jump=0,worst=0;F.forEach((f,i)=>{worst=Math.min(worst,pen(f)[0]);if(i)jump=Math.max(jump,far(f,F[i-1]))});return {...r,F,jump,worst}}
const soft=id=>fs.existsSync(__dirname+'/moves/'+id+'.js')?require('./moves/'+id).rig?.soft:null;
const ref=k=>POSE[k]||k,gap=(a,b0)=>{const P=pts(a),Q=pts(fit(a,b0));return Math.sqrt(P.reduce((t,v,i)=>t+v.distanceToSquared(Q[i]),0)/P.length)};
for(const p of joins){const [x,y]=p.split('>');if(gap(still(ref(x)),still(ref(y)))>14)pairs.add(p)}
if(ONLY)pairs.clear();if(ONE)for(const p of [...pairs])if(!p.split(/[>:]/).some(k=>ONE.includes(k)))pairs.delete(p);if(!ONE)for(const p of sidePairs)pairs.add(p);
// node links.js '' missing: only what links.js doesn't have yet, and drop what nothing uses any more
const MISS=process.argv[3]==='missing',had={};if(MISS){new Function('window',fs.readFileSync(__dirname+'/../links.js','utf8'))(had);for(const k in had.LINKS)if(!pairs.has(k)){console.log('dropped',k);delete had.LINKS[k]}else pairs.delete(k)}
if(process.env.PART){const [i,n]=process.env.PART.split('/').map(Number);[...pairs].forEach((p,k)=>k%n===i||pairs.delete(p))}
if(process.argv[3]==='list'||process.argv[4]==='list'){console.log([...pairs].join('\n'));process.exit()}
const out=MISS?had.LINKS:{};if(ONLY||ONE){const old={};new Function('window',fs.readFileSync(__dirname+'/../links.js','utf8'))(old);Object.assign(out,old.LINKS)}
let rows=[];
for(const p of pairs){const [x,y]=p.split('>'),tries=[];rig.setSoft(Object.assign({},...[x,y].map(r=>soft(ref(r).split(':')[0]))));for(const way of [0,1,2,3]){tries.push(link(still(ref(x)),still(ref(y)),way));const back=link(still(ref(y)),still(ref(x)),way);back.F.reverse();back.back=1;tries.push(back)}
  const score=t=>t.miss+t.jump*.5-t.worst*5,best=tries.sort((a,b)=>score(a)-score(b))[0],r=GLIDE[p]?glide(best,GLIDE[p]):best;rows.push([p,r.miss,r.jump,r.worst]);
  if(r.miss<30){const keep=r.F.filter((_,i)=>i%2===0||i===r.F.length-1),buf=[];for(const f of keep)for(const b of f){for(const v of [b.h,...b.J,...b.E,anchor(b,0),anchor(b,1)])buf.push(...v.toArray().map(n=>Math.round(n*40)));buf.push(...b.q.toArray().map(n=>Math.round(n*30000)),Math.round(b.s*1000))}
    out[p]=Buffer.from(new Int16Array(buf).buffer).toString('base64')}}
rows.sort((a,b)=>b[1]-a[1]).forEach(r=>console.log(r[0].padEnd(24),'misses by',r[1].toFixed(0).padStart(3),'jump',r[2].toFixed(0).padStart(3),'overlap',(-r[3]).toFixed(1)));
const OUT=process.env.LINKS_OUT||__dirname+'/../links.js';fs.writeFileSync(OUT,'// Generated by animation-source/links.js: connecting motion between positions for free flow.\nwindow.LINKS={\n'+Object.entries(out).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n};\n');
console.log(pairs.size,'links,',Object.keys(out).length,'usable,',Math.round(fs.statSync(OUT).size/1024)+' KB');
