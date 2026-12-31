// Hip bump sweep
// Their right hand is on the mat. Post on the left hand, turn the right shoulder
// over theirs, trap that arm, drive the hips up into them and turn them over it to mount.
// Their free hand stays above your leg the whole way. Under it, they could scoop the leg and get out.
module.exports={
 rig:{
   loose:true,
   share:.35,
   floorLocks:[[0,'Lh',1,3],[1,'Rh',1,1]],
   spine:[
     [[-4,6,0],[-4,0,0]],
     [[-3,14,0],[-4,4,0]],
     [[6,12,0],[-3,6,0]],
     [[0,8,0],[2,6,0]],
     [[-6,4,0],[0,0,0]]
   ]
 },
 warm:false,
 steps:[
  // up on the left elbow, guard just opened, their hand on the mat, your right hand on top of that shoulder
  {pose:"208 187 134 1 219 129 154 194 246 194 246 194/262 168 134 -1 226 164 198 195 288 194 296 194",
   depth:"-8 22 0 -16 -24 -54 34 -34 .8/10 0 0 0 20 -26 14 -14 .4",
   grips:"Rh>T(31,58,-7) P:Lh~Rt.35"},
  // sitting tall, right armpit over their right shoulder, arm wrapped behind the triceps
  {pose:"222 186 72 1 258 150 190 195 248 194 248 194/270 170 130 -1 238 160 214 194 292 194 300 194",
   depth:"-10 30 0 -22 -34 -60 34 -32 .8/10 0 0 0 20 -28 14 -14 .4",
   grips:"Re>T(32,45,16) Rh>T(34,20,6) P:Lh>T(13,9,-16)"},
  // hips off the mat and into their belly
  {pose:"242 152 74 1 270 146 200 194 250 194 252 194/284 164 100 -1 246 160 240 184 296 194 304 194",
   depth:"-12 28 0 -24 -44 -62 32 -30 .7/4 0 0 8 12 -34 14 -14 .4",
   grips:"Re>T(32,45,16) Rh>T(34,20,6) P:Lh~Rt.3"},
  // tipping over the trapped side
  {pose:"270 146 52 1 312 164 306 192 252 194 262 194/292 176 36 -1 280 160 300 176 264 190 274 192",
   depth:"-18 16 0 -14 -46 -66 30 -46 .8/-20 0 0 34 0 -44 6 -30 .5",
   grips:"Rh~Ru.7 P:Lh~Rt.3"},
  // mount, arm still held
  {pose:"312 160 46 1 332 180 372 193 276 193 276 193/300 187 0 -1 330 160 330 166 248 194 248 194",
   depth:"-20 6 0 -4 -44 -50 6 -46 .9/-20 0 0 0 -4 -36 -5 -35 .5",
   grips:"Rh~Ru.6 P:Lh<T(-15,44,-19) P:Le<T(-36,38,-8)"}],
 glow:["Lh-mat","Rh-Ru C-C","W-W Lh-mat","Rh-Ru","Rh-Ru W-W"]};
