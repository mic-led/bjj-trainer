// Right elbow on the mat, left knee and forearm between the torsos.
function half(x,roll,hand){
 return {pose:`${x} 181 165 1 148 192 187 141 260 194 220 154/245 152 146 -1 168 190 174 193 278 194 280 193`,
 depth:`-3 0 ${roll} 0 36 -12 12 16 .6/14 0 0 0 47 -18 38 -6 .5`,
 grips:"Ln>T(10,26,-21) Rk>T(4,-27,-34) "+hand};
}
const frame="Lh~Ru.12",base="Ls-W Rt-Rt";
module.exports={pin:1,warm:false,rig:{finish,share:.58,
 soft:{"Ls/T":3,"Lt/T":2,"Rs/Rs":2,"Lf/Ru":1,"Lu/T":2},
 spine:[1,2,3,4,5].map(()=>[[0,0,0],[0,0,0]])},
 steps:[half(185,-37,"Lh~Rf.48"),half(185,-42,frame),half(184,-59,frame),
 half(166,-58,frame),half(179,-63,"Lh>T(12,28,16)")],
 glow:[base,base+" Lh-Ru",base+" Lh-Ru",base+" Lh-Ru","Rt-Rt Lh-C Lf-Ru"]};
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
function finish(r,F,I,H,lengths){
 resample(F,I,[14,12,16,25]);
 let last;
 // Settle the leg weave before the first frame.
 for(let k=-10;k<F.length;k++){
  const i=Math.max(0,k),pair=F[i];
  const step=j=>r.T.MathUtils.smoothstep(i,I[j],I[j+1]);
  const frame=.48+.52*step(0),side=step(1),escape=step(2),under=step(3);
  const [a,b]=pair;
  const x=184-18*escape+16*under;
  setBody(r,a,[x,17,-5-9*escape+10*under],168-10*side-8*under,1,0,-36-23*side,[
    [144,6,28],[158,45,-21],[215,9,24],[207-13*escape,48,-13],
    [152,8,58],[181,41+19*frame,-18],[258,8,13],[228,44,20]]);
  setBody(r,b,[245,49,14],149-7*escape+13*under,-1,0,0,[
    [199,34,-30-14*under],[195,34,56],[233,9,-6],[220,9,42],
    [175,7,-30-8*under],[172,7,43],[276,6,-11],[264,6,41]]);
  if(last)pair.forEach((p,k)=>{
   const prev=last[k];
   p.J.forEach((v,j)=>{v.lerp(prev.J[j],.69);p.E[j].lerp(prev.E[j],.69)});
  });
  r.reset();r.remember(last||pair);
  for(let n=0;n<198;n++){
   if(n<75){
    a.J[2].lerp(r.V(215-9*escape,10,21),.32);
    a.E[2].lerp(r.V(255-8*escape,8,10),.27);
    a.J[1].lerp(r.loc(b,26,26,-10),.5*under);
    a.J[0].lerp(r.V(141,6,21),.35*side);
    a.J[3].lerp(r.loc(b,10,29,-22),.25*(1-under));
    a.E[3].lerp(r.loc(b,-17,5,-21),.32*(1-under));
    const post=r.anchor(b,0).lerp(b.J[0],.16);
    const hand=b.J[0].clone().lerp(b.E[0],.48).lerp(post,frame);
    hand.lerp(r.loc(b,9,32,15),under).add(r.V(12,-8,-13).multiplyScalar(Math.sin(Math.PI*under)));
    a.E[1].lerp(hand,.53);
   }
   if(n<145){
    r.pull(pair,{a:"Ls",b:"W"},1-under);
    r.pull(pair,{a:"Rt",b:"Rt"},.8);
    r.pull(pair,{a:"Lh",b:"Ru"},step(0)*(1-under));
    r.pull(pair,{a:"Lh",b:"C"},under);
    r.pull(pair,{a:"Lf",b:"Ru"},under);
   }
   if(n<152)for(const p of pair)for(let j=0;j<4;j++)r.ease(p,j,0.18);
   pair.forEach(p=>lengths(r,p));r.hits(pair);r.floor(pair);
  }
  last=k<0?snapshot(pair):pair;
 }
}
function snapshot(pair){
 return pair.map(p=>({spine:p.spine.clone(),h:p.h.clone(),q:p.q.clone(),sh:p.sh.map(v=>v.clone()),E:p.E.map(v=>v.clone()),J:p.J.map(v=>v.clone())}));
}
