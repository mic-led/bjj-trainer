// Holding side control. Knees in is the base: one under the near armpit, one at the near hip.
// The legs only shoot back in step 4, as the answer to a bridge.
const u="/200 187 177 1 165 158 165 158 252 194 252 194",f="/0 0 0 0 14 -14 15 -15 0.5";
const lock="Le>T(14,62,9) Lh>T(-17,56,10) Rh>T(-26,51,11) Re>T(-27,24,-5) Lh=Rf.99",knees=" Ln>T(27,55,16) Rn>T(25,-4,8) ";
const near="P:Re<T(34,72,2) P:Rh<T(42,95,-15) ",free=near+"P:Le<T(-42,57,-5) P:Lh<T(-32,84,-10)",caught=near+"P:Le<T(-43,55,-4) P:Lh<T(-30,72,-24)";
const tight="167 167 176 -1 135 192 190 180 120 194 206 194"+u,tightDepth="45 -90 -8 0 -8 -24 68 72 1.4"+f;
module.exports={
 rig:{
   plants:[[0,'Lk',1,3],[0,'Rk',1,3],[1,'Lk',1,5],[1,'Rk',1,5]],
   share:.72,
   // After the knees release, unwind the right hip and keep the crossface clear of the neck.
   finish(rig, frames, stops, holds, lengths){
     for(const pair of frames.slice(stops[2]+1)){
       rig.reset();
       for(let n=0;n<96;n++){
         if(n<6) rig.ease(pair[0],2,.25);
         for(const body of pair) lengths(rig,body);
         rig.hits(pair);
         rig.floor(pair);
         if(n>=8 && rig.pen(pair)[0]>-.18) break;
       }
     }
   },
   spine:[
     [[-4,0,0],[0,0,0]],
     [[-4,0,0],[0,0,0]],
     [[-4,0,0],[0,0,0]],
     [[-12,0,0],[0,0,0]],
     [[-6,-4,0],[0,3,0]]
   ]
 },
 warm:true,
 pin:[0,1],
 steps:[
  {pose:tight.replace("165 158 165 158","166 190 160 186"),depth:tightDepth,grips:"Le>T(16,62,7) Lh>T(-14,58,12) Re>T(-25,23,-9) Rh>T(-32,44,9)"+knees+free},
  {pose:tight,depth:tightDepth,grips:"Le>T(16,62,7) Lh>T(-15,57,11) Re>T(-28,24,-6) Rh>T(-29,45,10)"+knees+free},
  {pose:tight,depth:tightDepth,grips:lock+knees+caught},
  {pose:"~166 165 171 -1 135 192 190 180 140 192 210 192"+u,depth:"45 -90 -8 0 -8 -24 98 98 1.2"+f,grips:lock+" "+caught},
  {pose:"166 174 172 -1 135 192 190 180 146 194 198 194"+u,depth:"42 -90 -10 0 -8 -24 116 118 0.5"+f,grips:lock+" Ln>T(86,46,9) Rn>T(68,-8,6) "+caught},
  {pose:"~166 166 172 -1 135 192 190 180 150 194 194 194"+u,depth:"48 -90 0 0 -8 -24 72 74 0.6"+f,grips:lock+" "+caught},
  {pose:"168 178 170 -1 135 192 190 180 216 194 150 192"+u,depth:"46 -90 34 0 -8 -24 96 92 0.6"+f,grips:lock+" "+caught}],
 glow:["C-C","Lu-H C-C","Lh=Rh Lf-N","C-C Lh=Rh","C-C Lh=Rh"]};
