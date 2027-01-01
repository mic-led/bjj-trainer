// Builds a library-style pose (23 joints, metres, y up) from a few plain numbers, for the parts GrappleMap doesn't have.
// Limb lengths are GrappleMap's own. person({hip, up, right, chestUp, chestRight, hands:[R,L], elbows:[R,L], feet:[R,L], knees:[R,L], toes:[R,L]})
const {V}=require('../build');
const v=a=>V(...a),unit=a=>v(a).normalize();
const square=(up,right)=>{const u=unit(up),r=unit(right);r.addScaledVector(u,-r.dot(u)).normalize();return [u,r]};
// two bones from a to b, bending toward a hint point
const bend=(a,b,L1,L2,hint)=>{const d=b.clone().sub(a),n=Math.min(d.length(),(L1+L2)*.995);d.normalize();const x=(L1*L1-L2*L2+n*n)/(2*n),h=Math.sqrt(Math.max(0,L1*L1-x*x)),s=v(hint).sub(a);s.addScaledVector(d,-s.dot(d)).normalize();
  return [a.clone().addScaledVector(d,x).addScaledVector(s,h),a.clone().addScaledVector(d,n)]};
exports.person=p=>{const J=Array(23),[u,r]=square(p.up,p.right),[cu,cr]=square(p.chestUp||p.up,p.chestRight||p.right),H=v(p.hip);
  const put=(i,q)=>J[i]=q,hip=s=>H.clone().addScaledVector(r,s*.115),core=H.clone().addScaledVector(u,.244),sh=core.clone().addScaledVector(cu,.329),shoulder=s=>sh.clone().addScaledVector(cr,s*.17);
  put(20,core);put(21,sh.clone().addScaledVector(cu,.04));put(22,J[21].clone().addScaledVector(p.look?unit(p.look):cu,.165));
  // index 0 is the right side, 1 the left. GrappleMap lists left before right.
  for(const s of [0,1]){const k=s?0:1,sg=s?-1:1,a=shoulder(sg),h=hip(sg);put(10+k,a);put(8+k,h);
    const [el,wr]=bend(a,v(p.hands[s]),.29,.26,p.elbows[s]);put(12+k,el);put(14+k,wr);const f=wr.clone().sub(el).normalize();put(16+k,wr.clone().addScaledVector(f,.08));put(18+k,wr.clone().addScaledVector(f,.15));
    const [kn,an]=bend(h,v(p.feet[s]),.43,.43,p.knees[s]);put(6+k,kn);put(4+k,an);const sn=an.clone().sub(kn).normalize(),t=unit(p.toes[s]);put(2+k,an.clone().addScaledVector(sn,.05).addScaledVector(t,-.06));put(0+k,an.clone().addScaledVector(sn,.05).addScaledVector(t,.16))}
  return J};
// Changes a library pose without touching its feet: slide the hips, lean the chest (degrees, + is forward), and put the hands somewhere new.
exports.adjust=(P,{hip=[0,0,0],lean=0,hands=[],elbows=[]}={})=>{const J=P.map(x=>x.clone()),d=v(hip),len=(i,j)=>P[i].distanceTo(P[j]);
  for(let i=8;i<23;i++)J[i].add(d);
  const mid=J[8].clone().lerp(J[9],.5),side=J[8].clone().sub(J[9]).normalize();for(let i=10;i<23;i++)J[i].sub(mid).applyAxisAngle(side,lean*Math.PI/180).add(mid);
  for(const s of [0,1]){const k=s?0:1;[J[6+k]]=bend(J[8+k],J[4+k],len(8+k,6+k),len(6+k,4+k),P[6+k].clone().add(d).addScaledVector(P[6+k].clone().sub(P[8+k]),1).toArray());
    if(!hands[s])continue;const go=to=>bend(J[10+k],to,len(10+k,12+k),len(12+k,14+k),elbows[s]),h=hands[s];let el,wr;
    // {on:point, off:metres} lays the palm on a point: the wrist stops short of it, along the forearm
    if(h.on){[el,wr]=go(h.on);for(let n=0;n<12;n++)[el,wr]=go(h.on.clone().addScaledVector(el.clone().sub(h.on).normalize(),h.off??.07))}else [el,wr]=go(v(h));J[12+k]=el;J[14+k]=wr;const f=wr.clone().sub(el).normalize();J[16+k]=wr.clone().addScaledVector(f,.08);J[18+k]=wr.clone().addScaledVector(f,.15)}
  return J};
