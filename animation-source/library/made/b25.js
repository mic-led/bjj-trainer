// Grip break, standing. Both stances are GrappleMap position 94, "symmetric staggered standing", moved 30 cm closer. Feet are theirs throughout.
//   ours: where the hands go, a few degrees of lean, and the hips sliding back at step 4
// You stand at +x facing -x. +z is your left. They hold your right lapel with their left hand.
const {adjust}=require('../stick');
module.exports=({M,vec,V})=>{const [me0,far]=vec(M[94].f[0]),near=far.map(p=>p.clone().add(V(.3,0,0)));
  // a point on a chest: up from the hips, out to the front, across to that person's right
  const chest=(J,down,front,right)=>{const S=J[10].clone().lerp(J[11],.5),up=S.clone().sub(J[20]).normalize(),r=J[11].clone().sub(J[10]).normalize(),f=up.clone().cross(r);return S.addScaledVector(up,-down).addScaledVector(f,front).addScaledVector(r,right)};
  const on=(p,off=.07)=>({on:p,off}),arm=(J,t,out=[0,0,0])=>J[14].clone().lerp(J[12],t).add(V(...out));      // a point on their left forearm
  const mine=[[1.3,.5,-.1],[1.3,.5,.75]],theirs=[[-.3,.5,.95],[-.1,.5,.1]];
  const f=(m,mh,t,th)=>{const a=adjust(me0,m),b=adjust(near,{...t,hands:th(a),elbows:theirs});return [adjust(me0,{...m,hands:mh(a,b),elbows:mine}),b]};
  const lapel=a=>on(chest(a,.1,.1,.07),.055),two=(a,b)=>[on(arm(b,.02)),on(arm(b,.42))];
  const ready=[[.31,1.15,.08],[.31,1.18,.52]],free=[.05,1.24,.66];
  return [
    // 1 stance, elbows in, they have the lapel
    f({lean:-4},()=>ready,{},a=>[free,lapel(a)]),
    // 2 both hands on that sleeve
    f({lean:-4},two,{},a=>[free,lapel(a)]),
    // 3 turn the pressure up against the thumb: the hand comes up and off the chest a little
    f({lean:-6},two,{},a=>[free,on(chest(a,.05,.18,.05))]),
    // 4 hips back while both hands push the arm away
    f({hip:[.06,-.01,0],lean:-4},two,{},a=>[free,on(chest(a,.1,.28,.08))]),
    f({hip:[.1,-.02,0],lean:2},two,{},a=>[free,[.05,1.16,.24]]),
    // 5 your right hand never lets go of that sleeve, and your left goes straight to the collar
    f({hip:[.05,-.01,0],lean:3},(a,b)=>[on(arm(b,.02)),on(chest(b,.1,.24,.0))],{},()=>[free,[.03,1.12,.22]]),
    f({lean:6},(a,b)=>[on(arm(b,.02)),on(chest(b,.1,.1,.07),.055)],{},()=>[free,[.0,1.08,.22]])]};
