// Turns library poses into clips for our two people. Run: node library/import.js            (everything in picks.js)
//                                                          node library/import.js b26,dlr    (only those)
// Writes ../../poses2.js. picks.js says which library items make up each move, who is you, and where the steps fall.
const fs=require('fs'),P=__dirname,M=require('./read'),r=require('../build'),{lengths}=require('../polish'),{V,T}=r;
const K=108,ROUNDS=+process.env.ROUNDS||32,OUT=process.env.POSES2_OUT||P+'/../../poses2.js';
const SW=[1,0,3,2,5,4,7,6,9,8,11,10,13,12,15,14,17,16,19,18,20,21,22];
const mid=(a,b)=>a.clone().lerp(b,.5),vec=f=>f.map(p=>p.map(v=>V(...v)));
// grip: puts your hands where the grip belongs. {R:'L',L:'R'} is your right hand on their left wrist and your left on their right wrist.
// Other places: 'neck' (back of the neck), 'collarL' and 'collarR' (their lapels), 'lock' (both hands together behind their back at the belt), 'high' (the same, mid-back). close moves them nearer first, in metres. gripTo: how many frames keep it.
const spot=(t,w,h)=>{const sh=t[10].clone().lerp(t[11],.5),hip=t[8].clone().lerp(t[9],.5),up=sh.clone().sub(t[20]).normalize(),r=t[11].clone().sub(t[10]).normalize(),f=up.clone().cross(r).normalize(),
    low=t[20].clone().sub(hip).normalize(),hr=t[9].clone().sub(t[8]).normalize(),back=low.clone().cross(hr).normalize().negate();
  if(w==='L'||w==='R'){const k=w==='L'?0:1;return {on:t[14+k].clone().lerp(t[12+k],.12),off:.065}}
  if(w==='neck'){const n=t[22].clone().sub(t[21]).normalize(),b=n.clone().cross(r).normalize().negate();return {on:t[21].clone().lerp(t[22],.3).addScaledVector(b,.075),off:.05}}
  if(w==='lock'||w==='high')return {on:hip.clone().lerp(t[20],w==='high'?1.35:.75).addScaledVector(back,.15).addScaledVector(hr,h?-.01:.01).addScaledVector(low,h?.03:0),off:.03};
  return {on:sh.clone().addScaledVector(up,-.1).addScaledVector(f,.1).addScaledVector(r,w==='collarR'?.07:-.07),off:.055}};
const grips=([me,them],g,close)=>{if(close){const d=me[20].clone().sub(them[20]).setY(0).normalize().multiplyScalar(close);them=them.map(p=>p.clone().add(d))}
  return [require('./stick').adjust(me,{hands:[0,1].map(h=>g['RL'[h]]?spot(them,g['RL'[h]],h):null),elbows:[0,1].map(h=>{const k=h?0:1;if(!/lock|high/.test(g['RL'[h]]))return me[12+k].clone().multiplyScalar(2).sub(me[10+k]).toArray();
    // to lock around a body the elbows go wide, past their sides
    const out=me[10+k].clone().sub(me[11-k]).normalize();return me[10+k].clone().lerp(them[20],.5).addScaledVector(out,1.2).add(V(0,-.25,0)).toArray()})}),them]};
const flip=f=>f.map(p=>SW.map(j=>V(-p[j].x,p[j].y,p[j].z))),trade=f=>[f[1],f[0]];
// Line a transition up with where the last one ended: it may be stored turned, moved, mirrored or with the two people traded.
function align(prev,frames){let best=null;
  for(const mir of [0,1])for(const sw of [0,1]){const g=f=>{let x=f;if(mir)x=flip(x);if(sw)x=trade(x);return x},a=g(frames[0]).flat(),b=prev.flat();
    const ca=V(0,0,0),cb=V(0,0,0);a.forEach((v,i)=>{ca.add(v);cb.add(b[i])});ca.divideScalar(a.length);cb.divideScalar(b.length);
    let s=0,c=0;a.forEach((v,i)=>{const x=v.x-ca.x,z=v.z-ca.z,X=b[i].x-cb.x,Z=b[i].z-cb.z;c+=x*X+z*Z;s+=z*X-x*Z});const q=new T.Quaternion().setFromAxisAngle(V(0,1,0),Math.atan2(s,c));
    const put=v=>{const h=v.y,w=v.clone().sub(ca).applyQuaternion(q).add(cb);w.y=h;return w};
    const err=Math.sqrt(a.reduce((t,v,i)=>t+put(v).distanceToSquared(b[i]),0)/a.length);if(!best||err<best.err)best={err,f:frames.map(f=>g(f).map(p=>p.map(put)))}}
  return best}
