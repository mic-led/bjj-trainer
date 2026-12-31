// Animation envelopes in degrees, not clinical limits. Long-axis roll is
// inferred from the bend plane. Near extension that plane is unreliable.
const {socket}=require('./dynamics');
const rad=Math.PI/180;
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const ramp=(x,a,b)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)};

// C1 transition from free motion to a spring in the last few degrees.
// Return angular displacement, not a physical force.
function spring(angle,limit,width=10){
  const x=angle-limit;
  return x<=-width?0:x>=width?x:(x+width)**2/(4*width);
}
function measure(r,b,i){
  const leg=i>=2,root=r.anchor(b,i),joint=b.J[i];
  const axis=joint.clone().sub(root).normalize();
  const distal=b.E[i].clone().sub(joint).normalize();
  const flex=axis.angleTo(distal)/rad,frame=b.q.clone();
  if(!leg && b.spine) frame.multiply(b.spine);
  const local=axis.clone().applyQuaternion(frame.invert());
  const elevation=Math.acos(clamp(-local.y,-1,1))/rad;
  const across=Math.max(0,local.x*(i%2?1:-1));
  const twist=r.twist(b,i),confidence=ramp(flex,20,45);
  // A flexed knee permits more tibial rotation. A thigh drawn across
  // the midline has less room to turn. A raised arm recruits the scapula.
  const allowance=leg?12*ramp(flex,10,90)-12*across-7*ramp(elevation,95,145):
    12*ramp(elevation,50,145)-16*across;
  const neutral=leg?(twist.angle>0?48:73):(twist.angle>0?83:138);
  const limit=neutral+allowance;
  const roll=Math.abs(twist.angle);
  const swing=b.spine?socket(r,b,i):0;
  const over=confidence*Math.max(0,roll-limit);
  const strain=confidence*spring(roll,limit);
  return {flex,elevation,angle:twist.angle,limit,over,swing,strain,
    cost:strain**2+swing**2};
}

// Reconstruct a two-link chain on the intersection circle of both bones.
// Keep the planted extremity in world space while the root moves.
function refit(r,b,i){
  const a=r.anchor(b,i),end=b.E[i],axis=end.clone().sub(a);
  const d=axis.length(),L=r.LEN[i];
  if(d<1e-6||d>2*L)return false;
  axis.divideScalar(d);
  const center=a.addScaledVector(axis,d/2),pole=b.J[i].clone().sub(center);
  pole.addScaledVector(axis,-pole.dot(axis));
  if(pole.lengthSq()<1e-10)return false;
  b.J[i].copy(center).add(pole.setLength(Math.sqrt(Math.max(0,L*L-d*d/4))));
  return true;
}

// First share excess rotation with the parent. For legs rotate the pelvis
// around the waist, counter-rotating the chest so head and grips stay put.
function compensate(r,b,i,strength){
  if(!b.spine||!strength)return;
  const leg=i>=2;
  if(leg&&b.pin)return;
  const chain=leg?[2,3]:[i],score=()=>chain.reduce((s,j)=>s+measure(r,b,j).cost,0);
  const snapshot=()=>({h:b.h.clone(),q:b.q.clone(),spine:b.spine.clone(),
    sh:b.sh[i].clone(),j:chain.map(j=>b.J[j].clone())});
  const restore=s=>{
    b.h.copy(s.h);b.q.copy(s.q);b.spine.copy(s.spine);b.sh[i].copy(s.sh);
    chain.forEach((j,k)=>b.J[j].copy(s.j[k]));
  };
  let best=score(),keep=snapshot();
  const original=keep,waist=r.loc(b,0,23,0);
  for(const axis of [r.V(1,0,0),r.V(0,1,0),r.V(0,0,1)])for(const sign of [-1,1]){
    restore(original);
    if(leg){
      const turn=new r.T.Quaternion().setFromAxisAngle(axis,sign*strength*2*rad);
      b.q.multiply(turn);b.spine.premultiply(turn.invert());
      const angles=new r.T.Euler().setFromQuaternion(b.spine);
      if([angles.x,angles.y,angles.z].some((x,j)=>Math.abs(x)>rad*[35,35,25][j]))continue;
      b.h.copy(waist).sub(r.V(0,23,0).applyQuaternion(b.q));
    }else{
      // Clavicle elevation and protraction share shoulder reach.
      b.sh[i].addScaledVector(axis,sign*strength*.9);
      if(b.sh[i].length()>11)continue;
    }
    if(!chain.every(j=>refit(r,b,j)))continue;
    const cost=score();
    if(cost<best){best=cost;keep=snapshot()}
  }
  restore(keep);
}

