// Reverse scarf hold: a still for the side control types. The last pose is the one shown.
// The mirror of the scarf hold. You face their legs with your hip tight to their ribs, inside leg
// forward and outside leg back. Your inside arm blocks the far hip and the other holds the near leg.
const theirs="P:Re<T(34,56,-4) P:Rh<T(38,82,-8) P:Le<T(-38,54,-4) P:Lh<T(-26,40,-20)";
module.exports={
 still:true,
 warm:false,
 pin:1,
 rig:{share:.35,spine:[[[-4,0,0],[0,0,0]],[[-10,6,0],[0,0,0]],[[-10,6,0],[0,0,0]]]},
 steps:[
  {pose:"174 172 76 1 214 150 206 172 122 194 236 194/200 187 174 1 160 158 165 158 252 194 252 194",
   depth:"44 4 10 0 44 -10 82 78 0.8/0 0 0 0 40 -14 15 -15 0.5",
   grips:theirs},
  {pose:"174 185 58 1 222 160 206 190 122 194 236 194/200 187 174 1 160 158 165 158 252 194 252 194",
   depth:"36 4 24 0 34 -30 82 78 0.8/0 0 0 0 40 -14 15 -15 0.5",
   grips:"Le>T(-14,26,-18) Lh>T(-19,-3,-12) Rh~Rt.72 "+theirs},
  {pose:"174 185 58 1 222 160 206 190 122 194 236 194/200 187 174 1 160 158 165 158 252 194 252 194",
   depth:"36 4 24 0 34 -30 82 78 0.8/0 0 0 0 40 -14 15 -15 0.5",
   grips:"Le>T(-14,26,-18) Lh>T(-19,-3,-12) Rh~Rt.72 "+theirs}],
 glow:['Lt-mat','Lf-W Rh-Rt','Lf-W Rh-Rt']};
