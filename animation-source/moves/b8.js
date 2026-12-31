// Scissor sweep. Draft poses for review, not a finished animation.
module.exports={
 draft:true,
 warm:false,
 pin:[0,1],
 steps:[
  // break posture, guard opens
  {pose:"222 185 178 1 214 150 200 150 256 194 262 194/254 168 128 -1 206 190 206 170 290 194 298 194",
   depth:"0 0 0 0 0 -20 40 -40 1.1/4 0 0 0 28 -24 18 -18 .8",
   grips:"Rh>T(8,44,-14) Lh~Rf.9"},
  // hip out, shin across the belly
  {pose:"200 184 168 1 214 150 200 150 234 150 238 158/250 168 132 -1 206 190 206 160 290 194 298 194",
   depth:"6 24 58 0 0 -20 -14 22 .8/2 0 0 0 28 -28 18 -18 .8",
   grips:"Rh>T(8,44,-14) Lh~Rf.9 Rn>T(-26,12,-17) Rf>T(18,12,-17)"},
  // other leg low against their knee
  {pose:"200 184 166 1 214 150 200 150 234 150 270 192/250 168 135 -1 206 190 206 160 290 194 298 194",
   depth:"6 24 60 0 0 -20 -14 -42 .8/2 0 0 0 28 -28 18 -18 .8",
   grips:"Rh>T(8,44,-14) Lh~Rf.9 Rn>T(-26,12,-17) Rf>T(18,12,-17) Lk~Rs.25"},
  // pull them onto you
  {pose:"202 184 168 1 214 150 200 150 232 150 270 192/246 160 152 -1 190 180 196 160 290 192 298 194",
   depth:"6 24 60 0 0 -20 -14 -42 .8/2 0 0 0 28 -28 18 -18 .8",
   grips:"Rh>T(8,44,-14) Lh~Rf.9 Rn>T(-26,12,-17) Rf>T(18,12,-17) Lk~Rs.25"},
  // scissor, come up to mount
  {pose:"250 160 68 1 250 192 250 192 226 193 274 193/250 187 0 -1 250 150 250 150 240 194 260 194",
   depth:"-24 90 0 0 -70 -74 20 20 .9/-4 90 0 0 -40 -40 50 50 .5",
   grips:"Rh>T(8,44,-14) Lh~Rf.9"}],
 glow:["Rh-C Lh-Rf", "Rs-C", "Rs-C Ls-Rs", "Rs-C Ls-Rs", "W-W"]};
