// Rear naked choke
module.exports={
 rig:{
   loose:true,
   physics:.65,
   soft:{'Rf/N':2,'Rf/H':2.5},
   finish,
   checkHold:holdsChoke,
   hooks:{top:0,hold:Array(5).fill([1,1]),legs:Array(5).fill([1,1]),feet:Array(5).fill([[282,35],[282,-35]])},
   spine:[
     [[-2,0,0],[-2,0,0]],
     [[-3,2,0],[-3,1,0]],
     [[-3,4,0],[-2,2,0]],
     [[-4,2,0],[-2,2,0]],
     [[-3,0,0],[-2,0,0]]
   ]
 },
 warm:true,
 steps:[
  {pose:"180 182 113 1 212 138 206 152 250 178 246 182/206 186 115 1 214 142 210 150 278 194 268 194",
   depth:"0 0 0 0 2 -4 21 -21 11.4/0 0 0 0 8 -6 24 -24 .9",
   grips:'Rh>T(-5,38,-21) Re>T(14,62,-10) Lh=Rf.98 Le>T(-26,29,5) P:Rh~Rf.45 P:Lh<T(-10,24,-19)',
   base:'Rn>T(36,18,-6) Rk>T(9,23,-40) Ln>T(-36,17,-6) Lk>T(-11,24,-40) P:Rn<T(22,10,-41) P:Ln<T(-22,10,-41)',
   approach:"Rh>T(-6,35,-20) Re>T(13,58,-10) Lh=Rf.99 Le>T(-28,34,4) P:Rh~Rf.35 P:Re<T(25,24,-10) P:Lh~Rf.65 P:Le<T(-36,28,-10) Rn>T(35,18,-9) Rk>T(9,17,-37) Ln>T(-35,18,-9) Lk>T(-9,17,-37) P:Rn<T(23,13,-41) P:Ln<T(-23,13,-41)"},
  {pose:"180 182 113 1 212 138 206 152 250 178 246 182/206 186 115 1 214 142 210 150 278 194 268 194",
   depth:"0 0 0 0 2 -4 21 -21 11.4/0 0 0 0 8 -6 24 -24 .9",
   grips:'Rh>T(-4,43,-19) Re>T(13,62,-7) Lh~Rf.94 Le>T(-28,30,8) P:Rh<T(-13,29,-26) P:Lh<T(-15,25,-14)',
   base:'Rn>T(36,20,-6) Rk>T(9,23,-40) Ln>T(-37,15,-4) Lk>T(-14,27,-40) P:Rn<T(22,10,-41) P:Ln<T(-25,11,-39)',
   approach:"Rh>T(0,42,-20) Re>T(13,58,-10) Lh~Rf.75 Le>T(-28,34,5) P:Rh<T(-2,18,-26) P:Re<T(24,22,-12) P:Lh<T(-20,6,-22) P:Le<T(-34,26,-10) Rn>T(35,18,-9) Rk>T(9,17,-37) Ln>T(-35,18,-9) Lk>T(-9,17,-37) P:Rn<T(23,13,-41) P:Ln<T(-23,13,-41)"},
  {pose:"180 182 113 1 212 138 206 152 250 178 246 182/206 186 115 1 214 142 210 150 278 194 268 194",
   depth:"0 0 0 0 2 -4 21 -21 11.4/0 0 0 0 8 -6 24 -24 .9",
   grips:'Rh>T(-28,60,-6) Re>T(1,57,-12) Lh~Rf.99 Le>T(-28,30,14) P:Rh<T(-13,29,-25) P:Lh<T(-15,25,-14)',
   base:'Rn>T(36,20,-6) Rk>T(9,23,-40) Ln>T(-37,15,-4) Lk>T(-14,27,-40) P:Rn<T(22,10,-41) P:Ln<T(-25,11,-39)',
   approach:"Rh>T(-19,61,5) Re>T(4,57,-17) Lh~Rf.7 Le>T(-28,34,5) P:Rh<T(-2,18,-26) P:Re<T(24,22,-12) P:Lh<T(-20,6,-22) P:Le<T(-34,26,-10) Rn>T(35,18,-9) Rk>T(9,17,-37) Ln>T(-35,18,-9) Lk>T(-9,17,-37) P:Rn<T(23,13,-41) P:Ln<T(-23,13,-41)"},
  {pose:"~180 182 113 1 212 138 206 152 250 178 246 182/206 186 115 1 214 142 210 150 278 194 268 194",
   depth:"0 0 0 0 2 -4 21 -21 11.4/0 0 0 0 8 -6 24 -24 .9",
   grips:"Rh>T(-19,61,5) Re>T(4,57,-17) Lh>T(-34,34,16) Le>T(-32,46,32) P:Rh<T(6,34,-22) P:Re<T(24,22,-12) P:Lh<T(-14,8,-22) P:Le<T(-27,22,-6) Rn>T(35,18,-9) Rk>T(9,17,-37) Ln>T(-35,18,-9) Lk>T(-9,17,-37) P:Rn<T(23,13,-41) P:Ln<T(-23,13,-41)"},
  {pose:"~180 182 113 1 212 138 206 152 250 178 246 182/206 186 115 1 214 142 210 150 278 194 268 194",
   depth:"0 0 0 0 2 -4 21 -21 11.4/0 0 0 0 8 -6 24 -24 .9",
   grips:"Rh>T(-19,61,5) Re>T(4,57,-17) Lh>T(-34,78,2) Le>T(-38,58,18) P:Rh~Ru.9 P:Re<T(24,22,-12) P:Lh<T(-10,34,-22) P:Le<T(-27,22,-6) Rn>T(35,18,-9) Rk>T(9,17,-37) Ln>T(-35,18,-9) Lk>T(-9,17,-37) P:Rn<T(23,13,-41) P:Ln<T(-23,13,-41)"},
  {pose:"180 182 113 1 212 138 206 152 250 178 246 182/206 186 115 1 214 142 210 150 278 194 268 194",
   depth:"0 0 0 0 2 -4 21 -21 11.4/0 0 0 0 8 -6 24 -24 .9",
   grips:'Rh>T(-21,67,2) Re>T(2,57,-12) Lh>T(-11,75,14) Le>T(-38,62,6) P:Rh~Ru.85 P:Lh~Rf.23',
   base:'Rn>T(36,18,-6) Rk>T(9,23,-40) Ln>T(-36,17,-6) Lk>T(-11,24,-40) P:Rn<T(22,10,-41) P:Ln<T(-22,10,-41)',
   approach:"Rh>T(-21,67,2) Re>T(4,57,-17) Lh>T(-11,75,14) Le>T(-38,62,6) P:Rh~Ru.9 P:Re<T(24,24,-12) P:Lh~Rf.2 P:Le<T(-24,24,-10) Rn>T(35,18,-9) Rk>T(9,17,-37) Ln>T(-35,18,-9) Lk>T(-9,17,-37) P:Rn<T(23,13,-41) P:Ln<T(-23,13,-41)"},
  {pose:"176 184 120 1 212 138 206 152 250 178 246 182/204 187 124 1 214 142 210 150 278 194 268 194",
   depth:"0 0 0 0 2 -4 21 -21 11.4/0 0 0 0 8 -6 24 -24 .9",
   grips:'Rh>T(-21,67,2) Re>T(2,57,-12) Lh>T(-11,75,14) Le>T(-38,62,6) P:Rh~Ru.85 P:Lh~Rf.23',
   base:'Rn>T(36,18,-6) Rk>T(9,23,-40) Ln>T(-36,17,-6) Lk>T(-11,24,-40) P:Rn<T(22,10,-41) P:Ln<T(-22,10,-41)',
   approach:"Rh>T(-21,67,2) Re>T(3,57,-16) Lh>T(-11,75,14) Le>T(-38,62,6) P:Rh~Ru.9 P:Re<T(24,24,-12) P:Lh~Rf.2 P:Le<T(-24,24,-10) Rn>T(35,18,-9) Rk>T(9,17,-37) Ln>T(-35,18,-9) Lk>T(-9,17,-37) P:Rn<T(23,13,-41) P:Ln<T(-23,13,-41)"}],
 glow:["Rh=Lh Rk-Rt Lk-Lt","Lh-Rf Rk-Rt Lk-Lt","Rf-N Rk-Rt Lk-Lt","Rh=Lu Lh-H Rk-Rt Lk-Lt","Rf-N Rh=Lu Rk-Rt Lk-Lt"]};

