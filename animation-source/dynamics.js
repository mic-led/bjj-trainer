// Local swing limits, in degrees. These are animation controls for the
// shoulder and hip sockets. The model has no axial humerus/femur twist DOF.
const rad=Math.PI/180;
function socket(rig,b,i,strength=0,share=0){
  const root=rig.anchor(b,i),axis=b.J[i].clone().sub(root);
  const leg=i>1,side=i%2?-1:1;
  const q=b.q.clone();
  if(!leg) q.multiply(b.spine);
  const u=axis.clone().normalize().applyQuaternion(q.clone().invert());
  const angle=Math.acos(Math.max(-1,Math.min(1,-u.y)));
  const az=Math.atan2(u.x*side,-u.z);
  const bound=az=>{
    const back=Math.max(0,-Math.cos(az)),inside=Math.max(0,-Math.sin(az));
    const outside=Math.max(0,Math.sin(az));
    // A smooth, asymmetric cone. Allow more forward swing than extension.
    return rad*(leg?148-102*back**4-94*inside**4-55*outside**4:178-95*back**4-66*inside**4);
  };
  const max=bound(az);
  if(angle<=max) return 0;
  // Find the nearest direction on the cone. A radial correction alone
  // can flip a folded leg when its azimuth is close to singular.
  const direction=phi=>{
    const theta=bound(phi);
    return rig.V(side*Math.sin(phi)*Math.sin(theta),-Math.cos(theta),-Math.cos(phi)*Math.sin(theta));
  };
  let best=az,target=direction(best);
  const consider=phi=>{
    const v=direction(phi);
    if(v.dot(u)>target.dot(u)){best=phi;target=v}
  };
  for(let k=0;k<36;k++) consider(k*10*rad);
  for(let step=5*rad;step>.0001;step*=.5){
    const at=best;
    consider(at-step);
    consider(at+step);
  }
  const excess=u.angleTo(target)/rad;
  if(strength){
    target.applyQuaternion(q).multiplyScalar(axis.length());
    if(share){
      const turn=new rig.T.Quaternion().setFromUnitVectors(target.clone().normalize(),axis.clone().normalize());
      b.q.premultiply(new rig.T.Quaternion().slerp(turn,share*strength));
    }
    const shift=target.sub(axis).multiplyScalar(strength).clampLength(0,1);
    b.J[i].add(shift);
    b.E[i].addScaledVector(shift,.35);
  }
  return excess;
}

// Infer a compressive load from closing speed, the contact normal and the
// upper player's weight. Each arrow points from blue into red.
function loads(rig,pair,previous,dt){
  const [A,B]=pair.map(rig.caps),out=[];
  for(let i=0;i<A.length;i++) for(let j=0;j<B.length;j++){
    const m=rig.near(A[i],B[j]),d=m.v.length(),gap=d-m.R;
    if(gap>2 || d<1e-6) continue;
    const normal=m.v.divideScalar(-d);
    let closing=0;
    if(previous){
      const at=(cap,t)=>cap.a.clone().lerp(cap.z,t);
      const last=at(previous[1][j],m.t).sub(at(previous[0][i],m.s));
      closing=Math.max(0,(last.dot(normal)-d)/dt);
    }
    const compression=Math.max(0,1-gap/2);
    const load=Math.min(1,compression*(.17+.43*Math.abs(normal.y)+Math.min(.4,closing/120)));
    const pos=m.p.lerp(m.q,A[i].r1/m.R);
    out.push({pos,normal,load,closing});
  }
  const contacts=[];
  for(const c of out.sort((a,b)=>b.load-a.load)){
    if(contacts.every(o=>o.pos.distanceTo(c.pos)>18)) contacts.push(c);
    if(contacts.length===3) break;
  }
  return {contacts,caps:[A,B]};
}

