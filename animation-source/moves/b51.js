// Keep the first grip deep while the second wrist crosses above it.
function mount(x,y,angle,reach,draw,turn){
 const hands="Rh>T(10,55,1) Re>T(-22,"+draw+",-24) "+
   (reach?"Lh>T(-11,46,-9) Le>T(23,"+draw+",-30)":"Lh>T(24,41,-16)");
 return {pose:`${x} ${y} ${angle} -1 145 187 141 188 222 193 222 193/200 187 180 1 165 158 165 158 252 194 252 194`,
 depth:`0 0 ${turn} 0 10 ${reach?-10:24} 25 -25 .9/0 0 0 0 14 -14 15 -15 .5`,
 grips:hands+" P:Re<T(21,18,-5) P:Le<T(-21,18,-5) P:Rh<T(10,34,-21) P:Lh<T(-10,34,-21)"};
}
const both="Rh-N Lh-N";
module.exports={
 rig:{share:.62,soft:{"Rf/N":1,"Lf/N":1,"Rf/H":2,"Lf/H":2,"T/T":2},
 palm:{Rh:[0,0,0,.1,.45],Lh:[1,1,1,.9,.6]},
 spine:[0,0,-6,-7,-8].map(x=>[[x,3,0],[0,0,0]]),finish},
 pin:1,warm:false,
 steps:[mount(180,156,137,false,43,-8),mount(177,155,149,true,43,0),
 mount(177,155,166,true,41,6),mount(176,155,157,true,37,6),mount(176,155,157,true,36,6)],
 glow:["Rh-N",both,both,both,both]};
function finish(r,F,I,H,lengths){
 // Hold the crossed forearms through the final palm rotation.
 for(const pair of F.slice(I[3]+1)){
  pair.forEach((p,k)=>{
   const ref=F[I[3]][k];
   p.h.copy(ref.h);p.q.copy(ref.q);
   p.J.forEach((v,j)=>{v.copy(ref.J[j]);p.E[j].copy(ref.E[j])});
  });
 }
 F.forEach((pair,i)=>{
  r.reset();r.remember(pair);
  for(let n=0;n<170;n++){
   if(n<90){
    const [a,b]=pair;
    a.E[0].lerp(r.loc(b,10,55,0),.09);
    a.E[1].lerp(r.loc(b,-10,49,-7),.09*r.T.MathUtils.smoothstep(i,0,I[1]));
   }
   if(n<132){
    r.pull(pair,{a:"Rh",b:"N"},.9);
    r.pull(pair,{a:"Lh",b:"N"},.9*r.T.MathUtils.smoothstep(i,0,I[1]));
   }
   if(n<138)r.ease(pair[0],0,.24);
   pair.forEach(p=>lengths(r,p));r.hits(pair);r.floor(pair);
  }
  // Swivel about the shoulder-to-wrist line without moving the grip.
  const a=pair[0],root=r.anchor(a,0),axis=a.E[0].clone().sub(root).normalize();
  const initial=a.J[0].clone(),over=r.twist(a,0).over;
  if(over>0){
   let best=initial,score=over;
   for(let j=1;j<=24;j++)for(const sign of [1,-1]){
    a.J[0].copy(initial).sub(root).applyAxisAngle(axis,sign*j*.012).add(root);
    const error=r.twist(a,0).over;
    if(error<score&&r.pen(pair)[0]>-.24){best=a.J[0].clone();score=error}
   }
   a.J[0].copy(best);
   for(let n=0;n<38;n++){
    pair.forEach(p=>lengths(r,p));r.hits(pair);r.floor(pair);
   }
  }
 });
}
