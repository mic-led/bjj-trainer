// Back hooks, shared by every move that has them (b1, b21, b22), so they always sit the same way.
// Your shins come over the top of their thighs close to the hip, the ankles drop down inside,
// and the foot runs down the inner thigh with the instep against it and the toes turned out.
//
// rig.hooks={top:0,          who has the back: 0 you, 1 partner
//   hold:[[1,1],[1,0],...],  per step: how much each hook is in, their right side first
//   legs:[[1,1],...],        per step: how much their own legs follow feet below
//   feet:[[[x,z],[x,z]],..]} per step: where their right and left heels sit on the mat
const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
// The ankle and foot follow their thigh: along it from hip to knee, out to the side, and up off its top.
const ANKLE=[29,-15.5,4.5],TOE=[.62,.35,-.66],CURL=14*Math.PI/180;
// The knee follows their torso: x to their side, y to their head, z behind them.
const KNEE=[37,20,-8],APART=5.2;
function thigh(r,b,i){
  const s=i===2?1:-1,at=[2,3].map(j=>{const hip=r.anchor(b,j),d=b.J[j].clone().sub(hip).normalize();return {hip,d,p:hip.clone().addScaledVector(d,ANKLE[0])}});
  // "Inside" is measured between the two thighs, so it holds when they lean or lie down.
  const {hip,d}=at[i-2],across=at[0].p.clone().sub(at[1].p).normalize(),mid=at[0].p.clone().lerp(at[1].p,.5);
  const x=across.clone().multiplyScalar(s);x.addScaledVector(d,-x.dot(d)).normalize();
  const n=x.clone().cross(d).multiplyScalar(s),put=([a,l,u])=>d.clone().multiplyScalar(a).addScaledVector(x,l).addScaledVector(n,u);
  // The ankles never cross: each one stays on its own side of the middle.
  const ankle=()=>{const e=put(ANKLE).add(hip),off=e.clone().sub(mid).dot(across)*s;return off<APART?e.addScaledVector(across,(APART-off)*s):e};
  return {put,ankle,mid,across,half:at[0].p.distanceTo(at[1].p)/2};
}
// Which way a foot points when it just follows its own knee, kept clear of the mat.
function front(r,b,i){
  const shin=b.E[i].clone().sub(b.J[i]).normalize(),t=b.J[i].clone().sub(r.anchor(b,i)).normalize().projectOnPlane(shin);
  return t.length()>.25?t.normalize():null;
}
const clear=(t,y)=>{const low=Math.min(.95,Math.max(-1,(4.4-y)/11));if(t.y<low)t.setY(0).setLength(Math.sqrt(1-low*low)).setY(low);return t};
// How far the foot may turn away from its knee.
const TWIST=.45;
function toes(r,a,b,i){
  const shin=a.E[i].clone().sub(a.J[i]).normalize(),f=front(r,a,i);
  let d=thigh(r,b,i).put(TOE).projectOnPlane(shin).normalize();
  if(f){const c=d.dot(f);if(c<TWIST){const side=d.addScaledVector(f,-c).normalize();d=f.clone().multiplyScalar(TWIST).addScaledVector(side,Math.sqrt(1-TWIST*TWIST))}}
  return d.multiplyScalar(Math.cos(CURL)).addScaledVector(shin,-Math.sin(CURL)).normalize();
}
// Is the ankle on the inside of its thigh and on its own side of the middle?
function inside(r,a,b,i){const t=thigh(r,b,i),off=a.E[i].clone().sub(t.mid).dot(t.across)*(i===2?1:-1);return off>0&&off<t.half}
function apply(r,F,idx,h,lengths,soft={}){
  // Aim for a little clearance here, so what is left after smoothing still counts as touching.
  const tight={...soft};for(const k of h.top?['Rt/Rk','Lt/Lk']:['Rk/Rt','Lk/Lt'])tight[k]=(soft[k]||0)-.3;r.setSoft(tight);
  const at=(row,k)=>{let s=0;while(s<idx.length-2&&k>idx[s+1])s++;return [row[s],row[s+1],ease((k-idx[s])/(idx[s+1]-idx[s]))]};
  // A hook comes out at the start of a change and goes in at the end of one.
  const num=(rows,k,i)=>{let s=0;while(s<idx.length-2&&k>idx[s+1])s++;const a=rows[s][i],b=rows[s+1][i];if(a===b)return a;
    const n=idx[s+1]-idx[s],m=Math.min(h.over||20,n);return b<a?a+(b-a)*ease((k-idx[s])/m):a+(b-a)*ease((k-idx[s+1]+m)/m)};
  const start=F.map(p=>p.map(b=>({h:b.h.clone(),q:b.q.clone(),sh:b.sh.map(v=>v.clone()),J:b.J.map(v=>v.clone()),E:b.E.map(v=>v.clone())})));
  const own=F.map(p=>p.map(b=>{const f=b.feet;b.feet=undefined;const out=f||[2,3].map(i=>r.toe(b,i).clone());b.feet=f;return out}));
  const aim=(pair,k,w)=>{const a=pair[h.top],b=pair[1-h.top];
    a.feet=[2,3].map(i=>{const v=own[k][h.top][i-2].clone();if(w[i-2]){const t=toes(r,a,b,i);if(v.dot(t)<-.9)v.x+=.2;v.lerp(t,w[i-2]).normalize()}return v});
    b.feet=undefined;const n=[2,3].map(i=>{const f=front(r,b,i);return f?clear(f,b.E[i].y):r.toe(b,i).clone()});b.feet=n.map((v,i)=>own[k][1-h.top][i].clone().lerp(v,w[i+2]).normalize())};
  const solve=(k,passes,pull)=>{
    const pair=F[k],a=pair[h.top],b=pair[1-h.top],w=[num(h.hold,k,0),num(h.hold,k,1),num(h.legs,k,0),num(h.legs,k,1)];
    if(!w.some(x=>x>.001)){aim(pair,k,w);return}
    r.reset();
    for(let n=0;n<passes;n++){
      // The upper bodies are already solved. Only the legs move here, and arms may give way a little.
      pair.forEach((x,j)=>{const o=start[k][j],give=n<passes*.8?(j===h.top?.5:.25):.08;x.h.copy(o.h);x.q.copy(o.q);x.sh.forEach((v,i)=>v.lerp(o.sh[i],.5));for(const i of [0,1]){x.J[i].lerp(o.J[i],give);x.E[i].lerp(o.E[i],give)}});
      if(n<passes*.93)for(const i of [2,3]){const s=i===2?1:-1,soft=n<passes*.75?1:0,m=w[i-2]*pull*soft,l=w[i]*Math.max(pull,.35);
        // A leg that is on its way in or out stays close to the path it already had.
        const A=start[k][h.top],B=start[k][1-h.top],ka=(1-w[i-2])*.4,kb=(1-w[i])*.4;
        if(soft){a.E[i].lerp(A.E[i],ka);a.J[i].lerp(A.J[i],ka);b.E[i].lerp(B.E[i],kb);b.J[i].lerp(B.J[i],kb)}
        if(m){a.E[i].lerp(thigh(r,b,i).ankle(),m);a.J[i].lerp(r.loc(b,KNEE[0]*s,KNEE[1],KNEE[2]),m*.7)}
        if(l){const [p,q,e]=at(h.feet,k),x=p[i-2][0]+(q[i-2][0]-p[i-2][0])*e,z=p[i-2][1]+(q[i-2][1]-p[i-2][1])*e;
          b.E[i].lerp(r.V(x,5.9,z),l);
          const u=r.anchor(b,i),mid=u.clone().add(b.E[i]).multiplyScalar(.5),half=mid.distanceTo(u);mid.y+=Math.sqrt(Math.max(0,r.LEN[i]**2-half**2))*.94;mid.z+=s*(h.open||7);b.J[i].lerp(mid,l*.8)}}
      // The instep stays pressed on the inner thigh.
      if(n>passes*.3&&n<passes*.93)for(const i of [2,3])if(w[i-2]>.5){const p=i===2?'R':'L';r.pull(h.top?[pair[1],pair[0]]:pair,{a:p+'k',b:p+'t'},.5*w[i-2])}
      if(n%6===0)aim(pair,k,w);
      pair.forEach(x=>lengths(r,x));r.hits(pair);r.floor(pair);
    }
    for(let n=0;n<120;n++){pair.forEach((x,j)=>{x.h.copy(start[k][j].h);x.q.copy(start[k][j].q);lengths(r,x)});r.hits(pair);r.floor(pair);if(n>12&&r.pen(pair)[0]>-.2)break}
    pair.forEach((x,j)=>{x.h.copy(start[k][j].h);x.q.copy(start[k][j].q);lengths(r,x)});
    aim(pair,k,w);
  };
  F.forEach((_,k)=>solve(k,150,.4));
  const pts=b=>[...b.J,...b.E],busy=k=>[0,1].some(i=>num(h.hold,k,i)>.001||num(h.legs,k,i)>.001);
  for(let pass=0;pass<8;pass++){
    const old=F.map(p=>p.map(b=>pts(b).map(v=>v.clone())));
    for(let k=1;k<F.length-1;k++){
      if(!busy(k))continue;
      F[k].forEach((b,j)=>pts(b).forEach((p,i)=>p.lerp(old[k-1][j][i].clone().lerp(old[k+1][j][i],.5),.5)));
      solve(k,14,.12);
    }
  }
  r.setSoft(soft);
  F.forEach((p,k)=>p.forEach((b,j)=>b.feet.forEach((t,i)=>clear(t,Math.min(...[k-1,k,k+1].filter(n=>F[n]).map(n=>F[n][j].E[i+2].y))-.6))));
}
module.exports={apply,toes,inside};
