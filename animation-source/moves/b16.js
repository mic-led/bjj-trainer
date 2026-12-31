// Holding side control. Knees in is the base: one under the near armpit, one at the near hip.
// The legs only shoot back in step 4, as the answer to a bridge.
const u="/200 187 177 1 165 158 165 158 252 194 252 194",f="/0 0 0 0 14 -14 15 -15 0.5";
const lock="Le>T(14,62,7) Lh>T(-17,56,10) Rh>T(-19,54,10) Re>T(-26,28,-4) Lh=Rf.99",knees=" Ln>T(22,34,9) Rn>T(25,-4,8) ";
const near="P:Re<T(34,72,2) P:Rh<T(40,90,-12) ",free=near+"P:Le<T(-38,56,-4) P:Lh<T(-32,84,-10)",caught=near+"P:Le<T(-40,54,-4) P:Lh<T(-30,72,-24)";
const tight="166 166 170 -1 135 192 190 180 146 194 206 194"+u,tightDepth="38 -90 -10 0 -8 -24 92 92 0.9"+f;
module.exports={
 rig:{
   share:.72,
   spine:[
     [[-14,0,0],[0,0,0]],
     [[-14,0,0],[0,0,0]],
     [[-14,0,0],[0,0,0]],
     [[-12,0,0],[0,0,0]],
     [[-6,-4,0],[0,3,0]]
   ]
 },
 warm:true,
 pin:[0,1],
 steps:[
  {pose:tight.replace("165 158 165 158","166 190 160 186"),depth:tightDepth,grips:"Le>T(16,62,7) Lh>T(-11,59,11) Re>T(-27,26,-6) Rh>T(-31,38,6)"+knees+free},
  {pose:tight,depth:tightDepth,grips:"Le>T(16,62,7) Lh>T(-15,57,11) Re>T(-28,24,-6) Rh>T(-29,42,8)"+knees+free},
  {pose:tight,depth:tightDepth,grips:lock+knees+caught},
  {pose:"~166 165 171 -1 135 192 190 180 140 192 210 192"+u,depth:"45 -90 -8 0 -8 -24 98 98 1.2"+f,grips:lock+" "+caught},
  {pose:"166 174 172 -1 135 192 190 180 146 194 198 194"+u,depth:"42 -90 -10 0 -8 -24 116 118 0.5"+f,grips:lock+" Ln>T(86,46,9) Rn>T(68,-8,6) "+caught},
  {pose:"~166 166 172 -1 135 192 190 180 150 194 194 194"+u,depth:"48 -90 0 0 -8 -24 72 74 0.6"+f,grips:lock+" "+caught},
  {pose:"168 178 170 -1 135 192 190 180 216 194 150 192"+u,depth:"46 -90 34 0 -8 -24 96 92 0.6"+f,grips:lock+" "+caught}],
 glow:["C-C","Lu-H C-C","Lh=Rh Lf-N","C-C Lh=Rh","C-C Lh=Rh"]};
