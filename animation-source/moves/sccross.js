// Crossface side control, knees in: a still for the side control types. The last pose is the one shown.
// Your hands are locked in a gable grip behind the far shoulder: one arm under the head, one under the far armpit.
// One knee goes under their near armpit and the other sits tight at their near hip.
const under="200 187 177 1 165 158 165 158 252 194 252 194",flat="0 0 0 0 14 -14 15 -15 0.5";
const pose=`166 166 170 -1 135 192 190 180 146 194 206 194/${under}`,depth=`38 -90 -10 0 -8 -24 92 92 0.9/${flat}`;
const grips="Le>T(14,62,7) Lh>T(-17,56,10) Rh>T(-22,52,10) Re>T(-26,28,-4) Lh=Rf.99 Ln>T(22,34,9) Rn>T(25,-4,8) P:Le<T(-40,54,-4) P:Lh<T(-30,72,-24) P:Re<T(34,72,2) P:Rh<T(40,90,-12)";
module.exports={
 still:true,
 rig:{share:.35,spine:[[[-14,0,0],[0,0,0]],[[-14,0,0],[0,0,0]],[[-14,0,0],[0,0,0]]]},
 warm:false,
 pin:[0,1],
 steps:[{pose,depth,grips},{pose,depth,grips},{pose,depth,grips}],
 glow:["Lf-N","Lh=Rh C-C","C-C Lf-N"]};
