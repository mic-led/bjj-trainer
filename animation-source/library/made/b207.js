// Calf slicer from the truck. The motion is GrappleMap's transition 612 "calf crank". The grip is ours.
//   GrappleMap: the truck, the roll, both pairs of legs, how far their knee folds. Frames 1 and 2 are untouched.
//   ours, from frame 3 on: both your hands on the foot of the leg you're folding (the library puts one hand on each
//   foot), your shoulders turned and curled enough to reach it, their toes pointed by the pull, and their free foot
//   hanging off to your left once you let go of it.
const {V}=require('../../build'),{lengths}=require('../../polish');
const LTOE=0,RTOE=1,LHEEL=2,RHEEL=3,LANK=4,RANK=5,LKNEE=6,RKNEE=7,CORE=20;
const unit=v=>v.clone().normalize(),flat=(v,u)=>v.clone().addScaledVector(u,-v.dot(u)),ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
// put a foot on the end of a shin, pointing along t
const foot=(p,left,t)=>{const a=p[left?LANK:RANK],s=unit(a.clone().sub(p[left?LKNEE:RKNEE]));p[left?LTOE:RTOE]=a.clone().addScaledVector(s,.02).addScaledVector(t,.17);p[left?LHEEL:RHEEL]=a.clone().addScaledVector(s,.05).addScaledVector(t,-.06)};
// elbow for an arm from shoulder a to wrist w, bending toward a hint
const elbow=(a,w,hint,U,L)=>{const d=w.clone().sub(a),n=Math.min(d.length(),(U+L)*.995);d.normalize();const x=(U*U-L*L+n*n)/(2*n),h=Math.sqrt(Math.max(0,U*U-x*x)),s=flat(hint,d).normalize();return [a.clone().addScaledVector(d,x).addScaledVector(s,h),a.clone().addScaledVector(d,n)]};
// Where your wrists go on their foot, in metres times size. Each hand comes up beside the foot with the palm on its side,
// and the fingers close over the instep: right hand by the toes, left hand behind it by the ankle.
const GRIP=[{along:.085,side:.06,drop:-.06},{along:-.015,side:-.09,drop:.045}];
const wrists=(knee,ankle,f,size,right)=>{const s=unit(ankle.clone().sub(knee)),top=flat(s.negate(),f).normalize(),out=f.clone().cross(top);if(out.dot(right)<0)out.negate();
  return GRIP.map(g=>ankle.clone().addScaledVector(f,g.along*size).addScaledVector(out,g.side*size).addScaledVector(top,-g.drop*size))};
// turn your upper body about the core until both shoulders can reach their wrist, and no further
const reach=(me,goal)=>{const arms=[[11,goal[0]],[10,goal[1]]],c=me[CORE];
  for(let n=0;n<400;n++){let far=0;for(const [i,g] of arms){const d=g.clone().sub(me[i]),over=d.length()-.52;if(over<=0)continue;far=Math.max(far,over);
      const ax=me[i].clone().sub(c).cross(d);if(ax.length()<1e-5)continue;ax.normalize();for(const j of [10,11,21,22])me[j].sub(c).applyAxisAngle(ax,Math.min(.02,over*.25)).add(c)}
    if(far<.002)break}};
module.exports=({M,vec})=>{const F=M[612].f.map(vec);
  // the library's partner taps on every other frame from the moment you let go: keep that hand on the mat until the end
  for(const k of [3,5])for(const j of [13,15,17,19])F[k][1][j]=F[k-1][1][j].clone().lerp(F[k+1][1][j],.5);
  F.forEach((pair,k)=>{if(k<2)return;const [me,them]=pair;
    // their toes point as you pull: from the library's square ankle toward a straight one
    {const a=them[LANK],s=unit(a.clone().sub(them[LKNEE])),t=unit(them[LTOE].clone().sub(a));foot(them,true,unit(t.lerp(s,.25+.3*(k-2)/4)))}
    // their free leg: the thigh opens a few degrees to clear your left arm, the shin hangs outside your left shoulder, foot loose
    {const h=them[9],kn=them[RKNEE].sub(h).add(V(.09,-.02,0)).setLength(.43).add(h),s=V(...[[-.36,-.12,0],[-.05,-.38,-.13],[.14,-.37,-.17]][Math.min(k-2,2)]).normalize();them[RANK]=kn.clone().addScaledVector(s,.43);foot(them,false,unit(flat(kn.clone().sub(h),s).normalize().addScaledVector(s,.6)))}
    const goal=wrists(them[LKNEE],them[LANK],unit(them[LTOE].clone().sub(them[LANK])),1,me[11].clone().sub(me[10]));reach(me,goal);
    [[11,13,15,17,19,goal[0],V(-1,-.6,0)],[10,12,14,16,18,goal[1],V(1,-.8,0)]].forEach(([s,e,h,p,t,g,hint])=>{const [el,wr]=elbow(me[s],g,hint,.29,.26);me[e]=el;me[h]=wr;const u=unit(wr.clone().sub(el));me[p]=wr.clone().addScaledVector(u,.08);me[t]=wr.clone().addScaledVector(u,.15)});
  });
  return F};