function chain(t){let out=[],errs=[];for(const x of t){const back=x<0||Object.is(x,-0),n=Math.abs(x);let f=M[n].f.map(vec);if(back)f.reverse();if(!out.length){out=f;continue}const a=align(out.at(-1),f);errs.push(+(a.err*100).toFixed(0));out.push(...a.f.slice(1))}return {f:out,errs}}
// the turn and slide that lay frame b over frame a, as a function for any frame of b's clip
const fit=(a,b)=>{const P=a.flat(),Q=b.flat(),mean=X=>X.reduce((t,v)=>t.add(v),V(0,0,0)).divideScalar(X.length),p=mean(P),q=mean(Q);let s=0,c=0;P.forEach((u,i)=>{const X=u.x-p.x,Z=u.z-p.z,x=Q[i].x-q.x,z=Q[i].z-q.z;c+=x*X+z*Z;s+=z*X-x*Z});
  const R=new T.Quaternion().setFromAxisAngle(V(0,1,0),Math.atan2(s,c));return f=>f.map(o=>o.map(v=>{const w=v.clone().sub(q).applyQuaternion(R).add(p);w.y=v.y;return w}))};
const frame=(R,U)=>{const u=U.clone().normalize(),x=R.clone().addScaledVector(u,-R.dot(u)).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,u,x.clone().cross(u)))};
const body=p=>{const q0=p.map(v=>v.clone().multiplyScalar(K)),hip=mid(q0[8],q0[9]),sh=mid(q0[10],q0[11]),core=q0[20];
  const q=frame(q0[9].clone().sub(q0[8]),core.clone().sub(hip).normalize().add(sh.clone().sub(hip).normalize())),up=frame(q0[11].clone().sub(q0[10]),sh.clone().sub(core));
  return {h:hip,q,spine:q.clone().invert().multiply(up),s:.5,sh:[0,1,2,3].map(()=>V(0,0,0)),J:[13,12,7,6].map(j=>q0[j].clone()),E:[15,14,5,4].map(j=>q0[j].clone()),feet:[[1,5],[0,4]].map(([a,b])=>q0[a].clone().sub(q0[b]).normalize())}};
