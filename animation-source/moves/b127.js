// Keep the first grip deep while the second wrist crosses above it.
function ride(x,y,angle,reach,draw,turn){
 const hands="Rh>T(10,55,1) Re>T(-22,"+draw+",-24) "+
   (reach?"Lh>T(-11,46,-9) Le>T(23,"+draw+",-30)":"Lh>T(24,41,-16)");
 return {pose:`${x} ${y} ${angle} -1 145 187 141 188 146 194 212 170/200 187 180 1 165 158 165 158 252 194 252 194`,
 depth:`26 -52 ${turn} 0 10 ${reach?-10:24} 66 22 .35/0 0 0 0 14 -14 15 -15 .5`,
 grips:hands+" Rn>T(-8,12,-24) P:Rh~Rt.96 P:Lh~Rs.08"};
}
const both="Rh-N Lh-N";
module.exports={
 rig:{share:.62,soft:{"Rf/N":1,"Lf/N":1,"Rf/H":2,"Lf/H":2,"T/T":2},
 palm:{Rh:[0,0,0,.1,.45],Lh:[1,1,1,.9,.6]},
 spine:[0,0,-6,-7,-8].map(x=>[[x,3,0],[0,0,0]]),finish},
 pin:1,warm:false,
 steps:[ride(188,145,128,false,45,-6),ride(187,144,133,true,44,0),
 ride(186,148,137,true,42,0),ride(181,149,151,true,34,5),ride(180,150,152,true,33,5)],
 glow:["Rh-N Rs-W",...[1,2,3,4].map(()=>both+" Rs-W")]};
function finish(r,F,I,H,lengths){
 // Start from the double-grip configuration. Open the free arm
 // and extend the torso backwards along a continuous path.
 const start=F[I[2]].map(p=>({sh:p.sh.map(v=>v.clone()),h:p.h.clone(),q:p.q.clone(),J:p.J.map(v=>v.clone()),E:p.E.map(v=>v.clone())}));
 F.forEach((pair,i)=>{
  const [top,base]=pair,open=1-r.T.MathUtils.smoothstep(i,0,I[1]),drop=r.T.MathUtils.smoothstep(i,I[2],I[3]);
  pair.forEach((p,k)=>{
   const f=start[k];p.sh=f.sh.map(v=>v.clone());p.h.copy(f.h);p.q.copy(f.q);
   p.J.forEach((v,j)=>{v.copy(f.J[j]);p.E[j].copy(f.E[j])});
  });
  top.q.premultiply(new r.T.Quaternion().setFromAxisAngle(r.V(0,0,1),.09*drop-.04*open));
  const heavy=r.T.MathUtils.smoothstep(i,I[1],I[2]);
  r.reset();r.remember(pair);
  for(let n=0;n<190;n++){
   if(n<45){
    const [a,b]=pair;
    a.E[0].lerp(r.loc(b,10,55,0),.09);
    a.E[1].lerp(r.loc(b,-10+39*open,49-9*open,-7-18*open),.17);
    a.J[2].lerp(r.loc(b,-7,12,-26+4*heavy),.32);
    r.attach(pair,H[2].slice(-2).map(g=>[g,.55]));
   }
   if(n<55){
    r.pull(pair,{a:"Rs",b:"W"},.8);
    r.pull(pair,{a:"Rt",b:"Rh"},.85);
    r.pull(pair,{a:"Rs",b:"Lh"},.85);
   }
   if(n<60){
    r.pull(pair,{a:"Rh",b:"N"},.9);
    r.pull(pair,{a:"Lh",b:"N"},.9*r.T.MathUtils.smoothstep(i,0,I[1]));
   }
   pair.forEach(p=>lengths(r,p));r.hits(pair);r.floor(pair);
  }
 });
}
