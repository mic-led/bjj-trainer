// Cross collar choke from mount. Draft poses for review, not a finished animation.
module.exports={
 draft:true,
 warm:false,
 pin:[0,1],
 steps:[
  // one hand deep in the collar, palm up
  {pose:"180 160 122 -1 134 192 150 160 222 193 222 193/200 187 180 1 165 158 165 158 252 194 252 194",
   depth:"0 0 0 0 34 -4 26 -26 .9/0 0 0 0 14 -14 15 -15 .5",
   grips:"Rh>T(11,55,-7) P:Rh~Rf.6 P:Lh~Rf.35"},
  // second hand grips the other collar
  {pose:"180 160 126 -1 150 160 150 160 222 193 222 193/200 187 180 1 165 158 165 158 252 194 252 194",
   depth:"0 0 0 0 4 -4 26 -26 .9/0 0 0 0 14 -14 15 -15 .5",
   grips:"Rh>T(11,55,-7) Lh>T(-11,54,-8) P:Rh~Lf.5 P:Lh~Rf.5"},
  // head low to the mat
  {pose:"182 164 160 -1 150 160 150 160 222 193 222 193/200 187 180 1 165 158 165 158 252 194 252 194",
   depth:"0 0 0 10 4 -4 26 -26 .9/0 0 0 0 14 -14 15 -15 .5",
   grips:"Rh>T(8,57,-9) Lh>T(-9,52,-12) P:Rh~Lf.4 P:Lh~Rf.4"},
  // elbows back to your ribs
  {pose:"184 164 164 -1 150 160 150 160 222 193 222 193/200 187 180 1 165 158 165 158 252 194 252 194",
   depth:"0 0 0 10 4 -4 26 -26 .9/0 0 0 0 14 -14 15 -15 .5",
   grips:"Rh>T(8,57,-9) Lh>T(-9,52,-12) Re<T(24,28,-14) Le<T(-24,28,-14) P:Rh~Lf.4 P:Lh~Rf.4"},
  // turn the wrists and squeeze
  {pose:"184 165 168 -1 150 160 150 160 222 193 222 193/200 187 180 1 165 158 165 158 252 194 252 194",
   depth:"0 0 0 10 4 -4 26 -26 .9/0 0 0 0 14 -14 15 -15 .5",
   grips:"Rh>T(8,57,-9) Lh>T(-9,52,-12) Re<T(24,28,-14) Le<T(-24,28,-14) P:Rh~Lf.4 P:Lh~Rf.4"}],
 glow:["Rh-N", "Rh-N Lh-N", "Rh-N Lh-N", "Rh-N Lh-N", "Rh-N Lh-N"]};