// Keep the seat and hooks stable while the hands move from seatbelt to wrist control.
function finish(r,frames,stops,holds,lengths){
  const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
  const base=frames.at(-1);
  const planted=base[1].E.slice(2).map(p=>p.clone());
  for(const pair of frames){
    pair.forEach((b,j)=>{
      const target=base[j];
      const old=r.loc(b,0,47,0);
      const turn=target.q.clone().multiply(b.q.clone().invert());
      b.h.copy(target.h);
      b.q.copy(target.q);
      const center=r.loc(b,0,47,0);
      for(const row of ['J','E'])for(let i=0;i<4;i++){
        if(i<2)b[row][i].sub(old).applyQuaternion(turn).add(center);
        else b[row][i].copy(target[row][i]);
      }
    });
  }
  for(let k=0;k<frames.length;k++){
    const pair=frames[k],[a,b]=pair;
    r.reset();
    const targets=holds.flatMap((list,j)=>{
      const w=ease(1-Math.abs(k-stops[j])/14);
      return w?list.map(g=>[g,w*.35]):[];
    });
    const reach=ease((k-stops[1])/(stops[2]-stops[1]));
    const close=ease((k-stops[3]+16)/16);
    for(let i=0;i<100;i++){
      if(i<65){
        r.attach(pair,targets);
        const peel=ease((k-6)/16)*ease((stops[2]+14-k)/13);
        if(peel){b.J[1].lerp(r.loc(b,-41,40,-12),peel*.55);b.E[1].lerp(r.loc(b,-15,25,-14),peel*.42);b.E[0].lerp(r.loc(b,-13,25,-26),peel*.65);r.pull(pair,{a:"Lh",b:"Rf"},peel*.45);}
        // Withdraw the peeling arm below the defending elbow before raising it.
        const free=ease(1-Math.abs(k-stops[2]-12)/14);
        if(free){a.E[1].lerp(r.loc(b,-23,36,13),free*.6);b.E[1].lerp(r.loc(b,-16,30,-25),free*.24);}
        if(reach) a.J[0].lerp(r.loc(b,1,57,-12),reach*.55);
        if(close){
          r.pull(pair,{a:'Rh',b:'Lu',own:true},close*.35);
          r.pull(pair,{a:'Lh',b:'H'},close*.4);
        }
        if(k<stops[1]){
          const w=ease(1-k/15);
          if(w) r.pull(pair,{a:'Rh',b:'Lh',own:true},w*.35);
        }
        for(const part of ['R','L'])r.pull(pair,{a:part+'k',b:part+'t'},.25);
      }
      if(i<90)for(const [j,sign] of [[2,1],[3,-1]]) a.E[j].lerp(r.loc(b,sign*9,24,-40),.28);
      if(i<96){
        const wrist=ease(1-Math.abs(k-stops[2])/11);
        if(wrist)r.pull(pair,{a:"Lh",b:"Rf"},wrist*.6);
        for(const side of ["R","L"]) r.pull(pair,{a:side+"k",b:side+"t"},.42);
        if(reach)r.pull(pair,{a:"Rf",b:"N"},reach*.24);
      }
      planted.forEach((p,j)=>b.E[j+2].lerp(p,.98));
      pair.forEach(body=>lengths(r,body));
      r.hits(pair);
      r.floor(pair);
    }
  }
  // Settle the initial overlapping forearms before smoothing the seatbelt.
  r.reset();
  for(let i=0;i<24;i++){
    frames[0].forEach(body=>lengths(r,body));
    r.hits(frames[0]);
    r.floor(frames[0]);
  }
  const points=b=>[b.h,...b.sh,...b.J,...b.E];
  for(let pass=0;pass<29;pass++){
    const snapshot=frames.map(row=>row.map(b=>points(b).map(p=>p.clone())));
    for(let k=1;k<frames.length-1;k++){
      const pair=frames[k];
      pair.forEach((b,j)=>points(b).forEach((p,l)=>{
        p.lerp(snapshot[k-1][j][l].clone().lerp(snapshot[k+1][j][l],.5),.5);
      }));
      for(let n=0;n<4;n++){
        for(const side of ["R","L"]) r.pull(pair,{a:side+"k",b:side+"t"},.36);
        planted.forEach((p,j)=>pair[1].E[j+2].lerp(p,.98));
        pair.forEach(body=>lengths(r,body));
        r.hits(pair);
        r.floor(pair);
      }
    }
  }
}

// Check the actual interpolated pose in the defender’s coordinate system.
function holdsChoke(r,a,b){
  const local=p=>p.clone().sub(b.h).applyQuaternion(b.q.clone().invert());
  const elbow=local(a.J[0]);
  const gap=(x,y,body=b)=>r.best(r.pick(a,x),r.pick(body,y)).g;
  return Math.abs(elbow.x)<5 && elbow.y>54 && elbow.y<63 &&
    gap('Rf','N')<2.5 && gap('Rh','Lu',a)<2.5 &&
    local(a.E[1]).z>0 && gap('Lh','H')<2.5 &&
    local(a.E[2]).x>0 && local(a.E[3]).x<0 &&
    gap('Rk','Rt')<2.5 && gap('Lk','Lt')<2.5;
}
