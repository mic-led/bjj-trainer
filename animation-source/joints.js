// Axial range of the shoulder and hip: which way a bent forearm or shin may point
// for a given upper arm or thigh. The sockets in dynamics.js limit where the upper
// segment can swing. This limits how far it can roll once it is there, which is
// what makes an arm look dislocated or a knee bend sideways.
const deg=180/Math.PI;
// [toward the outside, toward the inside]. Outside is external rotation for an arm
// and internal rotation for a leg. Loose enough for a flexible grappler, and for an
// overhook, where the forearm really does hang down from a raised elbow.
const range=[[95,150],[60,85]];
function twist(rig,b,i){
  const {T,V,anchor}=rig,leg=i>1,side=i%2?-1:1,root=anchor(b,i),q=b.q.clone();
  if(!leg&&b.spine)q.multiply(b.spine);
  const back=q.clone().invert(),u=b.J[i].clone().sub(root).applyQuaternion(back),v=b.E[i].clone().sub(b.J[i]).applyQuaternion(back);
  if(u.lengthSq()<1e-6||v.lengthSq()<1e-6)return {over:0,angle:0};
  u.normalize();v.normalize();
  const bend=u.angleTo(v)*deg,perp=v.addScaledVector(u,-v.dot(u));
  // A nearly straight limb has no visible roll.
  const sure=Math.min(1,Math.max(0,(bend-20)/25));
  if(!sure)return {over:0,angle:0};
  const read=(front,out)=>{const angle=Math.atan2(perp.dot(out),perp.dot(front))*deg;return {angle,over:Math.max(0,Math.abs(angle)-range[leg?1:0][angle>0?0:1])*sure}};
  // "Neutral" depends on the path the limb took to get there. Read it along the shortest
  // swing from hanging down, and along plain flexion, and only call it wrong if both do.
  const swing=new T.Quaternion().setFromUnitVectors(V(0,-1,0),u);
  const a=read(V(0,0,leg?1:-1).applyQuaternion(swing),V(side,0,0).applyQuaternion(swing));
  if(!a.over||Math.abs(u.x)>.9)return a;
  const x=V(1,0,0),n=u.clone().cross(x).normalize().multiplyScalar(leg?1:-1),c=read(n,x.addScaledVector(u,-u.x).normalize().multiplyScalar(side));
  return c.over<a.over?c:a;
}
// Ease a limb back into range. Half goes to the hand or foot and half to the elbow or
// knee, so a gripping hand or planted foot mostly stays where it is.
function ease(rig,b,i,strength){
  const now=twist(rig,b,i);if(!now.over)return 0;
  const {T,anchor}=rig,root=anchor(b,i),turn=(v,at,axis,a)=>v.clone().sub(at).applyQuaternion(new T.Quaternion().setFromAxisAngle(axis,a)).add(at);
  const joint=b.J[i].clone(),end=b.E[i].clone(),step=Math.min(now.over,24)/deg*strength;
  const axis=joint.clone().sub(root).normalize(),reach=end.clone().sub(root).normalize();
  const score=()=>twist(rig,b,i).over;
  let best=now.over,keep=[joint,end];
  for(const s of [-1,1]){
    b.J[i].copy(joint);b.E[i].copy(turn(end,root,axis,s*step*.5));let o=score();if(o<best-1e-6){best=o;keep=[b.J[i].clone(),b.E[i].clone()]}
    for(const k of [-1,1]){b.J[i].copy(turn(joint,root,reach,k*step*.6));o=score();if(o<best-1e-6){best=o;keep=[b.J[i].clone(),b.E[i].clone()]}}
  }
  b.J[i].copy(keep[0]);b.E[i].copy(keep[1]);return now.over;
}
module.exports={twist,ease,range};