const copy=b=>({...b,h:b.h.clone(),q:b.q.clone(),spine:b.spine.clone(),sh:b.sh.map(v=>v.clone()),J:b.J.map(v=>v.clone()),E:b.E.map(v=>v.clone()),feet:b.feet.map(v=>v.clone())});
const all=b=>[b.h,...b.J,...b.E];
const clean=(S,n,want)=>{for(let i=0;i<n;i++){S.forEach(b=>lengths(r,b));r.hits(S);r.floor(S);if(i>6&&i%4===0&&r.pen(S)[0]>-want)break}S.forEach(b=>lengths(r,b))};
const toward=(S,G,w)=>S.forEach((b,j)=>{const g=G[j];b.h.lerp(g.h,w*.6);b.q.slerp(g.q,w*.6);b.spine.slerp(g.spine,w*.6);b.J.forEach((v,i)=>v.lerp(g.J[i],w));b.E.forEach((v,i)=>v.lerp(g.E[i],w));b.feet=g.feet.map(v=>v.clone())});
// keep a toe from dipping through the mat
const clear=S=>S.forEach(b=>b.feet.forEach((t,i)=>{const low=Math.min(.95,Math.max(-1,(4.6-b.E[i+2].y)/11));if(t.y<low)t.setY(0).setLength(Math.sqrt(1-low*low)).setY(low)}));
function solve(raw,soft,stay=[]){r.setLoose(false);r.setSoft(soft||{});const F=[];let S=null,last=null;
  // Which side of each other two limbs are on comes from the library pose, so a push never sends one out the wrong way.
  const side=raw.map(g=>{r.reset();r.remember(g);return r.sides()});let at=-1;
  // Two limbs that touch can look like they swap sides for a moment. stay keeps the side they had at the start of a stretch of frames.
  for(const [name,a,b] of stay){const [x,y]=name.split('/'),key=r.caps(raw[0][0]).findIndex(c=>c.n===x)*50+r.caps(raw[0][1]).findIndex(c=>c.n===y);let was=side[a].get(key);
    for(let k=a+1;k<=b;k++){const v=side[k].get(key);if(!v||v.dot(was)<0)side[k].set(key,was);else was=v}}
  for(const g of raw){const G=g.map(copy);r.sides(side[++at]);
    if(!S){S=G.map(copy);for(let n=0;n<220;n++){toward(S,G,n<140?.25:.06);S.forEach(b=>lengths(r,b));r.hits(S);r.floor(S)}}
    else{S=S.map(copy);S.forEach((b,j)=>{const a=all(b),n=all(G[j]),o=all(last[j]);a.forEach((v,i)=>v.add(n[i]).sub(o[i]));b.q.premultiply(G[j].q.clone().multiply(last[j].q.clone().invert()))});
      for(let n=0;n<46;n++){toward(S,G,n<30?.2:.05);S.forEach(b=>lengths(r,b));r.hits(S);r.floor(S)}}
    clean(S,60,.3);F.push(S.map(copy));last=G}
  // The library motion is already smooth, so smooth only how far each pose had to move away from it. Bodies get pushed
  // apart a little each round and the push is spread over the frames around it, which leaves no room for a snap.
  const G=raw,n=F.length,pts=b=>[b.h,...b.J,...b.E],I=new T.Quaternion();
  for(let round=0;round<(n>2?ROUNDS:0);round++){
    if(round)F.forEach((f,k)=>{r.sides(side[k]);for(let i=0;i<(round<ROUNDS-4?10:5);i++){f.forEach((b,j)=>{b.q.slerp(G[k][j].q,.03);b.spine.slerp(G[k][j].spine,.03)});f.forEach(b=>lengths(r,b));r.hits(f);r.floor(f)}});
    const off=F.map((f,k)=>f.map((b,j)=>({p:pts(b).map((v,i)=>v.clone().sub(pts(G[k][j])[i])),s:b.sh.map(v=>v.clone()),q:b.q.clone().multiply(G[k][j].q.clone().invert()),c:G[k][j].spine.clone().invert().multiply(b.spine)})));
    const R=round<4?7:round<ROUNDS-6?5:3;
    F.forEach((f,k)=>f.forEach((b,j)=>{let t=0;const p=pts(b).map(()=>V(0,0,0)),s=b.sh.map(()=>V(0,0,0)),q=[0,0,0,0],c=[0,0,0,0];
      for(let d=-R;d<=R;d++){const x=off[Math.max(0,Math.min(n-1,k+d))][j],g=Math.exp(-d*d/(R*R*.3));t+=g;x.p.forEach((v,i)=>p[i].addScaledVector(v,g));x.s.forEach((v,i)=>s[i].addScaledVector(v,g));
        for(const [o,z] of [[q,x.q],[c,x.c]]){const m=z.w<0?-g:g;o[0]+=z.x*m;o[1]+=z.y*m;o[2]+=z.z*m;o[3]+=z.w*m}}
      const g=G[k][j],P=pts(g);pts(b).forEach((v,i)=>v.copy(P[i]).addScaledVector(p[i],1/t));b.sh.forEach((v,i)=>v.copy(s[i]).multiplyScalar(1/t));
      b.q.copy(new T.Quaternion(...q).normalize().multiply(g.q));b.spine.copy(g.spine.clone().multiply(new T.Quaternion(...c).normalize()));b.feet=g.feet.map(v=>v.clone())}))}
  F.forEach((f,k)=>{r.sides(side[k]);if(n>2)for(let i=0;i<3;i++){f.forEach(b=>lengths(r,b));r.floor(f)}else clean(f,160,.3);f.forEach(b=>lengths(r,b));clear(f)});return F}
