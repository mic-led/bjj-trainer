// Front headlock guillotine. Draft poses for review, not a finished animation.
module.exports={
 draft:true,
 warm:false,
 pin:[0,1],
 steps:[
  // arm around the neck, wrist under the chin
  {pose:"272 158 170 -1 200 180 196 180 344 194 336 194/132 172 0 1 200 192 196 192 112 194 100 194",
   depth:"0 0 0 0 26 -10 26 -22 .3/0 0 0 0 26 -26 12 -12 .3",
   grips:"Re>T(-17,60,2) Rh>T(6,58,-13) Lh~Ru.6"},
  // chest heavy on the back of the head
  {pose:"264 160 174 -1 200 180 196 180 340 194 330 194/132 172 0 1 200 192 196 192 112 194 100 194",
   depth:"0 0 0 0 26 -10 26 -22 .3/0 0 0 0 26 -26 12 -12 .3",
   grips:"Re>T(-17,58,2) Rh>T(6,58,-13) Lh~Ru.5"},
  // lock your hands
  {pose:"264 160 172 -1 200 180 196 180 340 194 330 194/132 172 0 1 200 192 196 192 112 194 100 194",
   depth:"0 0 0 0 10 -10 26 -22 .3/0 0 0 0 26 -26 12 -12 .3",
   grips:"Re>T(-17,58,2) Rh>T(8,57,-13) Lh=Rf.98"},
  // sit to guard, legs around them
  {pose:"222 185 48 -1 200 160 200 160 170 150 170 150/150 166 10 1 214 180 200 186 122 194 112 194",
   depth:"12 0 0 0 0 -10 -4 4 1.6/-6 0 0 0 30 -20 14 -14 .5",
   grips:"Re>T(-17,60,2) Rh>T(14,56,-10) Lh=Rf.98 Rk>T(4,10,20) Lk>T(-4,-2,20)"},
  // lift the wrist, hips up, squeeze
  {pose:"218 182 32 -1 200 160 200 160 170 150 170 150/150 166 8 1 214 180 200 186 122 194 112 194",
   depth:"12 0 0 0 0 -10 -4 4 1.6/-6 0 0 0 30 -20 14 -14 .5",
   grips:"Re>T(-16,57,2) Rh>T(14,56,-10) Lh=Rf.98 Rk>T(4,10,20) Lk>T(-4,-2,20)"}],
 glow:["Rf-N", "Rf-N C-H", "Rf-N Lh=Rh", "Rf-N Lh=Rh", "Rf-N Lh=Rh"]};
