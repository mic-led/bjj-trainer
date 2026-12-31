const mobility=require('./mobility');
const {socket,dynamics}=require('./dynamics');
// Optional post-solve pass. Work on the retained frames so compression and
// smoothing cannot undo a hold or a planted foot.
const flexion = [155,155,160,160];

function limitHinges(rig,b,exact=false){
  // With equal-length segments, limiting reach bounds flexion without
  // choosing a new bending plane or flipping an elbow through the body.
  for(let i=0;i<4;i++){
    const root=rig.anchor(b,i), end=b.E[i], joint=b.J[i];
    const d=end.clone().sub(root), length=d.length(), L=rig.LEN[i];
    if(!exact && length>2*L*Math.cos(flexion[i]*Math.PI/360) && length<2*L) continue;
    const span=Math.min(2*L-.02,Math.max(2*L*Math.cos(flexion[i]*Math.PI/360),length));
    if(!length) continue;
    d.divideScalar(length);
    end.addScaledVector(d,span-length);
    const center=root.addScaledVector(d,span/2);
    const pole=joint.clone().sub(center);
    pole.addScaledVector(d,-pole.dot(d));
    if(pole.lengthSq()>1e-8) joint.copy(center).addScaledVector(pole.normalize(),Math.sqrt(L*L-span*span/4));
  }
}

function plantPoint(b,key){
  if(!/^[RL][henk]$/.test(key)) throw Error('Unknown support '+key);
  const side=key[0]==='R'?0:1;
  if(key[1]==='e') return b.J[side];
  return key[1]==='n'?b.J[side+2]:b.E[side+(key[1]==='k'?2:0)];
}
const groundHeight={h:5.2,n:7.4,k:5.8};
function pinHand(b,key){
  const wrist=plantPoint(b,key),elbow=b.J[key[0]==="R"?0:1];
  wrist.y=groundHeight.h-3*wrist.clone().sub(elbow).normalize().y;
}
// Approximate segment masses. Use gravity along the mat normal, then
// shift weight toward the nearest support if the center is overhanging.
function centerOfMass(rig,b){
  const center=rig.loc(b,0,23,0).multiplyScalar(.50).addScaledVector(rig.loc(b,0,73,0),.08);
  for(let i=0;i<4;i++){
    const weight=i<2?.05:.16;
    center.addScaledVector(rig.anchor(b,i),weight*.35);
    center.addScaledVector(b.J[i],weight*.5);
    center.addScaledVector(b.E[i],weight*.15);
  }
  return center;
}
function settle(rig,b){
  const points=rig.caps(b).flatMap(c=>[[c.a,c.r1],[c.z,c.r2]]);
  const gap=Math.min(...points.map(([v,r])=>v.y-r));
  const drop=Math.max(0,Math.min(4,gap));
  const center=centerOfMass(rig,b).setY(0);
  const supports=points.filter(([v,r])=>v.y-r<=gap+2).map(([v])=>v.clone().setY(0));
  // Project onto the convex hull by repeated nearest-segment projection.
  let pivot=supports[0].clone();
  for(let i=0;i<8;i++){
    const delta=center.clone().sub(pivot);
    const next=supports.reduce((a,v)=>v.dot(delta)>a.dot(delta)?v:a);
    const edge=next.clone().sub(pivot);
    if(edge.lengthSq()<1e-6) break;
    pivot.addScaledVector(edge,Math.max(0,Math.min(1,delta.dot(edge)/edge.lengthSq())));
  }
  const correction=pivot.sub(center).multiplyScalar(.06).clampLength(0,1.5);
  b.h.add(correction);
  for(const v of [b.h,...b.E,...b.J]) v.y-=drop;
}
function refine(rig,frames,stops,settings,contacts,steps){
  const {T,pull,lens,hits,floor,remember,attach}=rig;
  const strength=settings.mobility??.65;
  if(!Number.isFinite(strength)||strength<0||strength>1)throw Error("Invalid mobility strength");
  if(settings.spine.length!==stops.length) throw Error('Expected one spine pair per stop');
  const bends=settings.spine.map(pair=>pair.map(angles=>{
    if(angles.length!==3||angles.some((a,i)=>!Number.isFinite(a)||Math.abs(a)>[35,35,25][i]))
      throw Error('Spine rotation outside rig limits');
    return new T.Quaternion().setFromEuler(new T.Euler(...angles.map(a=>a*Math.PI/180)));
  }));
  const plants=(settings.plants||[]).map(([who,key,start,end])=>{
    if(!(start>=1 && end<=stops.length && start<=end)) throw Error('Invalid support interval');
    const from=stops[start-1], to=stops[end-1];
    const target=plantPoint(frames[from][who],key).clone();
    target.y=groundHeight[key[1]];
    return {who,key,from,to,target};
  });
  const grips=steps.filter(s=>!s.pose.startsWith('~')).map(s=>rig.patt(s.grips));
  const same=(a,b)=>a.me===b.me && a.on===b.on && a.part===b.part &&
    a.L.join()===b.L.join() && !!a.loc===!!b.loc;
  // A pass-through pose may explicitly release a grip.
  const held=[];
  let index=-1;
  for(const step of steps){
    if(!step.pose.startsWith('~')){
      index++;
      held[index]=grips[index].slice();
    }else{
      const via=rig.patt(step.grips);
      held[index]=held[index].filter(a=>via.some(b=>same(a,b)));
    }
  }
  dynamics(rig,frames,stops,centerOfMass,settings.resistance);
  // A short arc around an obstacle, expressed as a fractional stop number,
  // half-width in stops and world displacement. Taper to zero at both ends.
  frames.forEach((pair,k)=>{
    let step=0;
    while(k>stops[step+1]) step++;
    const time=1+step+(k-stops[step])/(stops[step+1]-stops[step]);
    for(const [who,key,at,width,x,y,z] of settings.arcs||[]){
      const u=Math.abs(time-at)/width;
      if(u>=1) continue;
      const point=plantPoint(pair[who],key);
      point.addScaledVector(rig.V(x,y,z),.5+.5*Math.cos(Math.PI*u));
    }
  });
  rig.reset();
  let step=0;
  frames.forEach((pair,k)=>{
    while(k>stops[step+1]) step++;
    const aStop=stops[step],bStop=stops[step+1];
    const t=(k-stops[step])/(stops[step+1]-stops[step]);
    const ease=t*t*(3-2*t);
    pair.forEach((b,j)=>{
      b.spine=bends[step][j].clone().slerp(bends[step+1][j],ease);
      settle(rig,b);
      // Apply passive resistance before the contact and plant projections.
      if(strength)for(const i of [2,3,0,1])mobility.relax(rig,b,i,strength);
    });
    const vertical=(settings.floorLocks||[]).filter(([j,key,start,end])=>k>=stops[start-1]&&k<=stops[end-1]);
    remember(pair);
    const rotations=pair.map(b=>b.q.clone());
    const targets=[];
    for(const a of held[step]){
      const b=grips[step+1].find(other=>same(a,other));
      if(!b) continue;
      if(a.loc && a.loc.distanceTo(b.loc)>10) continue;
      const target=a.loc?{...a,loc:a.loc.clone().lerp(b.loc,ease)}:{...a,u:a.u+(b.u-a.u)*ease};
      targets.push([target,Math.min(1,t*6,(1-t)*6)]);
    }
    // At each stop use the exact authored targets, tapering on release.
    if(k-aStop<3 || bStop-k<3){
      const endpoint=t<.5?step:step+1;
      for(const g of grips[endpoint]) targets.push([g,1-Math.min(k-aStop,bStop-k)/3]);
    }
    const locks=contacts[step].map(c=>[c,contacts[step+1].some(d=>
      d.a===c.a && d.b===c.b && d.own===c.own)?1:Math.max(0,1-(k-aStop)/4)]);
    for(const c of contacts[step+1]) if(!contacts[step].some(d=>d.a===c.a&&d.b===c.b&&d.own===c.own))
      locks.push([c,Math.max(0,1-(bStop-k)/4)]);
    const active=plants.map(p=>[p,Math.max(0,1-Math.max(0,p.from-k,k-p.to)/5)]);
    for(const [p,w] of active) p.goal=plantPoint(pair[p.who],p.key).clone().lerp(p.target,w);
    for(let pass=0;pass<(plants.length?54:3);pass++){
      for(const [c,w] of locks) if(w && pass<(plants.length?36:2)) pull(pair,c,.4*w);
      for(const [p,w] of active) if(w && pass<42){
        const point=plantPoint(pair[p.who],p.key);
        point.lerp(p.goal,.55*w);
      }
      if(pass<(plants.length?36:2)) attach(pair,plants.length?targets:targets.map(([g,w])=>[g,w*.18]));
      if(pass<6) pair.forEach(b=>{for(let i=0;i<4;i++){socket(rig,b,i,.09);rig.ease(b,i,.12)}});
      for(const [j,key] of vertical) pinHand(pair[j],key);
      if(plants.length && pass<12) pair.forEach(b=>limitHinges(rig,b));
      pair.forEach((b,j)=>b.q.slerp(rotations[j],.08));
      lens(pair);
      hits(pair);
      floor(pair);
    }
    pair.constraints={targets,vertical,locks,active:active.filter(([,w])=>w===1)};
  });
}
module.exports={centerOfMass,pinHand,refine,smoothRig,flexion,plantPoint,groundHeight};