// What is each hand holding? The nearest body part to the palm, if it is within reach.
const NAMES={R:0,L:1};
function holds(pair){const C=pair.map(r.caps),out=[];
  pair.forEach((b,j)=>{for(const s of 'RL'){const i=NAMES[s],e=b.E[i],w=e.clone().sub(b.J[i]).normalize(),p=e.clone().addScaledVector(w,6);let best=null;
    const other=s==='R'?'L':'R',gap=c=>{const d=c.z.clone().sub(c.a),t=Math.max(0,Math.min(1,p.clone().sub(c.a).dot(d)/(d.lengthSq()||1))),q=c.a.clone().addScaledVector(d,t);return {g:p.distanceTo(q)-(c.r1+(c.r2-c.r1)*t),q}};
    for(const k of [0,1])for(const c of C[k]){if(k===j&&!/^[RL][uf]$|^[RL][ts]$/.test(c.n))continue;if(k===j&&c.n[0]===s&&/[uf]/.test(c.n[1]))continue;if(c.n==='H'&&k===j)continue;const h=gap(c);if(!best||h.g<best.g)best={...h,k,n:c.n}}
    const mate=b.E[1-i].distanceTo(e)<13;if(mate&&(!best||best.g>1)){if(s==='R')out.push({j,a:'Rh',b:'Lh',k:j,p:mid(e,b.E[1-i])});continue}
    if(best&&best.g<4.5&&e.y>7){const n=best.n==='T'?(pair[best.k].h.distanceTo(best.q)>24?'C':'W'):best.n;out.push({j,a:s+'h',b:n,k:best.k,p:best.q})}}});
  return out.map(o=>{const p=o.p.toArray().map(Math.round);
    if(o.j===0)return o.k===0?{a:o.a,b:o.b,o:1,p}:{a:o.a,b:o.b,o:0,p};
    // their hands: q keeps these off the yellow glow, they only tell the hand what to hold
    return o.k===0?{a:o.b,b:o.a,o:0,p,q:1}:{a:o.a,b:o.b,o:0,p,q:1,w:1}})}
// The side you can see the most from: how many hands, heads and feet are in the open, averaged over the steps.
function look(steps){let best=null;for(let a=0;a<16;a++)for(const el of [.35,.6]){const az=-Math.PI+a*Math.PI/8,d=V(Math.sin(az),el,Math.cos(az)).normalize();let sc=0;
  for(const pair of steps){for(const b of pair)sc+=1.1*Math.max(-.6,V(0,0,-1).applyQuaternion(b.q).dot(d));
    // side on to the line between the two people shows more than looking past one at the other
    const line=pair[1].h.clone().sub(pair[0].h).setY(0);if(line.length()>14)sc-=3*Math.abs(line.normalize().dot(d));const C=pair.flatMap((b,j)=>r.caps(b).map(c=>({...c,j})));pair.forEach((b,j)=>{const pts=[[r.loc(b,0,73,0),1.4,'H'],[b.E[0],1.2,'Rf'],[b.E[1],1.2,'Lf'],[b.E[2],.5,'Rs'],[b.E[3],.5,'Ls'],[b.J[2],.3,'Rt'],[b.J[3],.3,'Lt'],[r.loc(b,0,34,-11),.5,'T']];
    for(const [p,w,n] of pts){let open=1;for(const c of C){if(c.j===j&&(c.n===n||n==='H'&&'NHT'.includes(c.n)||n[1]==='f'&&c.n[0]===n[0]||n[1]==='s'&&c.n[0]===n[0]||n[1]==='t'&&c.n[0]===n[0]||n==='T'&&c.n==='T'))continue;
      const e=p.clone().addScaledVector(d,120),m=r.near({a:p.clone().addScaledVector(d,6),z:e,r1:0,r2:0,b,n:'x'},c);if(m.v.length()<(c.r1+c.r2)/2){open=0;break}}sc+=open*w}})}
  if(el>.5)sc*=1.03;if(!best||sc>best.sc)best={sc,v:[+az.toFixed(2),el]}}return best.v}
