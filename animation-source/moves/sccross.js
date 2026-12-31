// Crossface side control, knees in: a still for the side control types. The last pose is the one shown.
// Your hands are locked in a gable grip behind the far shoulder: one arm under the head, one under the far armpit.
// One knee goes under their near armpit and the other sits tight at their near hip.
const under="200 187 177 1 165 158 165 158 252 194 252 194",flat="0 0 0 0 14 -14 15 -15 0.5";
const pose=`167 167 176 -1 135 192 190 180 120 194 206 194/${under}`,depth=`45 -90 -8 0 -8 -24 68 72 1.4/${flat}`;
const grips="Le>T(14,62,9) Lh>T(-17,56,10) Rh>T(-24,51,13) Re>T(-26,28,-4) Lh=Rf.99 Ln>T(27,55,16) Rn>T(25,-4,8) P:Le<T(-43,55,-4) P:Lh<T(-30,72,-24) P:Re<T(34,72,2) P:Rh<T(42,95,-15)";
module.exports={
 still:true,
 rig:{
   plants:[[0,'Lk',1,3],[0,'Rk',1,3],[1,'Lk',1,3],[1,'Rk',1,3]],
   share:.35,
   spine:[0,1,2].map(()=>[[-4,0,0],[0,0,0]])
 },
 warm:false,
 pin:[0,1],
 steps:[{pose,depth,grips},{pose,depth,grips},{pose,depth,grips}],
 glow:["Lf-N","Lh=Rh C-C","C-C Lf-N"]};
