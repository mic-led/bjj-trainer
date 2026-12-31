// Kimura from side control. Draft poses for review, not a finished animation.
module.exports={
 draft:true,
 warm:false,
 pin:[0,1],
 steps:[
  // pin the wrist down by their hip
  {pose:"170 166 178 -1 135 192 190 180 148 194 200 194/200 187 176 1 165 158 165 158 252 194 252 194",
   depth:"62 -90 0 0 -8 -24 100 100 .7/0 0 0 0 14 -14 15 -15 .5",
   grips:"P:Re<T(33,56,-4) P:Rh<T(40,82,-8) P:Le<T(-42,30,-2) P:Lh<T(-38,2,-4) Rh~Lf.9 Lh>T(-34,60,4)"},
  // other arm behind the elbow, grab your own wrist
  {pose:"170 166 178 -1 135 192 190 180 148 194 200 194/200 187 176 1 165 158 165 158 252 194 252 194",
   depth:"44 -90 0 0 -8 -24 88 88 .7/0 0 0 0 14 -14 15 -15 .5",
   grips:"P:Re<T(33,56,-4) P:Rh<T(40,82,-8) P:Le<T(-40,34,-6) P:Lh<T(-34,6,-8) Rh~Lf.9 Le>T(-34,54,2) Lh=Rf.88"},
  // pull the elbow tight to your chest
  {pose:"168 162 178 -1 135 192 190 180 146 194 198 194/200 187 176 1 165 158 165 158 252 194 252 194",
   depth:"44 -90 0 0 -8 -24 88 88 .7/0 0 0 0 14 -14 15 -15 .5",
   grips:"P:Re<T(33,56,-4) P:Rh<T(40,82,-8) P:Le<T(-26,40,-24) P:Lh<T(-30,10,-22) Rh~Lf.9 Lh=Rf.88"},
  // step around the head
  {pose:"128 160 172 -1 150 170 170 170 108 194 96 194/200 187 176 1 165 158 165 158 252 194 252 194",
   depth:"30 -140 0 0 -8 -24 56 20 .8/2 0 -26 0 14 -14 15 -15 .5",
   grips:"P:Re<T(33,56,-4) P:Rh<T(40,82,-8) P:Le<T(-26,40,-24) P:Lh<T(-34,12,-18) Rh~Lf.9 Lh=Rf.88"},
  // turn the hand up behind their back
  {pose:"128 158 170 -1 150 170 170 170 108 194 96 194/200 187 176 1 165 158 165 158 252 194 252 194",
   depth:"30 -140 0 0 -8 -24 56 20 .8/2 0 -46 0 14 -14 15 -15 .5",
   grips:"P:Re<T(33,56,-4) P:Rh<T(40,82,-8) P:Le<T(-36,34,4) P:Lh<T(-18,16,16) Rh~Lf.9 Lh=Rf.88"}],
 glow:["Rh-Lf", "Rh-Lf Lh=Rf", "Rh-Lf Lh=Rf", "Rh-Lf Lh=Rf", "Rh-Lf Lh=Rf"]};