// After the poses are fitted to our bodies, point their toes in line with the fitted shin, then put both hands back on
// the foot and keep them there. The right hand gets there first, the left follows, and from step 3 on neither one moves
// on the foot. Called by import.js.
const point=(them,r,bend)=>{const s=unit(them.E[3].clone().sub(them.J[3])),front=flat(them.J[3].clone().sub(r.anchor(them,3)),s).normalize();return front.multiplyScalar(Math.cos(bend)).addScaledVector(s,Math.sin(bend))};
// Before that, in the truck, your hands stay closed on their far foot: the library has them there, the fit lets them slip.
const arm=(me,i,want,r,bend,swing)=>{const gap=want.clone().sub(r.anchor(me,i)),over=gap.length()-r.LEN[i]*1.98;
  if(over>0)me.sh[i].add(gap.clone().setLength(over).applyQuaternion(me.q.clone().invert()).applyQuaternion(me.spine.clone().invert())).clampLength(0,11);
  const a=r.anchor(me,i);[me.J[i],me.E[i]]=elbow(a,want,bend.clone().applyAxisAngle(unit(want.clone().sub(a)),swing),r.LEN[i],r.LEN[i])};
// No foot turns further out of line with its own shin than an ankle can: the library's feet do here and there.
const untwist=(b,r,j)=>{const s=unit(b.E[2+j].clone().sub(b.J[2+j])),front=flat(b.J[2+j].clone().sub(r.anchor(b,2+j)),s).normalize(),f=b.feet[j],low=f.dot(s),t=flat(f,s),n=t.length();if(n<1e-3)return;t.normalize();
  const over=t.angleTo(front)-.45;if(over>0)t.applyAxisAngle(unit(t.clone().cross(front)),over);f.copy(t.multiplyScalar(n).addScaledVector(s,low)).normalize()};
