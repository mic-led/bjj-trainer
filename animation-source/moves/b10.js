// Triangle
module.exports={
 rig:{
   loose:true,
   physics:.65,
   finish:lockTriangle,
   checkHold:insideFold,
   arcs:[[0,'Lh',4.2,.35,0,27,0],[0,'Ln',4.2,.5,8,12,8]],
   spine:[
     [[-2,0,0],[-3,0,0]],
     [[-5,-3,0],[-4,2,0]],
     [[-6,-5,0],[-7,4,0]],
     [[-4,-6,0],[-7,3,0]],
     [[-3,-4,0],[-6,2,0]]
   ]
 },
 warm:false,
 pin:0,
 steps:[
  {pose:"223 184 182 1 200 158 206 164 258 135 264 146/250 165 122 -1 182 160 188 166 274 194 282 194",
   depth:"0 0 0 0 12 -12 -5 4 2.2/0 0 0 0 14 -14 26 -26 .5",
   grips:"Rh~Lf.85 Lh~Rf.85 Rk>T(6,22,21) Lk>T(-6,9,21)"},
  {pose:"~206 172 182 1 200 164 200 164 244 104 272 146/252 165 138 -1 206 172 180 158 274 194 282 194",
   depth:"4 14 0 0 14 -6 20 -10 1.2/0 0 0 0 16 -6 20 -20 .5",
   grips:"Rh~Lf.85 Lh~Rf.85 Rn>T(-44,32,-20) Rk>T(-62,48,14) P:Lh>T(4,3,-17) P:Le<T(-27,20,-9)"},
  {pose:"206 172 182 1 200 164 200 164 244 104 272 146/252 165 138 -1 206 172 180 158 274 194 282 194",
   depth:"4 14 0 0 14 -6 20 -10 1.2/0 0 0 0 16 -6 20 -20 .5",
   grips:'Rh~Lf.98 Lh~Rf.7 Rn>T(-32,60,-10) Rk>T(-20,72,28) P:Lh<T(-6,40,-13) P:Le<T(-28,18,-8)',
   approach:"Rh~Lf.85 Lh~Rf.85 Rn>T(-31,60,-12) Rk>T(-20,74,27) P:Lh>T(4,3,-17) P:Le<T(-27,20,-9)"},
  {pose:"~204 168 188 1 216 132 204 138 224 126 270 146/254 165 146 -1 216 170 176 160 278 194 286 194",
   depth:"5 18 0 0 -6 -14 -24 -18 1/0 0 0 0 22 4 20 -20 .5",
   grips:"Rn>T(-28,62,0) Rk>T(2,72,27) P:Lh>T(4,3,-17) P:Le<T(-27,20,-9) P:Rh>T(-2,26,-17)"},
  {pose:"204 174 184 1 216 132 204 138 224 126 270 146/256 168 157 -1 216 170 176 160 278 194 286 194",
   depth:"5 18 0 0 -6 -14 -24 -18 1/0 0 0 0 22 4 20 -20 .5",
   grips:'Lh=Rs.8 Rh~Lf.95 Rn>T(-27,61,2) Rk>T(14,57,17) P:Lh<T(-7,44,-16) P:Le<T(-25,20,-8) P:Rh>T(0,19,-27)',
   approach:"Lh=Rs.8 Rn>T(-26,60,5) Rk>T(14,56,18) P:Lh>T(4,3,-17) P:Le<T(-27,20,-9) P:Rh>T(-2,26,-17)"},
  {pose:"~202 174 184 1 214 130 204 138 224 128 246 132/256 168 157 -1 218 170 178 160 278 194 286 194",
   depth:"8 38 0 0 -4 -8 -28 -24 .9/0 0 0 0 26 14 20 -20 .5",
   grips:"Rn>T(-26,60,5) Rk>T(14,56,18) Ln>T(38,44,-14) Lk>T(60,40,18) P:Lh>T(4,3,-17) P:Le<T(-27,20,-9) P:Rh>T(-2,26,-17)"},
  {pose:"~202 174 184 1 214 130 204 138 224 128 246 132/256 168 157 -1 218 170 178 160 278 194 286 194",
   depth:"8 38 0 0 -4 -8 -28 -24 .9/0 0 0 0 26 14 20 -20 .5",
   grips:"Rn>T(-26,60,5) Rk>T(14,56,18) Ln>T(32,56,0) Lk>T(28,38,40) P:Lh>T(4,3,-17) P:Le<T(-27,20,-9) P:Rh>T(-2,26,-17)"},
  {pose:"202 174 184 1 214 130 204 138 224 128 246 132/256 168 157 -1 218 170 178 160 278 194 286 194",
   depth:"8 38 0 0 -4 -8 -28 -24 .9/0 0 0 0 26 14 20 -20 .5",
   grips:'Rh~Rf.35 Lh~H.99 Rn>T(-24,60,2) Rk=Lt.85 Rk=Ls.24 Ln>T(23,69,24) Lk>T(-15,50,36) P:Lh<T(-3,42,-14) P:Le<T(-28,22,-13) P:Re<T(-6,77,-12)',
   approach:"Rn>T(-26,60,5) Rk>T(14,56,18) Ln>T(24,56,9) Lk>T(8,20,27) P:Lh>T(4,3,-17) P:Le<T(-27,20,-9) P:Rh>T(-2,26,-17)"},
  {pose:"203 174 184 1 212 126 206 132 222 126 242 134/256 168 157 -1 220 168 178 158 280 194 288 194",
   depth:"8 42 0 0 -4 -8 -28 -24 .8/0 0 0 0 26 16 20 -20 .5",
   grips:'Rh~Rf.55 Lh~H.99 Rn>T(-24,60,2) Rk=Lt.85 Rk=Ls.24 Ln>T(23,69,24) Lk>T(-14,48,32) P:Lh<T(-3,42,-14) P:Le<T(-28,22,-13) P:Re<T(-6,77,-12)',
   approach:"Rn>T(-26,60,5) Rk>T(14,56,18) Ln>T(24,56,9) Lk>T(7,20,26) Lh=Rs.35 P:Lh>T(4,3,-17) P:Le<T(-27,20,-9) P:Rh>T(-2,26,-17)"}],
 glow:["Rh-Lf Lh-Rf","Rt-Lu Rh-Lf","Rs-N Lh=Rs","Rs-N Ls=Rk","Ls=Rk Rt-N"]};

