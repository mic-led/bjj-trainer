// Arm drag. Draft poses for review, not a finished animation.
module.exports={
 draft:true,
 warm:false,
 pin:[0,1],
 steps:[
  // catch the wrist on the same side
  {pose:"132 126 82 1 170 100 176 96 148 194 106 194/226 126 100 -1 190 100 160 90 206 194 250 194",
   depth:"0 0 0 0 14 -16 14 -14 .3/0 0 0 0 16 -16 14 -14 .3",
   grips:"Lh~Rf.9 P:Rh>T(-6,40,-15)"},
  // other hand cups the triceps
  {pose:"140 128 80 1 190 100 176 96 160 194 112 194/224 126 102 -1 190 100 160 90 204 194 248 194",
   depth:"0 8 0 0 -10 -16 14 -14 .3/0 0 0 0 16 -16 14 -14 .3",
   grips:"Lh~Rf.9 Rh~Ru.7b P:Rh>T(-6,38,-15)"},
  // pull the arm across and past your hip
  {pose:"166 130 80 1 196 100 186 104 190 194 136 194/222 128 108 -1 196 100 170 110 200 194 246 194",
   depth:"-12 -24 0 0 -10 -4 4 -26 .3/0 28 0 0 24 -4 14 -10 .3",
   grips:"Rh~Ru.7b Lh~Rf.8 P:Rh>T(20,20,-14)"},
  // step outside, chest on their shoulder
  {pose:"196 129 82 1 214 110 220 110 208 194 178 194/222 128 106 -1 196 100 190 100 230 194 210 194",
   depth:"-38 -60 0 0 -20 -30 -40 -30 .3/0 44 0 0 30 0 12 -10 .3",
   grips:"Rh~Ru.7b Lh>T(12,8,13) P:Rh>T(22,24,-10)"},
  // arm around the far hip, on their back
  {pose:"232 130 84 1 214 126 238 126 220 194 246 194/222 128 98 -1 226 120 206 110 236 194 210 194",
   depth:"-28 -112 0 0 14 14 -32 -24 .3/0 70 0 0 18 18 8 -4 .3",
   grips:"Rh>T(6,8,-13) Lh>T(-6,8,-13) P:Rh~Rf.7 P:Lh~Lf.7"}],
 glow:["Lh-Rf", "Lh-Rf Rh-Ru", "Rh-Ru", "Rh-Ru", "C-C"]};