// Times below are in library frames: 1 is the end of the roll, 3 is both hands on the foot.
module.exports.hold=(F,at,r)=>{
  const when=k=>{let i=0;while(i<at.length-2&&k>at[i+1])i++;return i+(k-at[i])/(at[i+1]-at[i])},grip=(pair,k,from,bend)=>{const [me,them]=pair,u=when(k),grab=[ease((u-1)/1.7),ease((u-1.25)/1.75)],keep=[1-ease(u/.85),1-ease((u-1.05)/.5)];
    // the left hand drops under their far foot on its way to the other one, so the foot swings over your arm
    const t=Math.max(0,Math.min(1,(u-.85)/1.1)),dip=V(0,-16,8).multiplyScalar(Math.sin(Math.PI*t)**2),goal=wrists(them.J[3],them.E[3],them.feet[1],108,r.anchor(me,0).sub(r.anchor(me,1)));
    [0,1].forEach(i=>{const want=from[i].clone();
      if(keep[i]){const spot=them.E[2].clone().addScaledVector(them.feet[0],i?5:8),u=unit(from[i].clone().add(bend[i]).sub(from[i].clone().lerp(r.anchor(me,i),.5))),out=from[i].clone().addScaledVector(u,3).sub(spot);out.addScaledVector(them.feet[0],-out.dot(them.feet[0])).setLength(9.7);want.lerp(spot.add(out).addScaledVector(u,-3),keep[i])}
      want.lerp(goal[i],grab[i]);if(i)want.add(dip);arm(me,i,want,r,bend[i],-i*(.6+.2*grab[1]))})};
  // the fit can send an elbow round the other side of a limb from one frame to the next: steady both arms over time first
  const calm=(L,W)=>L.map((l,k)=>l.map((_,i)=>{let t=0;const o=V(0,0,0);for(let d=-W;d<=W;d++){const g=Math.exp(-d*d/(W*W*.3));t+=g;o.addScaledVector(L[Math.max(0,Math.min(L.length-1,k+d))][i],g)}return o.multiplyScalar(1/t)}));
  const hand=F.map(([me])=>me.E.slice(0,2).map(v=>v.clone())),from=calm(hand,5);let bend=calm(F.map(([me],k)=>[0,1].map(i=>unit(me.J[i].clone().sub(hand[k][i].clone().lerp(r.anchor(me,i),.5))).multiplyScalar(20))),14);
  // and let an elbow turn only a little per frame, working back from the finish, where its place matters most
  for(let k=F.length-2;k>=0;k--)for(const i of [0,1]){const a=unit(bend[k+1][i]),b=unit(bend[k][i]),turn=a.angleTo(b),ax=a.clone().cross(b);bend[k][i]=(turn>.05&&ax.length()>1e-4?a.applyAxisAngle(ax.normalize(),.05):b).multiplyScalar(20)}
  bend=calm(bend,6);
  F.forEach((pair,k)=>{const them=pair[1],u=when(k);them.feet[1].lerp(point(them,r,.5+.45*ease((u-2)/4)),ease(u-1)).normalize();
    for(const b of pair)for(const j of [0,1])untwist(b,r,j);
    // settle: push apart whatever the new arms press into, and take the grip again each time
    r.reset();r.remember(pair);grip(pair,k,from[k],bend[k]);for(let n=0;n<10;n++){r.hits(pair);pair.forEach(b=>lengths(r,b));r.floor(pair);grip(pair,k,from[k],bend[k])}});
  // even out what settling did from one frame to the next, then close the hands again
  const W=5,get=b=>[b.h,...b.J,...b.E,...b.sh,...b.feet],old=F.map(f=>f.map(b=>({v:get(b).map(v=>v.clone()),q:b.q.clone(),c:b.spine.clone()}))),n=F.length;
  const mixed=(k,j,key)=>{const o=[0,0,0,0];for(let d=-W;d<=W;d++){const q=old[Math.max(0,Math.min(n-1,k+d))][j][key],g=Math.exp(-d*d/(W*W*.3))*(q.dot(old[k][j][key])<0?-1:1);o[0]+=q.x*g;o[1]+=q.y*g;o[2]+=q.z*g;o[3]+=q.w*g}return new r.T.Quaternion(...o).normalize()};
  F.forEach((f,k)=>{f.forEach((b,j)=>{get(b).forEach((v,i)=>{let t=0;const o=V(0,0,0);for(let d=-W;d<=W;d++){const g=Math.exp(-d*d/(W*W*.3));t+=g;o.addScaledVector(old[Math.max(0,Math.min(n-1,k+d))][j].v[i],g)}v.copy(o.multiplyScalar(1/t))});
      b.feet.forEach(v=>v.normalize());b.q.copy(mixed(k,j,'q'));b.spine.copy(mixed(k,j,'c'))});
    for(let i=0;i<4;i++)f.forEach(b=>lengths(r,b));grip(f,k,from[k],bend[k])})};
// What your hands hold at each step: their far foot in the truck, then the foot of the leg you're folding.
const HANDS=[['Rh-Rk','Lh-Rk'],['Lh-Rk'],['Rh-Lk','Lh-Lk'],['Rh-Lk','Lh-Lk'],['Rh-Lk','Lh-Lk']];
module.exports.touch=(S,r)=>S.map((pair,n)=>HANDS[n].map(t=>{const [a,b]=t.split('-'),i=a[0]==='R'?0:1,j=b[0]==='R'?0:1,[me,them]=pair;
  const e=me.E[i].clone().addScaledVector(unit(me.E[i].clone().sub(me.J[i])),5),f=them.feet[j],d=Math.max(0,Math.min(12,e.clone().sub(them.E[2+j]).dot(f)));
  return {a,b,o:0,p:e.lerp(them.E[2+j].clone().addScaledVector(f,d),.5).toArray().map(Math.round)}}));
// Turn the hands across the foot, so the fingers hook over the instep instead of lying along it.
module.exports.wrap=.75;
// Your shin is wedged between their calf and hamstring, and both give. Without this the fold squeezes your shin out of the
// knee pocket, 10 cm down their calf from where the library has it. 4 is the most test.js allows at a step.
module.exports.soft={'Ls/Ls':4,'Ls/Lt':4};
// Frames to reach each library frame. The opening is slow, because you roll, let go and change hands in it.
module.exports.pace=[28,28,28,13,13,20];