function clock(stops,k){
  let s=1;
  while(stops[s]<k) s++;
  const span=stops[s]-stops[s-1];
  const inv=t=>.5-Math.sin(Math.asin(1-2*t)/3);
  const u=(k-stops[s-1])/span;
  return k?Math.max(.004,(inv(u)-inv((k-1-stops[s-1])/span))*Math.min(1.9,Math.max(.9,span*.042))):1/30;
}

// Damped response around the animated trajectory. Equal and opposite
// contact impulses and a restoring torque move the athletes off their
// authored poses. Accumulate momentum between frames, including at stops.
function dynamics(rig,frames,stops,center,resistance=.6){
  const states=[0,1].map(()=>({v:rig.V(0,0,0),x:rig.V(0,0,0),w:rig.V(0,0,0),r:rig.V(0,0,0)}));
  let previous;
  frames.forEach((pair,k)=>{
    const dt=clock(stops,k),now=loads(rig,pair,previous,dt);
    previous=now.caps.map(row=>row.map(c=>({a:c.a.clone(),z:c.z.clone()})));
    pair.forEach((b,j)=>{
      const mass=center(rig,b),state=states[j];
      const force=rig.V(0,0,0),torque=rig.V(0,0,0);
      for(const c of now.contacts){
        const reaction=c.normal.clone().multiplyScalar((j?1:-1)*resistance*c.load*(35+Math.min(c.closing,80)));
        force.add(reaction);
        torque.add(c.pos.clone().sub(mass).cross(reaction).multiplyScalar(1/1800));
      }
      const base=now.caps[j].flatMap(c=>[[c.a,c.r1],[c.z,c.r2]]).filter(([v,r])=>v.y-r<2);
      if(base.length){
        const support=base.reduce((sum,[p])=>sum.add(p),rig.V(0,0,0)).divideScalar(base.length);
        const lean=mass.clone().sub(support).setY(0);
        torque.add(lean.clone().cross(rig.V(0,-.018,0)));
        force.addScaledVector(lean,-.8);
      }
      const count=Math.ceil(dt/.012);
      for(let n=0;n<count;n++){
        const h=dt/count;
        state.v.addScaledVector(force,h).addScaledVector(state.x,-90*h).multiplyScalar(Math.exp(-16*h));
        state.x.addScaledVector(state.v,h).clampLength(0,1.5);
        state.w.addScaledVector(torque,h).addScaledVector(state.r,-90*h).multiplyScalar(Math.exp(-16*h));
        state.r.addScaledVector(state.w,h).clampLength(0,.035);
      }
      b.h.add(state.x);
      if(state.r.lengthSq()) b.q.premultiply(new rig.T.Quaternion().setFromAxisAngle(state.r.clone().normalize(),state.r.length()));
    });
  });
}
module.exports={socket,dynamics,loads,clock};

// Save at most three separated pressure zones, with a signed normal for
// each. Fixed slots let the player interpolate matching contacts.
function pressure(rig,frames,stops){
  let previous,slots=[null,null,null];
  const packed=[];
  frames.forEach((pair,k)=>{
    const now=loads(rig,pair,previous,clock(stops,k));
    previous=now.caps;
    const next=[null,null,null];
    for(const c of now.contacts){
      let best=-1,cost=Infinity;
      slots.forEach((p,i)=>{
        if(next[i]) return;
        const score=p?c.pos.distanceTo(p.pos)+10*(1-c.normal.dot(p.normal)):24;
        if(score<cost){cost=score;best=i}
      });
      next[best]=c;
    }
    slots=next;
    for(const c of slots){
      if(c) packed.push(...c.pos.toArray().map(x=>Math.round(x*40)),
        ...c.normal.toArray().map(x=>Math.round(x*1000)),Math.round(c.load*1000));
      else packed.push(0,0,0,0,0,0,0);
    }
  });
  return Buffer.from(new Int16Array(packed).buffer).toString('base64');
}
module.exports.pressure=pressure;
