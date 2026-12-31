// Kimura from guard. Draft poses for review, not a finished animation.
module.exports={
 draft:true,
 warm:false,
 pin:[0,1],
 steps:[
  // grab the wrist of the posted hand
  {pose:"213 187 138 1 219 150 190 186 254 194 262 194/266 167 128 -1 226 164 200 195 292 194 300 194",
   depth:"-8 14 0 -8 20 -36 44 -34 1.1/8 0 0 0 26 -36 16 -16 .5",
   grips:"Lh~Rf.9 P:Lh>T(18,8,-12)"},
  // sit up, arm over the shoulder, grab your own wrist
  {pose:"226 185 76 1 250 150 210 186 256 194 268 194/272 170 134 -1 238 160 218 194 296 194 304 194",
   depth:"-10 28 0 -18 -30 -36 42 -34 1.1/10 0 0 0 24 -40 16 -16 .5",
   grips:"Re>T(30,54,8) Rh=Lf.88 Lh~Rf.88 P:Lh>T(20,8,-10)"},
  // lie back, elbow tight to your chest
  {pose:"222 185 176 1 200 150 196 150 254 194 262 194/254 168 150 -1 180 190 206 160 290 194 298 194",
   depth:"-6 10 0 0 -14 -22 40 -36 1.1/6 0 0 0 34 -22 18 -18 .8",
   grips:"Rh=Lf.88 Lh~Rf.88 P:Re>T(-6,36,-20)"},
  // hips out to the side, leg over their back
  {pose:"224 185 178 1 200 150 196 150 262 140 258 192/252 168 152 -1 180 190 206 160 290 194 298 194",
   depth:"4 -30 -20 0 -14 -22 -4 -38 1.3/2 0 0 0 34 -22 18 -18 .8",
   grips:"Rh=Lf.88 Lh~Rf.88 P:Re>T(-8,38,-20) Rk>T(-2,28,20)"},
  // turn the hand up behind their back
  {pose:"224 185 178 1 200 150 196 150 262 140 258 192/252 168 152 -1 180 190 226 150 290 194 298 194",
   depth:"4 -34 -24 0 -14 -22 -4 -38 1.3/2 0 0 0 34 -26 18 -18 .8",
   grips:"Rh=Lf.88 Lh~Rf.88 P:Re<T(36,30,10) P:Rh<T(20,12,18) Rk>T(-2,28,20)"}],
 glow:["Lh-Rf", "Lh-Rf Rh=Lf", "Lh-Rf Rh=Lf", "Lh-Rf Rh=Lf", "Lh-Rf Rh=Lf"]};
