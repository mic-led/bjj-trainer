// Technical mount. Red's right shoulder is uppermost.
function sit(roll,arm,grip,lean){
 return {pose:`171 153 ${lean} -1 181 151 170 150 194 193 188 193/200 184 180 1 186 157 137 179 253 193 248 193`,
 depth:`21 -65 0 0 20 3 33 -34 .7/0 0 ${roll} 0 21 32 19 -6 .5`,
 approach:"P:Re<T(35,23,-9) P:Rh<T(32,9,-36) Rh~Rf.96 Lh~Ru.75",
 grips:"Ln>T(-6,54,30) Rk>T(-5,8,-37) P:Le<T(-24,52,-24) "+arm+" "+grip};
}
const wrist="Rh~Rf.96",lock=wrist+" Lh=Rf.93 Le>T(47,37,10)";
const low="P:Re<T(35,23,-9) P:Rh<T(32,9,-36)";
module.exports={
 rig:{share:.55,soft:{"Rt/T":3,"Lt/Ru":3,"Rf/Ru":2,"Rf/Rf":1,"Lf/Rf":1},
 spine:[1,3,5,7,9].map(x=>[[-5,x,1],[0,0,0]]),finish},
 pin:1,warm:false,
 steps:[
 sit(54,low,"Rh~Ru.8 Lh~Ru.6",111),
 sit(62,low,wrist+" Lh~Ru.8",116),
 sit(66,low,lock,120),
 sit(69,"P:Re<T(46,36,-5) P:Rh<T(43,6,-12)",lock,112),
 sit(71,"P:Re<T(44,35,8) P:Rh<T(35,23,35)",lock,119)],
 glow:["Rh-Ru","Rh-Rf","Rh-Rf Lh=Rf","Rh-Rf Lh=Rf","Rh-Rf Lh=Rf"]};
function setBody(r,p,hip,angle,facing,yaw,roll,points){
 const rad=Math.PI/180,t=r.V(Math.cos(angle*rad),Math.sin(angle*rad),0),right=r.V(0,0,facing);
 p.q.setFromRotationMatrix(new r.T.Matrix4().makeBasis(right,t,right.clone().cross(t)));
 p.q.premultiply(new r.T.Quaternion().setFromAxisAngle(t,roll*rad));
 p.q.premultiply(new r.T.Quaternion().setFromAxisAngle(r.V(0,1,0),yaw*rad));
 p.h.set(...hip);p.spine.identity();p.feet=undefined;
 p.sh.forEach(v=>v.set(0,0,0));
 points.forEach((v,j)=>(j<4?p.J[j]:p.E[j-4]).set(...v));
}
function finish(r,F,I,H,lengths){
 resample(F,I,[16,30,16,31]);
 F.forEach((pair,i)=>{
  const step=j=>r.T.MathUtils.smoothstep(i,I[j],I[j+1]);
  const grip=step(0),lock=step(1),lift=step(2),turn=step(3);
  const [a,b]=pair;
  const x=172-5*lift,y=51+9*lift;
  const theta=-.82+.44*lift+1.04*turn;
  const h=x+30*Math.cos(theta),z=4+30*Math.sin(theta);
  setBody(r,b,[200,16,0],180,1,0,69+6*grip,[
    [x,y,4],[154,7,-32],[230,35,-25],[233,9,-29],
    [h,y-5,z],[129,13,-16],[261,22,3],[269,6,-6]]);
  setBody(r,a,[173,48,33+14*turn],108,-1,-68,0,[
    [225,72,24],[149,43,11],[210,40,-9],[150,12,29],
    [x+(h-x)*grip,y+6,z*grip],[154+lock*(h-160),51+lock*(y-53),10+lock*(z-3)],
    [204,6,-36],[193,6,42]]);
  const elbow=b.J[0].clone(),hand=b.E[0].clone();
  if(i)pair.forEach((p,k)=>{
   const prev=F[i-1][k];
   p.J.forEach((v,j)=>{v.lerp(prev.J[j],.85);p.E[j].lerp(prev.E[j],.85)});
  });
  r.reset();r.remember(i?F[i-1]:pair);
  for(let n=0;n<254;n++){
   if(n<110)a.E[2].lerp(r.V(211,6,-29),.32);
   if(n<65){
    b.J[0].lerp(elbow,.5);b.E[0].lerp(hand,.5);
    a.E[0].lerp(b.J[0].clone().lerp(b.E[0],.05+.91*grip),.38);
    a.E[1].lerp(b.J[0].clone().lerp(a.J[0].clone().lerp(a.E[0],.91).add(r.V(-6,0,2)),lock),.4);
   }
   if(n<150){
    r.pull(pair,{a:"Rh",b:"Rf"},grip);
    r.pull(pair,{a:"Lh",b:"Rf",own:true},lock);
   }
   if(n<116)for(const p of pair)for(let j=0;j<4;j++)r.ease(p,j,.30*(1-.9*turn));
   pair.forEach(p=>lengths(r,p));r.hits(pair);r.floor(pair);
  }
 });
}
// Sample the contact path densely enough for the fast rotations.
function resample(F,I,counts){
 const stops=I.map(i=>F[i]);
 F.length=0;
 stops.forEach((pair,k)=>{
  I[k]=F.length;
  for(let n=0;n<(counts[k]||1);n++)F.push(Object.assign(pair.map(p=>({...p,h:p.h.clone(),q:p.q.clone(),spine:p.spine.clone(),
    sh:p.sh.map(v=>v.clone()),E:p.E.map(v=>v.clone()),J:p.J.map(v=>v.clone())})),{constraints:pair.constraints}));
 });
}
