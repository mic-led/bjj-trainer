// Hip bump sweep
// Their right hand is on the mat outside your left hip. Post on the left hand, turn the right
// shoulder over theirs, trap that arm, drive the hips up into them and turn them over it to mount.
// Both of their arms stay over your thighs the whole way. Under a leg, they could scoop it and get out.
module.exports={
 rig:{
   share:.35,
   floorLocks:[[0,'Lh',1,3],[1,'Rh',1,2]],
   spine:[
     [[-4,6,0],[-4,0,0]],
     [[-3,14,0],[-6,4,0]],
     [[6,12,0],[-3,6,0]],
     [[0,8,0],[2,6,0]],
     [[-6,4,0],[0,0,0]]
   ]
 },
 warm:false,
 pin:[0,1],
 steps:[
  // up on the left elbow, guard just opened, their hand on the mat, your right hand on top of that shoulder
  {pose:"213 187 138 1 219 129 158 194 254 194 262 194/266 167 132 -1 226 164 200 195 292 194 300 194",
   depth:"-8 20 0 -14 -24 -58 44 -34 1.1/8 0 0 0 20 -40 16 -16 .5",
   grips:"Rh>T(31,58,-7) P:Lh>T(20,8,-10) Ln>T(55,5,-28)"},
  // sitting tall, right armpit over their right shoulder, arm wrapped behind the triceps
  {pose:"226 184 74 1 258 150 194 195 256 194 270 194/270 170 138 -1 238 160 218 195 296 194 304 194",
   depth:"-10 30 0 -20 -34 -62 42 -34 1.1/10 0 0 0 20 -44 16 -16 .5",
   grips:"Re>T(27,60,4) Rh~Ru.7b P:Lh>T(20,8,-10) Ln>T(50,11,-20)"},
  // hips off the mat and into their belly, left knee down
  {pose:"258 157 76 1 270 146 202 194 252 194 228 194/286 164 98 -1 246 160 230 172 298 194 306 194",
   depth:"-12 28 0 -22 -44 -64 32 -36 .8/6 0 0 8 12 -44 14 -14 .4",
   grips:"Re>T(32,45,16) Rh~Ru.6b P:Lh~Rt.3"},
  // tipping over the trapped side
  {pose:"272 146 56 1 312 164 306 192 254 194 262 194/292 176 36 -1 280 160 316 160 264 190 274 192",
   depth:"-18 16 0 -12 -46 -66 28 -52 .8/-20 0 0 30 0 -44 6 -30 .5",
   grips:"Rh~Ru.6b P:Lh~Rt.3 P:Re<T(27,43,-29) P:Rh<T(-1,38,-23)"},
  // mount, arm still held
  {pose:"312 160 46 1 332 180 372 193 276 193 276 193/300 187 0 -1 330 160 330 166 248 194 248 194",
   depth:"-20 6 0 -4 -44 -50 6 -46 .9/-20 0 0 0 -4 -36 -5 -35 .5",
   grips:"Rh~Ru.6b P:Lh<T(-15,44,-19) P:Le<T(-36,38,-8) P:Re<T(29,41,-27) P:Rh<T(1,37,-23)"}],
 glow:["Lh-mat","Rf-Ru C-C","W-W Lh-mat","Rh-Ru","Rh-Ru W-W"]};
