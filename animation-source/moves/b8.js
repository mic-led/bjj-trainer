// Sleeve on the sweep side, opposite hand at the collar.
function guard(x,angle){
 return {pose:`${x} 184 175 1 162 167 176 143 258 193 219 154/249 154 ${angle} -1 159 176 185 189 281 193 279 193`,
 depth:"0 0 0 0 29 -11 34 18 .8/0 0 0 0 36 -34 19 -19 .5",
 grips:"Rh~Lf.94 Lh>T(10,52,-10)"};
}
const hold="Rh-Lf Lh-N";
module.exports={pin:1,warm:false,rig:{finish,share:.6,
 soft:{"Ls/T":3,"Lt/T":2,"Lf/N":1,"T/T":2,"Rt/Lt":2,"Rs/Ls":2},
 spine:[1,2,3,4,5].map(()=>[[0,0,0],[0,0,0]])},
 steps:[guard(183,145),guard(171,149),guard(171,150),guard(177,163),guard(180,172)],
 glow:[hold,hold+" Ls-W",hold+" Ls-W Rs-Lt",hold+" Ls-W Rs-Lt",hold+" C-C"]};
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
 resample(F,I,[17,15,15,55]);
 let last;
 F.forEach((pair,i)=>{
  const step=j=>r.T.MathUtils.smoothstep(i,I[j],I[j+1]);
  const shield=step(0),low=step(1),load=step(2),roll=step(3);
  const land=r.T.MathUtils.smoothstep(roll,.24,1),kick=r.T.MathUtils.smoothstep(roll,0,.64);
  const [a,b]=pair;
  const x=180-14*shield+8*load+23*land;
  setBody(r,a,[x,16+14*land,11*shield*(1-land)],173+15*land,1,0,-24*shield*(1-land),[
   [135,16,35],[143,21,-32],[209-30*land,36-28*low+51*land,43-10*land],[207-34*land,46+12*land,-28-10*land],
   [161,36,34],[174,51,-10],[250-30*kick,32-25*low+53*land,31+19*kick-25*land],[204+17*shield-32*Math.sin(Math.PI*kick),36+7*shield+17*land,1+20*shield-48*kick]]);
  setBody(r,b,[246-17*load,50+11*land,0],152+20*load+8*land,-1,0,0,[
   [198,35,-38],[198,37,36],[223+32*land,9+15*land,-19],[222+35*land,9+16*land,21-19*kick+16*land],
   [175,7,-38],[168,24,32],[266+13*land,7+56*land,-21],[265+14*land,7+56*land,22]]);
  if(i){
   // Follow the preceding configuration in the unrolled reference frame.
   pair.forEach((p,k)=>{
    const prev=last[k];
    p.J.forEach((v,j)=>{v.lerp(prev.J[j],.6);p.E[j].lerp(prev.E[j],.6)});
   });
  }
  r.reset();r.remember(i?last:pair);
  for(let n=0;n<140;n++){
   if(n<60){
    a.E[3].lerp(r.V(217-32*Math.sin(Math.PI*kick),41+19*land,21-57*kick),.22*Math.sin(Math.PI*kick));
    r.pull(pair,{a:"C",b:"C"},land);
    r.attach(pair,H[0].map(g=>[g,.7]));
    a.E[3].lerp(r.loc(b,-20,8,-23),.26*shield*(1-kick));
   }
   if(n<99){
    r.pull(pair,{a:"Rh",b:"Lf"},1);
    r.pull(pair,{a:"Lh",b:"N"},1);
    r.pull(pair,{a:"Ls",b:"W"},shield*(1-kick));
    r.pull(pair,{a:"Rs",b:"Lt"},low*(1-kick));
   }
   if(n<119)for(const p of pair)for(let j=0;j<4;j++)r.ease(p,j,.22);
   pair.forEach(p=>lengths(r,p));r.hits(pair);r.floor(pair);
  }
  last=snapshot(pair);
  rollPair(r,pair,Math.PI*roll);
  settle(r,pair,lengths,shield*(1-kick),low*(1-kick));
 });
}
function snapshot(pair){
 return pair.map(p=>({spine:p.spine.clone(),h:p.h.clone(),q:p.q.clone(),sh:p.sh.map(v=>v.clone()),E:p.E.map(v=>v.clone()),J:p.J.map(v=>v.clone())}));
}

// Let the lower leg extend toward the mat as the pair turns.
function settle(r,pair,lengths,shin,knee){
 r.reset();r.remember(pair);
 for(let n=0;n<104;n++){
  if(n<52){
   r.pull(pair,{a:"Ls",b:"W"},shin);
   r.pull(pair,{a:"Rs",b:"Lt"},knee);
   r.pull(pair,{a:"Rh",b:"Lf"},1);
   r.pull(pair,{a:"Lh",b:"N"},1);
  }
  if(n<46)for(const p of pair){
   const gap=Math.min(...r.caps(p).flatMap(c=>[c.a.y-c.r1,c.z.y-c.r2]));
   if(gap>.4){
    p.h.y-=Math.min(.9,gap*.3);
    for(const j of [2,3]){
     const weight=1/(1+Math.exp((p.E[j].y-p.E[5-j].y)*.14));
     const dy=Math.min(gap*.46,2)*weight*(p===pair[0]?1-shin:1);
     p.E[j].y-=dy;p.J[j].y-=dy*.46;
    }
   }
   for(let j=2;j<4;j++)r.ease(p,j,.4);
  }
  pair.forEach(p=>lengths(r,p));r.hits(pair);r.floor(pair);
 }
}
