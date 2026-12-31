// Guillotine from guard. Draft poses for review, not a finished animation.
module.exports={
 draft:true,
 warm:false,
 pin:[0,1],
 steps:[
  // they drive in, your arm wraps the neck
  {pose:"220 185 138 1 214 140 160 190 254 194 262 194/258 170 166 -1 190 192 200 192 292 194 300 194",
   depth:"-10 8 0 0 24 -44 34 -34 1/14 0 0 0 38 -20 18 -18 .8",
   grips:"Re>T(-16,52,8) Rh>T(5,56,-12)"},
  // lock your hands
  {pose:"220 185 138 1 214 140 200 140 254 194 262 194/258 170 168 -1 190 192 200 192 292 194 300 194",
   depth:"-10 8 0 0 14 -6 34 -34 1/14 0 0 0 38 -20 18 -18 .8",
   grips:"Re>T(-16,52,8) Rh>T(6,56,-12) Lh=Rf.98"},
  // hips back, close your guard
  {pose:"216 185 140 1 214 140 200 140 262 140 266 150/256 170 170 -1 190 192 200 192 292 194 300 194",
   depth:"-10 8 0 0 14 -6 -2 6 1.6/12 0 0 0 38 -20 18 -18 1.2",
   grips:"Re>T(-16,52,8) Rh>T(6,56,-12) Lh=Rf.98 Rk>T(6,21,21) Lk>T(-6,8,21)"},
  // elbow tight to your ribs
  {pose:"217 185 146 1 214 140 200 140 262 140 266 150/256 170 170 -1 190 192 200 192 292 194 300 194",
   depth:"-10 6 0 0 14 -6 -2 6 1.6/12 0 0 0 38 -20 18 -18 1.2",
   grips:"Re>T(-14,48,8) Rh>T(7,56,-12) Lh=Rf.98 Rk>T(6,23,21) Lk>T(-6,10,21)"},
  // lift the wrist and crunch
  {pose:"218 185 152 1 214 140 200 140 262 140 266 150/256 170 170 -1 190 192 200 192 292 194 300 194",
   depth:"-10 6 0 0 14 -6 -2 6 1.6/12 0 0 0 38 -20 18 -18 1.2",
   grips:"Re>T(-13,46,8) Rh>T(8,56,-11) Lh=Rf.98 Rk>T(6,25,21) Lk>T(-6,12,21)"}],
 glow:["Rf-N", "Rf-N Lh=Rh", "Rf-N Lh=Rh Lk-W", "Rf-N Lh=Rh", "Rf-N Lh=Rh"]};