function relax(r,b,i,strength){
  if(!Number.isFinite(strength)||strength<0||strength>1)throw Error('Invalid mobility strength');
  const current=measure(r,b,i);
  if(!strength||current.cost<1e-6)return;
  const gain=strength*ramp(Math.sqrt(current.cost),0,10);
  compensate(r,b,i,gain);
  const base=measure(r,b,i),root=r.anchor(b,i),joint=b.J[i],old=joint.clone();
  const axis=b.E[i].clone().sub(root).normalize();
  if(axis.lengthSq()<.99)return;
  let best=base.cost,keep=old;
  // A swivel about the reach axis changes neither length nor endpoint.
  for(const sign of [-1,1]){
    const angle=sign*rad*gain*Math.min(7,Math.sqrt(base.cost)*.45);
    joint.copy(old).sub(root).applyAxisAngle(axis,angle).add(root);
    const cost=measure(r,b,i).cost;
    if(cost<best){best=cost;keep=joint.clone()}
  }
  joint.copy(keep);
}

// Measure combined balance against the mat rather than flagging a rider
// supported by the partner. A moving pair can legitimately leave this hull.
function balance(r,pair){
  const {centerOfMass}=require('./refine');
  const center=centerOfMass(r,pair[0]).lerp(centerOfMass(r,pair[1]),.5).setY(0);
  const feet=pair.flatMap(b=>r.caps(b).flatMap(c=>[[c.a,c.r1],[c.z,c.r2]]))
    .filter(([p,radius])=>p.y-radius<=2).map(([p])=>p.clone().setY(0));
  if(!feet.length)return null;
  const pivot=feet[0].clone();
  for(let k=0;k<16;k++){
    const delta=center.clone().sub(pivot);
    const edge=feet.reduce((a,b)=>a.dot(delta)>b.dot(delta)?a:b).clone().sub(pivot);
    if(edge.lengthSq()<1e-9||delta.dot(edge)<1e-8)break;
    pivot.addScaledVector(edge,clamp(delta.dot(edge)/edge.lengthSq(),0,1));
  }
  return pivot.distanceTo(center);
}

// These are review signals, separate from the existing collision gates.
// A knee's position alone cannot distinguish tibial from femoral rotation.
function inspect(r,pair,previous,record){
  const distance=balance(r,pair);
  if(distance===null)record('airborne',1,'pair');
  else record('balance',distance,'pair');
  pair.forEach((b,j)=>{
    if(b.spine){
      const a=new r.T.Euler().setFromQuaternion(b.spine);
      [a.x,a.y,a.z].forEach((x,i)=>record('spineExcess',Math.abs(x)/rad-[35,35,25][i],j+[' flex',' turn',' tilt'][i]));
    }
    for(let i=0;i<4;i++){
      const part=j+['Ru','Lu','Rt','Lt'][i],m=measure(r,b,i);
      record(i<2?'shoulderRoll':'hipRoll',m.over,part);
      if(i<2)record('socketTravel',b.sh[i].length()-11,part);
      if(!previous)continue;
      const last=previous[j];
      const plane=x=>x.J[i].clone().sub(r.anchor(x,i)).normalize()
        .cross(x.E[i].clone().sub(x.J[i]).normalize());
      const from=plane(last),to=plane(b);
      if(Math.min(from.length(),to.length())>.35)
        record('planeChange',from.angleTo(to)/rad,part);
    }
  });
}
module.exports={measure,spring,refit,relax,compensate,balance,inspect};
