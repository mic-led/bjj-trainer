// Elbow escape from mount. The motion is GrappleMap's transitions 863, 994, 1277 and 990: flatten a leg, turn onto
// that hip, knee out, half guard, shrimp back the other way, closed guard. Legs, hips and the partner are untouched.
//   ours, library frames 0 to 5: the arm on the side you escape to. The library leaves that elbow 15 to 30 cm from
//   their knee. Here it is wedged between their thigh and your ribs, forearm along the thigh, hand at their hip, and it
//   pushes the knee toward their feet as yours comes out. Your shoulders curl down toward that knee so it can reach.
const {V}=require('../../build');
const SH=11,EL=13,WR=15,CORE=20,UP=.29,LOW=.26;
module.exports=({chain,M})=>{const {f}=chain([863,994,1277,990]);
  // how firmly the arm follows our plan in each library frame, and where along their thigh the elbow and hand sit (0 hip, 1 knee)
  const plan=[[1,.72,.02],[1,.74,.05],[1,.76,.12],[1,.78,.3],[1,.82,.55],[.6,.84,.7]];
  plan.forEach(([w,at,hand],k)=>{const [me,them]=f[k],hip=them[8],knee=them[6],along=knee.clone().sub(hip),head=me[22].clone().sub(me[CORE]).setY(0).normalize();
    // the near face of their thigh: toward your head, square to the thigh
    const u=along.clone().normalize(),face=head.clone().addScaledVector(u,-head.dot(u)).normalize();
    const spot=(t,off)=>hip.clone().addScaledVector(along,t).addScaledVector(face,off),e=spot(at,.125);e.y=Math.max(e.y-.05,.055);
    // curl the shoulders toward it, at most 11 cm
    for(let n=0;n<60;n++){const d=e.clone().sub(me[SH]),over=d.length()-UP;if(over<=.003)break;const ax=me[SH].clone().sub(me[CORE]).cross(d);if(ax.length()<1e-4)break;ax.normalize();const a=Math.min(.012,over*.5);if(n*.012>.34)break;
      for(const j of [10,11,12,13,14,15,16,17,18,19,21,22])me[j].sub(me[CORE]).applyAxisAngle(ax,a).add(me[CORE])}
    for(const j of [10,11,21,22])me[j].y=Math.max(me[j].y,j===22?.1:.07);
    const s=me[SH],el=s.clone().add(e.clone().sub(s).setLength(UP)),h=spot(hand,.1),wr=el.clone().add(h.sub(el).setLength(LOW)),old=[EL,WR,17,19].map(j=>me[j].clone()),dir=wr.clone().sub(el).normalize();
    [el,wr,wr.clone().addScaledVector(dir,.08),wr.clone().addScaledVector(dir,.15)].forEach((v,i)=>me[[EL,WR,17,19][i]]=old[i].lerp(v,w))});
  return f};
// After the poses are fitted to our bodies, seat that elbow: touching the near face of their thigh just above the knee
// until your own knee is out, then it lets go. Called by import.js.
module.exports.hold=(F,at,r)=>{const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},when=k=>{let i=0;while(i<at.length-2&&k>at[i+1])i++;return i+(k-at[i])/(at[i+1]-at[i])};
  const pts=(u,L)=>{u=Math.max(0,Math.min(L.length-1,u));const i=Math.min(L.length-2,Math.floor(u));return L[i]+(L[i+1]-L[i])*(u-i)};
  F.forEach(([me,them],k)=>{const u=when(k),w=1-ease((u-4.2)/1.7);if(w<=0)return;
    const hip=r.anchor(them,3),knee=them.J[3],along=knee.clone().sub(hip),ax=along.clone().normalize();
    // straight from their thigh toward your shoulder, square to the thigh: the face your elbow meets
    const t=pts(u,[.74,.76,.78,.8,.84,.88]),hand=pts(u,[.04,.06,.12,.2,.34,.5]),thigh=r.caps(them).find(c=>c.n==='Lt'),thick=t=>thigh.r1+(thigh.r2-thigh.r1)*t,from=r.anchor(me,0),spot=(t,off,lift)=>{const c=hip.clone().addScaledVector(along,t),f=from.clone().sub(c);f.addScaledVector(ax,-f.dot(ax)).normalize();const p=c.addScaledVector(f,off);p.y=Math.max(p.y,lift);return p};
    const e=spot(t,thick(t)+5,5.2),L=r.LEN[0],need=e.clone().sub(from),over=need.length()-L;
    if(over>0)me.sh[0].add(need.clone().setLength(over*w).applyQuaternion(me.q.clone().invert()).applyQuaternion(me.spine.clone().invert())).clampLength(0,13);
    const s=r.anchor(me,0),J=s.clone().add(e.clone().sub(s).setLength(L)),h=spot(hand,thick(hand)*.6,5),E=J.clone().add(h.sub(J).setLength(r.LEN[0]));
    const j=me.J[0].clone().lerp(J,w),el=s.clone().add(j.sub(s).setLength(L)),wr=me.E[0].clone().lerp(E,w);me.J[0].copy(el);me.E[0].copy(el).add(wr.sub(el).setLength(r.LEN[0]));
    // the forearm and hand rest on the outside of their hip, not in it: swing them out from the elbow until they just touch
    const side=r.anchor(them,3).sub(r.anchor(them,2)).normalize(),out=side.multiplyScalar(1.2).add(from.clone().sub(hip).addScaledVector(ax,-from.clone().sub(hip).dot(ax)).normalize()).normalize(),body=r.caps(them).filter(c=>c.n==='T'||c.n==='Lt'),arm=r.caps(me).find(c=>c.n==='Rf');
    for(let n=0;n<90;n++){const part={...arm,a:me.J[0].clone().lerp(me.E[0],.4),z:me.E[0].clone().add(me.E[0].clone().sub(me.J[0]).setLength(6)),r1:3.6,r2:2.6};
      if(Math.max(...body.map(d=>{const q=r.near(part,d);return q.R-q.v.length()}))<.3)break;me.E[0].addScaledVector(out,.45);me.E[0].sub(me.J[0]).setLength(r.LEN[0]).add(me.J[0])}})};
