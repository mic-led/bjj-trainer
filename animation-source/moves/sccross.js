// Crossface side control, knees in: a still for the side control types. The last pose is the one shown.
// Your hands are locked in a gable grip behind the far shoulder: one arm under the head, one under the far armpit.
// One knee goes under their near armpit and the other sits tight at their near hip.
const under="200 187 174 1 165 158 165 158 252 194 252 194",flat="0 0 0 0 14 -14 15 -15 0.5";
const pose=`172 172 178 -1 135 192 190 180 140 194 204 194/${under}`,depth=`54 -90 0 0 -8 -24 100 100 0.9/${flat}`;
const grips="Le>T(14,62,7) Lh>T(-17,56,10) Rh>T(-22,52,10) Re>T(-14,26,-18) Lh=Rf.99 Ln>T(25,42,8) Rn>T(23,2,8) P:Le<T(-40,54,-4) P:Lh<T(-30,72,-24) P:Re<T(36,66,-6) P:Rh<T(40,90,-12)";
module.exports={
 still:true,
 warm:false,
 pin:1,
 steps:[{pose,depth,grips},{pose,depth,grips},{pose,depth,grips}],
 glow:["Lf-N","Lh=Rh Lf-N","Lh=Rh Lf-N"]};
