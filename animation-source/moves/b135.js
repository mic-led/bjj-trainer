// Body triangle. Keep the seatbelt while the right shin comes across.
const belt="Rh>T(-9,32,-20) Re>T(13,58,-10) Lh=Rf.95 Le>T(-25,34,2) P:Rh~Rf.35 P:Lh~Rf.65 P:Re<T(22,24,-10) P:Le<T(-36,28,-10)";
const lock="Rn>T(17,16,-20) Rk>T(-26,17,-17) Ln>T(-21,17,-25)";
function seat(x,y,z,lean,right,left,legs){
 return {pose:`${x} ${y} 113 1 212 138 206 152 ${right} ${left}/206 186 115 1 214 142 210 150 278 194 276 194`,
   depth:`${z} 0 0 ${-lean} 2 -4 -18 -23 1.25/0 0 0 ${-lean} 8 -6 23 -23 .9`,approach:belt+" "+legs,grips:belt};
}
module.exports={
 rig:{finish,share:.6,soft:{'Rt/T':5,'Lt/T':5,'T/T':2,'Rt/Rt':4,'Lt/Lt':4,'Rs/Rt':3,'Rs/Lt':3,'Rs/T':5,'Ls/Lt':2,'Ls/T':2,'Rk/T':2,'Lk/Lt':1,'Rs/Lf':2,'Rs/Lu':1},
   spine:[-3,-4,-6,-6,-4].map(b=>[[b,3,0],[-3,0,0]])},
 pin:[0,1],warm:false,
 steps:[
  seat(180,182,0,12,"242 166","251 181","Rn>T(33,15,-10) Rk>T(7,9,-36) Ln>T(-33,15,-10) Lk>T(-8,7,-37)"),
  seat(185,181,-11,17,"220 151","254 184","Rn>T(18,16,-20) Rk>T(-25,18,-18) Ln>T(-34,12,-8) Lk>T(-11,6,-40)"),
  seat(185,181,-11,21,"220 151","250 182",lock+" Lk>T(-37,-14,-41)"),
  seat(186,181,-12,22,"220 151","254 193",lock+" Lk>T(-18,-12,-37)"),
  seat(187,179,-13,24,"218 150","255 193",lock+" Lk>T(-18,-12,-37)")],
 glow:["Rh=Lh C-C","Rh=Lh Rs-W","Rh=Lh Rs-W Ls=Rk","Rh=Lh Ls=Rk Lk-Lt","Rh=Lh Ls=Rk Lk-Lt C-C"]};

function finish(r,frames,stops,holds,lengths){
 const first=frames[0].map(b=>({h:b.h.clone(),q:b.q.clone(),J:b.J.map(x=>x.clone()),E:b.E.map(x=>x.clone())}));
 frames.forEach((pair,k)=>{
   const [a,b]=pair,step=i=>r.T.MathUtils.smoothstep(k,stops[i],stops[i+1]);
   const across=step(0),lock=step(1),hide=step(2),push=step(3);
   const shift=r.V(0,1,0);
   pair.forEach((p,i)=>{
     const f=first[i];p.h.copy(f.h);p.q.copy(f.q);
     for(let j=0;j<4;j++){p.J[j].copy(f.J[j]);p.E[j].copy(f.E[j])}
   });
   const point=(x,y,z)=>r.loc(b,x,y,z);
   const targets=[
    [a.J[2],point(21,16,-22)],[a.E[2],point(-23,11,-12)],
    [a.J[3],point(-35+11*lock,21,-10-4*lock)],
    [a.E[3],point(-12+13*hide,6-5*lock-12*hide,-47)],
    [b.J[3],point(-17,1+7*hide,-43)],[b.J[2],point(17,-1,-43)]];
   const goals=targets.map(([p,end],j)=>p.clone().lerp(end,j<2?across:r.T.MathUtils.smoothstep(k,0,stops[1]*.85)));
   const hip=point(4,14,20-2*push).lerp(first[0].h,1-across);
   const q=first[0].q.clone().multiply(new r.T.Quaternion().setFromAxisAngle(shift,.27*across));
   r.reset();
   for(let n=0;n<145;n++){
    if(n<76){
     r.pull(pair,{a:'Rh',b:'Lh',own:true},1);
     a.h.lerp(hip,.45);a.q.slerp(q,.3);b.h.lerp(first[1].h,.4);b.q.slerp(first[1].q,.3);
     targets.forEach(([p],j)=>p.lerp(goals[j],.45));
     if(lock){
       const at=v=>v.clone().sub(a.J[3]);
       const thigh=at(r.anchor(a,3)).normalize(),calf=at(a.E[3]).normalize();
       const side=thigh.clone().cross(calf).normalize();
       const pit=thigh.add(calf).normalize().multiplyScalar(15).add(a.J[3]);
       const ankle=pit.addScaledVector(side,-11);
       const shift=ankle.sub(a.E[2]).multiplyScalar(lock*.85);
       a.E[2].add(shift);a.J[3].addScaledVector(shift,-.95);
     }
     r.attach(pair,holds[0].slice(0,8).map(g=>[g,.55]));
    }
    if(n<135&&hide)r.pull(pair,{a:"Lk",b:"Lt"},.7*hide);
    if(n<130)r.pull(pair,{a:"Rh",b:"Lh",own:true},.65);
    if(n===76){
      const foot=r.toe(a,3);
      const under=r.V(-.52,-.84,.12).applyQuaternion(b.q).normalize();
      a.feet=[r.toe(a,2),foot.lerp(under,hide).normalize()];
      b.feet=[r.toe(b,2),r.toe(b,3)];
    }
    if(n>=80&&n<115){
     const clearance=Math.min(...r.caps(a).flatMap(c=>[c.a.y-c.r1,c.z.y-c.r2]));
     if(clearance>.4)a.h.y-=Math.min(.12,clearance*.1);
    }
    if(n<132)r.ease(a,2,.09);
    for(const p of pair)lengths(r,p);
    r.hits(pair);r.floor(pair);
   }
 });
}
