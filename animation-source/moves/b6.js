// Half guard underhook sweep. Draft poses for review, not a finished animation.
module.exports={
 draft:true,
 warm:false,
 pin:[0,1],
 steps:[
  // on your side, underhook, head on their chest
  {pose:"202 187 172 1 170 160 180 150 244 192 250 176/208 169 168 -1 150 192 165 180 262 194 264 192",
   depth:"2 0 -48 0 24 -20 14 -6 .8/2 8 0 0 26 -28 38 0 .6",
   grips:"Le>T(27,34,-2) Lh>T(10,40,14) Lk~Rs.6 Rh~Lu.5 P:Lh>T(18,60,10)"},
  // free hand blocks the crossface
  {pose:"202 187 172 1 170 160 180 150 244 192 250 176/208 169 168 -1 150 192 165 180 262 194 264 192",
   depth:"2 0 -52 0 24 -20 14 -6 .8/2 8 0 0 26 -28 38 0 .6",
   grips:"Le>T(27,34,-2) Lh>T(8,40,14) Lk~Rs.6 Rh~Lu.75"},
  // scoot down, hug the far hip
  {pose:"212 187 172 1 190 160 200 150 250 192 256 176/204 162 162 -1 150 192 150 192 262 194 264 192",
   depth:"0 0 -56 0 24 -20 14 -6 .8/2 8 0 0 30 -24 38 0 .6",
   grips:"Le>T(26,20,2) Lh>T(-4,14,13) Lk~Rs.6 Rh~Lt.7"},
  // come to your knees and drive
  {pose:"226 162 138 -1 206 170 210 150 262 194 270 194/212 156 148 -1 160 192 160 192 264 194 258 194",
   depth:"-34 12 0 0 -14 -44 -22 -46 .5/8 6 0 0 34 -16 26 -6 .6",
   grips:"Lh>T(-14,6,13) Rh~Rt.8"},
  // finish on top
  {pose:"214 162 170 1 190 186 190 186 262 194 258 194/196 187 6 1 165 158 165 158 140 194 140 194",
   depth:"-30 -60 0 0 10 -10 -50 -30 .6/0 0 0 0 14 -14 16 -16 .5",
   grips:"Lh>T(-14,44,10) Rh>T(-18,6,4)"}],
 glow:["Lf-Ru Lk-Rs", "Rh-Lu", "Lf-W", "Lf-W Rh-Rt", "C-C"]};
