// Enter under the chin, exit through red's right armpit.
function wrap(angle,grips){
 return {pose:`248 127 ${angle} -1 185 146 183 169 305 194 310 194/132 149 0 1 229 189 185 194 90 194 96 194`,
 depth:"0 0 0 0 23 18 32 -28 .6/0 0 0 0 22 -29 18 -18 .65",
 approach:"Rh>T(18,44,-18) Lh~Ru.65 P:Re<T(20,73,-10)",grips};
}
const lock="Rh=Lu.68",back=lock+" Lh>T(6,32,17)";
module.exports={
 pin:1,warm:false,rig:{finish,share:.5,soft:{"Rf/N":2,"Rf/Ru":2,"Lf/Ru":2,"T/H":3,"T/T":2},
 spine:[1,2,3,4,5].map(()=>[[0,0,0],[0,0,0]])},
 steps:[wrap(161,"Rh>T(18,44,-18)"),wrap(164,lock),wrap(166,back),wrap(170,back),wrap(172,back)],
 glow:["Rf-N Rh-Ru","Rf-N Rh=Lu","Rf-N Rh=Lu Lh-C","Rf-N Rh=Lu Lh-C","Rf-N Rh=Lu Lh-C"]};
function setBody(r,p,hip,angle,facing,yaw,roll,points){
 const rad=Math.PI/180,t=r.V(Math.cos(angle*rad),Math.sin(angle*rad),0),right=r.V(0,0,facing);
 p.q.setFromRotationMatrix(new r.T.Matrix4().makeBasis(right,t,right.clone().cross(t)));
 p.q.premultiply(new r.T.Quaternion().setFromAxisAngle(t,roll*rad));
 p.q.premultiply(new r.T.Quaternion().setFromAxisAngle(r.V(0,1,0),yaw*rad));
 p.h.set(...hip);p.spine.identity();p.feet=undefined;
 p.sh.forEach(v=>v.set(0,0,0));
 points.forEach((v,j)=>(j<4?p.J[j]:p.E[j-4]).set(...v));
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
// Rotate the whole contact configuration. Re-seat its lowest point on the mat.
function rollPair(r,pair,angle){
 const q=new r.T.Quaternion().setFromAxisAngle(r.V(1,0,0),angle);
 const center=pair[0].h.clone().lerp(pair[1].h,.5);
 const points=pair.flatMap(p=>[p.h,...p.J,...p.E]);
 for(const p of pair){
  p.feet=[2,3].map(j=>r.toe(p,j).clone().applyQuaternion(q));
  p.q.premultiply(q);
 }
 for(const v of points)v.sub(center).applyQuaternion(q).add(center);
 const floor=Math.min(...pair.flatMap(p=>r.caps(p).flatMap(c=>[c.a.y-c.r1,c.z.y-c.r2])));
 for(const v of points)v.y-=floor;
}
function finish(r,F,I,H,lengths){
 resample(F,I,[12,16,42,38]);
 F.forEach((pair,i)=>{
  const step=j=>r.T.MathUtils.smoothstep(i,I[j],I[j+1]);
  const grip=step(0),close=step(1),roll=step(2),walk=step(3);
  const [a,b]=pair;
  setBody(r,b,[132,51,0],0,1,0,0,[
    [202,34,6],[181,25,-36],[145,9,20],[145,9,-20],
    [225,28,-7],[202,6,-22],[102,6,22],[102,6,-22]]);
  setBody(r,a,[231-12*walk,69,16*walk],177,-1,21*walk,0,[
    [192,32,-12],[177,43,27],[267-57*walk,44,-34+28*roll+16*walk],[266-74*walk,44,34-11*roll+15*walk],
    [181,31,15+8*grip],[157+8*close,39+28*close,41-34*close],
    [295-121*walk,12,-37+26*roll+21*walk],[296-134*walk,12,33-10*roll+14*walk]]);
  r.reset();
  for(let n=0;n<154;n++){
   if(n<80){
    b.J[0].lerp(r.loc(b,3,69,-14),.42);
    b.E[0].lerp(r.loc(b,-8,94,-22),.4);
    a.J[1].lerp(r.loc(b,24,46,-13),.45);
    a.J[0].lerp(r.loc(b,-10,58,-20),.42);
    a.E[0].lerp(r.loc(b,17,46,-18).lerp(r.anchor(a,1).lerp(a.J[1],.89),grip),.55);
    a.E[1].lerp(r.loc(b,6,33,17),.41*close);
   }
   if(n<120){
    r.pull(pair,{a:"Rh",b:"Ru"},1-grip);
    r.pull(pair,{a:"Rf",b:"N"},.87);
    r.pull(pair,{a:"Rh",b:"Lu",own:true},grip);
    r.pull(pair,{a:"Lh",b:"C"},close);
   }
   if(n<111)for(const p of pair)for(let j=0;j<4;j++)r.ease(p,j,0.18);
   pair.forEach(p=>lengths(r,p));r.hits(pair);r.floor(pair);
  }
  rollPair(r,pair,roll*1.68);
  settle(r,pair,lengths);
 });
}
// Let the lower leg extend toward the mat as the pair turns.
function settle(r,pair,lengths){
 r.reset();r.remember(pair);
 for(let n=0;n<75;n++){
  if(n<35)for(const p of pair){
   const gap=Math.min(...r.caps(p).flatMap(c=>[c.a.y-c.r1,c.z.y-c.r2]));
   if(gap>.4){
    for(const j of [2,3]){
     const weight=1/(1+Math.exp((p.E[j].y-p.E[5-j].y)*.14));
     const dy=Math.min(gap*.46,2)*weight;
     p.E[j].y-=dy;p.J[j].y-=dy*.46;
    }
   }
   for(let j=2;j<4;j++)r.ease(p,j,.12);
  }
  pair.forEach(p=>lengths(r,p));r.hits(pair);r.floor(pair);
 }
}
