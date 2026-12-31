// Elbow-knee escape. Draft poses for review, not a finished animation.
module.exports={
 draft:true,
 warm:false,
 pin:[0,1],
 steps:[
  // onto one hip, elbow and hand on their knee
  {pose:"202 187 180 1 176 170 176 160 246 194 240 194/180 160 118 -1 126 190 118 190 222 194 222 194",
   depth:"-6 0 -46 0 40 30 16 -8 .4/0 0 0 0 26 -26 27 -27 .9",
   grips:"Rh~Lt.85 Lh~Lt.7"},
  // shrimp away, bottom knee comes through
  {pose:"206 187 178 1 176 170 176 160 226 176 244 194/184 160 118 -1 126 190 118 190 226 194 226 194",
   depth:"-24 14 -60 0 40 30 14 -18 .4/6 0 0 0 26 -26 34 -27 .9",
   grips:"Rh~Lt.85 Lh~Lt.7 Rn>T(-12,-22,-17)"},
  // hook their leg, half guard
  {pose:"210 187 178 1 176 160 186 150 236 180 246 184/200 160 124 -1 140 190 134 190 240 194 240 194",
   depth:"-16 10 -44 0 24 14 10 40 .5/8 0 0 0 26 -26 34 -27 .9",
   grips:"Rh>T(-16,30,-13) Lh~Lu.5 Rn>T(-8,2,-17) Lf~Ls.6"},
  // shrimp the other way, second knee comes in
  {pose:"184 187 178 1 180 150 184 150 236 170 236 170/228 160 128 -1 172 190 166 190 268 194 268 194",
   depth:"2 0 6 0 14 -14 16 -16 .6/2 0 0 0 26 -26 28 -28 .9",
   grips:"Rh>T(-14,38,-13) Lh>T(14,38,-13) Rn>T(-16,16,-17) Ln>T(14,12,-17)"},
  // close the guard
  {pose:"222 184 185 1 200 158 210 162 258 135 264 146/248 168 106 -1 206 170 182 158 274 194 282 194",
   depth:"0 0 0 0 8 -2 -5 4 2.2/0 0 0 0 20 2 20 -20 1.4",
   grips:"Lh~Rf.85 Rh~Rf.35 Rk>T(6,21,21) Lk>T(-6,8,21) Rn>T(-30,17,1) Ln>T(30,15,1)"}],
 glow:["Rh-Lt Lh-Lt", "Rh-Lt", "Lk-Ls", "Rs-C Ls-C", "Ls-W Rs-W"]};
