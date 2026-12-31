// Hip block side control: a still for the side control types. The last pose is the one shown.
// Same chest and crossface as sccross. The far arm comes back and its forearm wedges their near hip.
const pose="166 168 171 -1 135 192 200 190 146 194 210 194/200 187 177 1 165 158 165 158 252 194 252 194",depth="42 -90 -10 0 -8 34 96 92 0.9/0 0 0 0 14 -14 15 -15 0.5";
const grips="Le>T(14,62,7) Lh>T(-12,58,11) Re>T(26,14,0) Rh>T(22,-8,2) Ln>T(24,34,9) P:Le<T(-40,54,-4) P:Lh<T(-30,72,-24) P:Re<T(34,72,2) P:Rh<T(40,90,-12)";
module.exports={
 still:true,
 rig:{share:.35,spine:[0,1,2].map(()=>[[-12,0,0],[0,0,0]])},
 warm:false,
 pin:[0,1],
 steps:[{pose,depth,grips},{pose,depth,grips},{pose,depth,grips}],
 glow:["C-C","Lf-N Rf-W","Lf-N Rf-W"]};
