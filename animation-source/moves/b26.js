// Double leg takedown. Draft poses for review, not a finished animation.
module.exports={
 draft:true,
 warm:false,
 pin:[0,1],
 steps:[
  // hands inside, on their arms
  {pose:"136 126 80 1 186 100 186 100 154 194 112 194/236 126 96 -1 190 92 190 92 216 194 260 194",
   depth:"0 0 0 0 14 -14 14 -14 .3/0 0 0 0 16 -16 14 -14 .3",
   grips:"Rh~Lf.2 Lh~Rf.2 P:Lh>T(15,50,-10) P:Rh>T(-15,50,-10)"},
  // knees bend, back straight, head up
  {pose:"152 150 60 1 200 120 200 120 184 194 116 194/236 126 98 -1 190 92 190 92 216 194 260 194",
   depth:"2 0 0 0 16 -12 14 -14 .3/0 0 0 0 16 -16 16 -16 .3",
   grips:"Rh>T(-17,4,-10) Lh>T(17,4,-10) P:Lh>T(15,50,-8) P:Rh>T(-15,50,-8)"},
  // lead knee between their feet, head up on their ribs
  {pose:"194 152 58 1 236 150 236 150 174 192 146 194/240 126 112 -1 200 110 200 110 224 194 266 194",
   depth:"12 0 0 13 28 -18 12 -14 .3/0 0 0 0 18 -14 18 -18 .3",
   grips:"Rh~Lt.7b Lh~Rt.7b P:Lh>T(12,40,12) P:Rh>T(-10,44,12)"},
  // both arms locked behind the knees, back foot steps up
  {pose:"206 150 62 1 246 156 246 156 184 192 226 194/242 128 116 -1 200 110 200 110 226 194 268 194",
   depth:"12 0 0 12 24 -18 12 -34 .3/0 0 0 0 18 -14 18 -18 .3",
   grips:"Rh~Lt.95b Lh~Rt.95b P:Lh>T(12,36,12) P:Rh>T(-10,40,12)"},
  // finish on top, across their hips
  {pose:"232 160 14 1 256 186 268 186 172 194 180 194/266 187 4 -1 290 150 290 150 206 192 214 176",
   depth:"42 34 0 0 30 -14 74 48 .5/0 0 0 0 20 -20 16 -16 .5",
   grips:"Lh>T(20,2,2) Rh~Lt.6b P:Lh>T(10,44,12) P:Rh>T(-14,44,12)"}],
 glow:["Rh-Lf Lh-Rf", "Rh-W Lh-W", "Rh-Lt Lh-Rt", "Rh-Lt Lh-Rt", "C-W Rh-Lt"]};
