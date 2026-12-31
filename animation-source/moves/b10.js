// Triangle. Your hand takes your own shin in step 3 and keeps pulling it down
// until the ankle is trapped behind the other knee in step 4. Only then does it go to the head.
const up="250 165 122 -1 182 160 188 166 274 194 282 194",upD="0 0 0 0 14 -14 26 -26 .5";
const mid="252 167 150 -1 190 176 190 160 274 194 282 194",midD="0 0 0 0 34 -4 22 -22 .5";
const low="254 168 180 -1 182 192 192 178 274 194 282 194",lowD="0 0 0 0 40 -6 24 -24 .6";
const caught="P:Re<T(12,76,-8) P:Rh>T(16,16,-14) P:Le<T(-28,22,-12) P:Lh<T(-8,14,-16)";
const tight=caught.replace('T(12,76,-8)','T(4,77,-12)');
module.exports={
 rig:{
   share:.72,
   finish:holdShin,
   // Thighs press into the neck and shoulders. Without this the ankle can't reach the knee pit.
   soft:{'Rt/H':5,'Rt/Lu':5,'Rt/N':2,'Rs/N':1.5,'Rs/H':3,'Lt/Ru':5,'Lt/Rf':3,'Lt/H':3,'T/Rf':3,'T/Ru':3,'T/H':3,'Rt/Rf':4,'Rt/Ru':4,'Rt/T':3,'Lt/T':3,'T/T':2,'Ls/Ru':2,'Ls/T':2},
   checkFrame:onTheShin,
   spine:[
     [[-4,0,0],[-3,0,0]],
     [[-10,0,0],[-4,0,0]],
     [[-24,0,0],[-4,0,0]],
     [[-26,0,0],[-4,0,0]],
     [[-22,0,0],[-4,0,0]]
   ]
 },
 warm:false,
 pin:[0,1],
 steps:[
  // both wrists, guard closed
  {pose:"223 185 182 1 200 158 206 164 258 135 264 146/"+up,depth:"0 0 0 0 12 -12 -5 4 2.2/"+upD,
   grips:"Rh~Lf.85 Lh~Rf.85 Rk>T(6,22,21) Lk>T(-6,9,21)"},
  // that leg swings out and up over the shoulder
  {pose:"~214 185 183 1 200 160 202 160 244 110 262 176/"+up,depth:"2 10 0 0 26 -8 30 -26 1.2/"+upD,
   grips:"Rh~Lf.85 Lh~Rf.85 Rn>T(-46,34,-14) Lk>T(18,4,-12) P:Le<T(-27,20,-11)"},
  {pose:"206 185 183 1 200 160 206 164 240 116 262 176/"+mid,depth:"2 14 0 0 24 -8 12 -26 1.1/"+midD,
   grips:"Lh~Rf.85 Rn>T(-32,56,0) Rk>T(-22,66,30) Lk>T(19,4,-12) P:Rh>T(10,18,-14) P:Le<T(-28,21,-12) P:Lh<T(-8,16,-16)"},
  // shin across the neck, own hand on the shin
  {pose:"194 186 184 1 220 150 230 150 250 150 262 176/"+low,depth:"0 12 0 0 14 -10 -20 -26 .8/"+lowD,
   grips:"Rn>T(-28,55,8) Rk>T(14,60,11) Lh=Rs.7 Rh>T(-9,77,9) Lk>T(20,4,-10) "+caught},
  // the locking leg swings up while the hand draws the shin back, then the shin slides through under the knee
  {pose:"~192 186 185 1 220 150 230 150 250 150 262 130/"+low,depth:"2 18 -10 0 14 -10 -20 -34 .8/"+lowD,
   grips:"Rn>T(-31,57,7) Rk>T(9,60,15) Lh=Rs.66 Rh>T(-9,77,9) Ln>T(36,62,10) Lk>T(34,40,48) "+tight},
  {pose:"~192 184 186 1 220 150 230 150 250 150 250 120/"+low,depth:"3 30 -16 0 14 -10 -20 -26 .8/"+lowD,
   grips:"Rn>T(-31,57,7) Rk>T(9,60,14) Lh=Rs.64 Rh>T(-9,77,9) Ln>T(19,72,19) Lk>T(20,46,52) "+tight},
  {pose:"~192 183 187 1 220 150 230 150 250 150 250 120/"+low,depth:"4 36 -18 0 14 -10 -20 -26 .8/"+lowD,
   grips:"Rn>T(-19,58,11) Rk>T(24,60,8) Lh=Rs.62 Rh>T(-9,77,9) Ln>T(17,72,19) Lk>T(20,42,48) "+tight},
  // the knee clamps down over the ankle while the hand still holds
  {pose:"192 182 188 1 220 150 230 150 250 150 240 146/"+low,depth:"4 40 -20 0 14 -10 -20 -26 .8/"+lowD,
   grips:"Rn>T(-18,56,14) Rk>T(25,61,12) Ln>T(20,70,22) Lk>T(28,29,20) Lh=Rs.62 Rh>T(-9,77,9) "+tight},
  // locked: both hands pull the head, knees squeeze, hips lift
  {pose:"192 180 190 1 220 150 230 150 250 150 240 146/"+low,depth:"5 42 -18 0 14 -10 -20 -26 .7/"+lowD,
   grips:"Rn>T(-17,56,14) Rk>T(26,61,11) Ln>T(21,69,22) Lk>T(29,27,15) Lh~H.99 Rh>T(-9,77,9) "+tight}],
 glow:["Rh-Lf Lh-Rf","Rt-Lu Lh-Rf","Lh=Rs Rs-N","Lh=Rs Ls=Rk","Ls=Rk Rt-N"]};

// Keep the hand wrapped on the shin through every frame between taking it and trapping the ankle.
function holdShin(r,frames,stops,holds,lengths){
  const [,,take,lock]=stops;
  for(let k=take;k<=lock;k++){
    const pair=frames[k];
    r.reset();r.remember(pair);
    for(let n=0;n<90;n++){
      if(n<84)r.pull(pair,{a:'Lh',b:'Rs',own:true},.9);
      if(n<60)r.ease(pair[0],1,.8);
      lengths(r,pair[0]);
      r.hits(pair);
      r.floor(pair);
    }
  }
}

// Played back at tenths of a frame: the hand never leaves the shin until the ankle is locked in.
// Locked means the shin passes through the bend of the other knee, close to it, with the ankle out the far side.
function onTheShin(r,a,b,frame,stops){
  const [,,take,lock]=stops;
  if(frame<take)return true;
  if(frame<=lock){
    const hold=r.best(r.pick(a,'Lh'),r.pick(a,'Rs')).g;
    if(hold>1.5)return false;
    if(frame<lock)return true;
  }
  const at=v=>v.clone().sub(a.J[3]),thigh=at(r.anchor(a,3)),calf=at(a.E[3]),side=thigh.clone().cross(calf).normalize();
  const knee=at(a.J[2]),ankle=at(a.E[2]),d=knee.dot(side),u=d/(d-ankle.dot(side)),through=knee.lerp(ankle,u);
  const bend=thigh.angleTo(calf);
  return u>.5&&u<.97&&through.length()<20&&through.angleTo(thigh)<bend&&through.angleTo(calf)<bend;
}
