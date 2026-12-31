// Hip bump sweep
// Their right hand is on the mat. Post on the left hand, trap that arm with the
// right, drive the hips up into them and turn them over the trapped side to mount.
module.exports={
 rig:{
   share:.35,
   floorLocks:[[0,'Lh',1,3],[1,'Rh',1,1]],
   spine:[
     [[-6,-6,0],[-4,0,0]],
     [[-5,-12,0],[-4,4,0]],
     [[6,-10,0],[-3,6,0]],
     [[0,-6,0],[2,6,0]],
     [[-3,0,0],[0,0,0]]
   ]
 },
 warm:false,
 steps:[
  // up on the left elbow, guard just opened, their hand on the mat
  {pose:"206 187 142 1 226 150 152 194 246 194 246 194/260 165 134 -1 212 176 198 195 288 194 296 194",
   depth:"0 -10 0 0 8 -44 34 -34 .8/0 0 0 0 16 -30 14 -14 .4",
   grips:""},
  // sitting tall, chest to chest, right arm over the shoulder and around the triceps
  {pose:"218 187 84 1 264 126 186 195 248 194 248 194/268 165 98 -1 226 172 214 194 292 194 300 194",
   depth:"0 -18 0 0 -18 -40 34 -32 .8/0 0 0 0 16 -34 14 -14 .4",
   grips:"Rh~Ru.6 Re>T(12,56,-12)"},
  // hips off the mat and into their belly
  {pose:"238 152 82 1 280 124 194 194 250 194 252 194/280 162 74 -1 242 160 236 184 296 194 304 194",
   depth:"-6 -22 0 -6 -22 -46 32 -30 .7/-4 0 0 14 12 -36 14 -14 .4",
   grips:"Rh~Ru.6 Re>T(14,60,-10)"},
  // tipping over the trapped side
  {pose:"268 146 70 1 316 158 306 192 252 194 262 194/292 176 36 -1 280 160 300 176 264 190 274 192",
   depth:"-18 -14 0 -4 -26 -58 30 -46 .8/-20 0 0 34 0 -44 6 -30 .5",
   grips:"Rh~Ru.6"},
  // mount, arm still held
  {pose:"316 160 66 1 340 178 372 193 276 193 276 193/300 187 0 -1 330 160 330 166 248 194 248 194",
   depth:"-20 0 0 0 -36 -50 6 -46 .9/-20 0 0 0 -4 -36 -5 -35 .5",
   grips:"Rh~Ru.6 Ln>T(27,22,4) Rn>T(-27,22,4)"}],
 glow:["Lh-mat","Rh-Ru C-C","W-W Lh-mat","Rh-Ru","Rh-Ru W-W"]};