// Remove single-frame branch changes in the IK solution, keeping the authored
// stop times. Resolve contacts after each smoothing sweep.
function smoothRig(rig,F,idx){
  const {lens,hits,floor,remember}=rig;
  const stops=new Set(idx);
  for(let sweep=0;sweep<5;sweep++){
    const snapshot=F.map(pair=>pair.map(b=>({
      q:b.q.clone(), points:[b.h,...b.sh,...b.J,...b.E].map(p=>p.clone())
    })));
    rig.reset();
    F.forEach((pair,i)=>{
      remember(pair);
      if(!stops.has(i)){
        pair.forEach((b,j)=>{
          const a=snapshot[i-1][j],c=snapshot[i+1][j];
          b.q.slerp(a.q.slerp(c.q,.5),.5);
          [b.h,...b.sh,...b.J,...b.E].forEach((p,k)=>p.lerp(a.points[k].lerp(c.points[k],.5),.5));
        });
        for(let pass=0;pass<10;pass++){
          const {locks,active,vertical}=pair.constraints;
          if(pass<6){
            for(const [c,w] of locks) if(w===1) rig.pull(pair,c,.25);
            for(const [p] of active) plantPoint(pair[p.who],p.key).lerp(p.target,.45);
          }
          for(const [j,key] of vertical) pinHand(pair[j],key);
          if(pass<7) lens(pair);
          else pair.forEach(b=>limitHinges(rig,b,true));
          hits(pair);
          floor(pair);
        }
      }
    });
  }
}
