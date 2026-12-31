const {socket}=require('./dynamics');
const {plantPoint,pinHand,flexion,smoothRig}=require('./refine');

// Project the distance constraints directly, sharing corrections between
// the two moving endpoints. A fixed hip or planted extremity moves less.
function lengths(r,b){
  for(let i=0;i<4;i++){
    const a=r.anchor(b,i),j=b.J[i],e=b.E[i],L=r.LEN[i];
    const d=e.clone().sub(a),n=d.length();
    const min=2*L*Math.cos(flexion[i]*Math.PI/360);
    if(n<min) e.addScaledVector(d,(min-n)/(n||1));
    d.copy(j).sub(a);
    d.setLength(d.length()-L);
    j.addScaledVector(d,i<2?-.64:-.96);
    if(i<2){
      d.applyQuaternion(b.q.clone().invert()).applyQuaternion(b.spine.clone().invert());
      b.sh[i].addScaledVector(d,.36).clampLength(0,11);
    }
    d.copy(e).sub(j);
    d.setLength(d.length()-L);
    e.addScaledVector(d,-.62);
    j.addScaledVector(d,.38);
  }
}

function project(r,pair,passes,socketPasses=18,hold=false,share=0){
  r.reset();
  const {active,vertical,locks,targets}=pair.constraints;
  for(let k=0;k<passes;k++){
    if(k<2 && hold){
      for(const [c,w] of locks) if(w) r.pull(pair,c,.18*w);
      if(targets.length) r.attach(pair,targets.map(([g,w])=>[g,.16*w]));
    }
    if(k<socketPasses){
      for(const b of pair) for(let i=0;i<4;i++){socket(r,b,i,.20,share);r.ease(b,i,.22)}
      for(const [p] of active) plantPoint(pair[p.who],p.key).lerp(p.target,.8);
    }
    for(const [j,key] of vertical) pinHand(pair[j],key);
    for(const b of pair) lengths(r,b);
    r.hits(pair);
    r.floor(pair);
  }
}
// Couple adjacent samples so a limb cannot jump to the other side of a
// contact when its IK target moves behind another segment.
function smooth(r,F,idx,settings={}){
  if(F.some(pair=>pair.constraints.active.length)){
    smoothRig(r,F,idx);
    for(const pair of F) project(r,pair,8,5,true);
    return;
  }
  const keys=new Set(idx);
  const points=b=>[b.h,...b.sh,...b.J,...b.E];
  for(let pass=0;pass<54;pass++){
    const old=F.map(pair=>pair.map(b=>({q:b.q.clone(),points:points(b).map(v=>v.clone())})));
    for(let k=0;k<F.length;k++){
      if(k&&k<F.length-1) F[k].forEach((b,j)=>{
        const a=old[k-1][j],c=old[k+1][j],w=keys.has(k)?.15:.42;
        b.q.slerp(a.q.slerp(c.q,.5),w);
        points(b).forEach((p,i)=>{
          const lo=a.points[i],hi=c.points[i];
          const mid=lo.clone().lerp(hi,.5);
          p.lerp(mid,w);
          for(const target of [lo,hi]){
            const d=target.clone().sub(p),n=d.length();
            if(n>4) p.addScaledVector(d,.6*(1-4/n));
          }
        });
      });
      const pair=F[k];
      const {active,vertical,locks,targets}=pair.constraints;
      r.reset();
      if(pass<24){
        for(const [c,w] of locks) if(w) r.pull(pair,c,.16*w);
        r.attach(pair,targets.map(([g,w])=>[g,.32*w]));
      }
      for(const [p] of active) plantPoint(pair[p.who],p.key).lerp(p.target,.8);
      for(const b of pair) for(let i=0;i<4;i++){socket(r,b,i,.12,settings.share);r.ease(b,i,.14)}
      for(const [j,key] of vertical) pinHand(pair[j],key);
      for(const b of pair) lengths(r,b);
      r.hits(pair);
      r.floor(pair);
    }
  }
  for(const pair of F){
    project(r,pair,48,18,false,settings.share);
    if(r.pen(pair)[0]<-.23) project(r,pair,240,0);
  }
}
const {crossings}=require('./sweep');
function sweepFrames(r,F,idx){
  const stops=new Set(idx),indices=[0],frames=[F[0]];
  function insert(a,b,depth){
    const points=p=>p.flatMap(x=>[x.h,...x.J,...x.E,r.anchor(x,0),r.anchor(x,1)]);
    const end=points(b);
    if(depth>=5 || (!points(a).some((v,i)=>v.distanceTo(end[i])>5.9) &&
      !crossings(r,a.map(r.caps),b.map(r.caps),.27).length)) return;
    const mid=a.map((x,j)=>{
      const y=b[j],mix=(v,w)=>v.clone().lerp(w,.5);
      const row=k=>x[k].map((v,i)=>mix(v,y[k][i]));
      return {feet:x.feet?.map((v,i)=>mix(v,y.feet[i]).normalize()),pin:x.pin,h:mix(x.h,y.h),sh:row('sh'),J:row('J'),E:row('E'),
        q:x.q.clone().slerp(y.q,.5),spine:x.spine.clone().slerp(y.spine,.5),s:(x.s+y.s)/2};
    });
    mid.constraints={targets:[],locks:[],active:a.constraints.active.filter(([p])=>
      b.constraints.active.some(([q])=>p===q)),vertical:a.constraints.vertical.filter(v=>b.constraints.vertical.includes(v))};
    project(r,mid,14,0);
    insert(a,mid,depth+1);
    frames.push(mid);
    insert(mid,b,depth+1);
  }
  for(let i=1;i<F.length;i++){
    insert(F[i-1],F[i],0);
    frames.push(F[i]);
    if(stops.has(i)) indices.push(frames.length-1);
  }
  idx.splice(0,idx.length,...indices);
  F.splice(0,F.length,...frames);
}
module.exports={smooth,sweepFrames,lengths};