// Only every second frame is kept (half:1). The player fills in the one between, halfway.
const pack=(F,idx,extra)=>{const half=F.length>3;if(half){F=F.map(f=>f.map(copy));for(let k=1;k<F.length;k++)F[k].forEach((b,j)=>{for(const q of ['q','spine'])if(b[q].dot(F[k-1][j][q])<0)b[q].set(-b[q].x,-b[q].y,-b[q].z,-b[q].w)})}
  const K2=half?F.filter((_,k)=>k%2===0):F,buf=[];for(const f of K2)for(const b of f){for(const v of [b.h,...b.J,...b.E,r.anchor(b,0),r.anchor(b,1)])buf.push(...v.toArray().map(x=>Math.round(x*40)));buf.push(...b.q.toArray().map(x=>Math.round(x*30000)),500)}
  const x=[];for(const f of K2)for(const b of f)x.push(...b.spine.toArray().map(v=>Math.round(v*30000)),...b.feet.flatMap(v=>v.toArray().map(n=>Math.round(n*30000))));
  const s=a=>Buffer.from(new Int16Array(a).buffer).toString('base64');return {i:idx,c:idx.map(k=>holds(F[k])),d:s(buf),x:s(x),...(half?{half:1}:{}),...extra}};
function build(id,p){const own=p.made?require('./made/'+p.made):{};
  let {f,errs}=p.made?{f:require('./made/'+p.made)({M,vec,trade,T,V,fit,chain}),errs:[]}:p.n!=null?{f:[vec(M[p.n].f[0])],errs:[]}:chain(p.t);if(p.you)f=f.map(trade);if(p.cut)f=f.slice(p.cut[0],p.cut[1]==null?undefined:p.cut[1]+1);if(p.grip)f=f.map((x,i)=>i<=(p.gripTo||0)?grips(x,p.grip,(p.close||0)*(1-i/((p.gripTo||0)+1))):x);if(p.hold)for(let i=0;i<p.hold;i++)f.push(f.at(-1));
  const low=Math.min(...f.flatMap(x=>x.flat().map(v=>v.y)));const move=(a,b)=>Math.max(...a.flatMap((q,j)=>[4,5,6,7,8,9,12,13,14,15].map(k=>q[k].distanceTo(b[j][k]))))*K;
  // steps: evenly by how much moves, unless picks.js says where they fall
  const sum=[0];for(let k=1;k<f.length;k++)sum.push(sum[k-1]+Math.max(move(f[k-1],f[k]),1));
  let st=f.length===1?[0]:p.k||(p.s||[0,.25,.5,.75,1]).map(s=>s*sum.at(-1)).map(d=>{let k=0;while(k<f.length-2&&sum[k+1]<d)k++;return +(k+(d-sum[k])/(sum[k+1]-sum[k])).toFixed(2)});
  // fill in between so nothing jumps, easing through each library pose
  const raw=[],at=[],cat=(a,b,c,d,t)=>a==null?0:.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
  // one pose between library frames: a smooth curve through the frames around it
  const between=(k,t)=>{const A=f[Math.max(0,k-1)],D=f[Math.min(f.length-1,k+2)];return f[k].map((q,j)=>q.map((v,m)=>V(...['x','y','z'].map(c=>cat(A[j][m][c],v[c],f[k+1][j][m][c],D[j][m][c],t)))))};
  // a made move can set its own pace: how many frames each library frame takes to reach. Speed changes gradually, without a kick.
  if(own.pace){const N=own.pace,S=N.map(n=>1/n),m=f.map((_,k)=>!k?S[0]:k>=N.length?S.at(-1):2*S[k-1]*S[k]/(S[k-1]+S[k]));at.push(0);N.forEach(n=>at.push(at.at(-1)+n));
    N.forEach((n,k)=>{for(let i=0;i<n;i++){const x=i/n;raw.push(between(k,x*x*(3-2*x)+n*m[k]*x*(1-x)*(1-x)-n*m[k+1]*x*x*(1-x)))}});raw.push(f.at(-1))}
  else for(let k=0;k<f.length;k++){at.push(raw.length);raw.push(f[k]);if(k<f.length-1){const n=Math.max(2,Math.ceil(move(f[k],f[k+1])/6));for(let i=1;i<n;i++)raw.push(between(k,i/n))}}
  const c=V(0,0,0);f[0].flat().forEach(v=>c.add(v));c.divideScalar(46);
  const G=raw.map(x=>x.map(q=>body(q.map(v=>V(v.x-c.x,v.y-low+.02,v.z-c.z)))));G.forEach(x=>x.forEach(b=>all(b).forEach(v=>v.x+=200)));
  // a made move can let flesh give where it's squeezed (soft, as in rig.soft), fix its grips after the fit (hold) and say
  // which contacts each step has (touch)
  const F=solve(G,own.soft,Object.entries(p.stay||{}).map(([n,[a,b]])=>[n,at[a],at[b]]));if(own.hold)own.hold(F,at,r);
  if(F.length>3&&F.length%2===0)F.push(F.at(-1).map(copy));const idx=st.map(s=>{const k=Math.floor(s);return Math.round(k>=f.length-1?F.length-1:at[k]+(at[k+1]-at[k])*(s-k))});
  // a step never stops while a limb is slipping past another: move it to the nearest frame that is clean
  for(let i=1;i<idx.length-1;i++)for(let d=0;d<16;d++){const k=[idx[i]-d,idx[i]+d].find(k=>k>idx[i-1]&&k<idx[i+1]&&-r.pen(F[k])[0]<1.5);if(k!=null){idx[i]=k;break}}
  if(F.length===1){F.push(F[0]);idx.push(1)}
  let jump=0;F.forEach((x,k)=>k&&x.forEach((b,j)=>[...b.E,...b.J].forEach((v,i)=>jump=Math.max(jump,v.distanceTo([...F[k-1][j].E,...F[k-1][j].J][i])))));
  const off=F.flatMap((x,k)=>x.flatMap((b,j)=>b.E.map((v,i)=>v.distanceTo((G[k]||G[0])[j].E[i])))),worst=-Math.min(...F.map(x=>r.pen(x)[0]));
  const clip=pack(F,idx,{v:p.v||look(idx.map(k=>F[k])),lib:1,...(p.made?{made:1}:{}),...(own.touch?{c:own.touch(idx.map(k=>F[k]),r)}:{}),...(own.wrap?{wrap:own.wrap}:{}),...(idx[0]?{way:idx[0]}:{})});
  console.log(id.padEnd(9),String(F.length).padStart(4),'frames','steps',idx.join(','),'| joins',errs.join(',')||'-','| overlap',worst.toFixed(1),'jump',jump.toFixed(0),'hands off',(off.reduce((a,b)=>a+b)/off.length).toFixed(1),'| at steps',idx.map(k=>(-r.pen(F[k])[0]).toFixed(0)+(r.pen(F[k])[0]<-3?r.pen(F[k])[1]:'')).join(' '),'| over 4:',Math.round(F.filter(x=>r.pen(x)[0]<-4).length/F.length*100)+'%');
  return clip}
module.exports={build,chain,M,vec,trade,fit};
if(require.main===module){const {moves,stills}=require('./picks'),only=process.argv[2]?.split(','),w={};try{new Function('window',fs.readFileSync(OUT,'utf8'))(w)}catch{}
  const old=w.POSES2||{},out={};for(const [id,p] of Object.entries({...Object.fromEntries(Object.entries(stills).map(([k,v])=>[k,typeof v==='number'?{n:v}:v])),...moves})){if(only&&!only.includes(id)){if(old[id])out[id]=old[id];continue}try{out[id]=build(id,p)}catch(e){console.log(id,'FAILED',e.message)}}
  fs.writeFileSync(OUT,'// Poses brought in from GrappleMap (public domain) by animation-source/library/import.js. Do not edit by hand.\nwindow.POSES2={\n'+Object.entries(out).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n};\nfor(const k in POSES2)(window.POSES||={})[k]??=POSES2[k];\n')}