// The approach targets thread the leg past the outside arm. The grips above
// describe the actual hold after changing angle, including BOTH sides of the
// knee crease. Work in the partner's frame so the lock follows the neck.
function lockTriangle(r,frames,stops,holds,lengths){
  const {V,loc,anchor,T}=r;
  const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
  const resolve=pair=>{
    for(const body of pair) lengths(r,body);
    r.hits(pair);
    r.floor(pair);
  };
  const [,shoot,shin,angle,finish]=stops;
  for(let i=shin+1;i<frames.length;i++){
    const pair=frames[i],[a,b]=pair;
    const cut=ease((i-shin)/(angle-shin)),squeeze=ease((i-angle)/(finish-angle));
    const guides=[
      [a.J[3],loc(b,20,60,30)], [a.E[2],loc(b,24,55,14)],
      [a.J[2],loc(b,-16,60,10)], [a.E[3],loc(b,13,21,35)]
    ].map(([point,target])=>[point,point.clone().lerp(target,cut)]);
    const hip=a.h.clone().add(V(3*cut,(14+squeeze*3)*cut,-12*cut));
    const side=V(1,0,0).applyQuaternion(a.q);
    const turn=a.q.clone().premultiply(new T.Quaternion().setFromAxisAngle(side,-.38*cut));
    turn.multiply(new T.Quaternion().setFromAxisAngle(V(0,1,0),-.65*cut));
    r.reset();
    // First lift the closing knee over the ankle, then fold the heel in.
    // Leave the last passes free to settle lengths and body contacts.
    for(let pass=0;pass<300;pass++){
      if(pass<55){
        a.h.lerp(hip,.22);
        a.q.slerp(turn,.16);
        for(const [point,target] of guides) point.lerp(target,.44);
        r.pull(pair,{a:'Rs',b:'N'},.16*cut);
      }
      const knee=a.J[3],ankle=a.E[2];
      if(pass>60 && pass<210){
        const pull=(.09+.016*squeeze)*ease((cut-.3)/.7);
        a.E[3].add(anchor(a,3).sub(knee).setLength(pull));
      }
      if(pass>=30 && pass<210){
        // Seat the distal shin along the inside bisector. Allow 13 units
        // for both radii and carry the ankle 6 units past the contact.
        const thigh=anchor(a,3).sub(knee).normalize();
        const calf=a.E[3].clone().sub(knee).normalize();
        const radius=13/Math.max(.54,Math.sin(thigh.angleTo(calf)/2));
        const offset=thigh.clone().add(calf).setLength(radius).add(knee).sub(ankle)
          .add(ankle.clone().sub(a.J[2]).setLength(6));
        const weight=ease((cut-.25)/.75)*.3;
        knee.addScaledVector(offset,-weight*.38);
        ankle.addScaledVector(offset,weight*.62);
      }
      resolve(pair);
    }
  }

  // Settle the upper back by pivoting around the hips. Keep the partner's
  // ankle plants and the attacker's wrist and shin controls during the turn.
  for(let k=1;k<frames.length;k++){
    const pair=frames[k],[a,b]=pair,axis=V(1,0,0).applyQuaternion(a.q);
    const start=a.q.clone();
    a.spine.multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),-.28*ease((k-8)/30)));
    const rotate=theta=>a.q.copy(start).premultiply(new T.Quaternion().setFromAxisAngle(axis,theta));
    let lo=0,hi=1.45;
    for(let it=0;it<16;it++){
      const theta=(lo+hi)/2;
      rotate(theta);
      const gap=Math.min(...r.caps(a).filter(c=>c.k==='t').flatMap(c=>[c.a.y-c.r1,c.z.y-c.r2]));
      if(gap>0)lo=theta;
      else hi=theta;
    }
    rotate(lo);
    const goal=a.q.clone();
    for(let pass=0;pass<85;pass++){
      if(pass<60) a.q.slerp(goal,.3);
      if(pass<70){
        for(let j=1;j<holds.length;j++){
          const w=ease(1-Math.abs(k-stops[j])/10);
          if(w) r.attach(pair,holds[j].map(g=>[g,.12*w]));
        }
        for(const j of [2,3]) b.E[j].lerp(frames[0][1].E[j],.5);
        for(const [at,hand,part,own] of [[shoot,'Rh','Lf',false],[shin,'Lh','Rs',true]]){
          const w=ease(1-Math.abs(k-at)/9);
          if(w) r.pull(pair,{a:hand,b:part,own},.22*w);
        }
      }
      for(let j=0;j<2;j++){
        const elbow=a.J[j],hand=a.E[j],d=elbow.clone().sub(anchor(a,j));
        elbow.addScaledVector(d,(r.LEN[j]/d.length()-1)*.95);
        d.copy(hand).sub(elbow);
        d.setLength(d.length()-r.LEN[j]);
        elbow.addScaledVector(d,.8);
        hand.addScaledVector(d,-.2);
      }
      resolve(pair);
    }
  }

  // Smooth the entry into the fold, projecting back onto the mat and
  // resolving contacts after every sweep so the calf cannot skip the ankle.
  const points=b=>[b.h,...b.sh,...b.J,...b.E];
  for(let it=0;it<27;it++){
    const old=frames.map(row=>row.map(b=>points(b).map(p=>p.clone())));
    for(let k=shin+1;k<frames.length-1;k++){
      const pair=frames[k];
      pair.forEach((b,j)=>points(b).forEach((p,l)=>{
        p.lerp(old[k-1][j][l].clone().lerp(old[k+1][j][l],.5),.58);
      }));
      for(let n=0;n<4;n++){
        for(const j of [2,3]) pair[1].E[j].lerp(frames[0][1].E[j],.7);
        resolve(pair);
      }
    }
  }
}

// A crossed foot can touch the calf from the outside. Require the ankle
// inside the bend, near both surfaces, with the shin still behind the neck.
function insideFold(r,a,b){
  const knee=a.J[3],ankle=a.E[2].clone().sub(knee);
  const thigh=r.anchor(a,3).sub(knee),calf=a.E[3].clone().sub(knee);
  const bend=thigh.angleTo(calf);
  const shin=r.best(r.pick(a,'Rs'),r.pick(b,'N'));
  const behind=shin.m.p.clone().sub(shin.m.q)
    .applyQuaternion(b.q.clone().multiply(b.spine).invert());
  return ankle.length()<17 && ankle.angleTo(thigh)<bend && ankle.angleTo(calf)<bend &&
    r.best(r.pick(a,'Rs'),r.pick(a,'Lt')).g<1.5 &&
    r.best(r.pick(a,'Rs'),r.pick(a,'Ls')).g<1.5 &&
    shin.g<.5 && behind.z>8;
}
