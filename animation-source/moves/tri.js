// Triangle, key poses only while the lock is worked out.
const P="262 168 180 -1 190 192 200 178 286 194 294 194",PD="0 0 0 0 40 -6 20 -20 .6";
const them="P:Re<T(12,76,-8) P:Rh>T(16,16,-14)";
module.exports={
 draft:true,
 warm:false,
 pin:[0,1],
 steps:[
  {pose:"202 186 184 1 220 150 230 150 250 150 262 176/"+P,depth:"0 12 0 0 14 -10 -20 -26 .8/"+PD,spine:[[-24,0,0],[-4,0,0]],
   grips:"Rn>T(-29,52,10) Rk>T(14,61,13) Lh=Rs.75 Rh~Rf.5 Lk>T(20,4,-10) "+them},
  {pose:"200 185 184 1 220 150 230 150 250 150 240 146/"+P,depth:"-2 32 0 0 14 -10 -20 -26 .8/"+PD,spine:[[-26,0,0],[-4,0,0]],
   grips:"Rn>T(-28,52,12) Rk>T(15,60,13) Ln>T(29,68,20) Lk>T(-12,52,30) Lh=Rs.6 Rh~Rf.5 "+them},
  {pose:"200 184 184 1 220 150 230 150 250 150 240 146/"+P,depth:"-2 36 0 0 14 -10 -20 -26 .7/"+PD,spine:[[-22,0,0],[-4,0,0]],
   grips:"Rn>T(-27,52,12) Rk>T(15,60,13) Ln>T(28,68,20) Lk>T(-12,50,30) Lh~H.99 Rh>T(-8,76,10) "+them}],
 glow:["Lh=Rs Rs-N","Lh=Rs Ls=Rk","Rt-N Ls=Rk"]};
