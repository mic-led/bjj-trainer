const T=require('three'),fs=require('fs');
const OUT=process.env.POSES_OUT||__dirname+'/../poses.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),UP=V(0,1,0);
const A={},K={},AT={},WARM={},PIN={};for(const f of fs.readdirSync(__dirname+'/moves').sort()){const id=f.replace('.js',''),m=require('./moves/'+f);A[id]=m.steps.map(s=>s.depth?[s.pose,s.depth]:[s.pose]);AT[id]=m.steps.map(s=>s.approach??s.grips??'');K[id]=m.glow;WARM[id]=m.warm;PIN[id]=m.pin}
const D=Math.PI/180;
const pose=(a,z)=>{const r=a[2]*D,f=a[3],t=V(Math.cos(r),Math.sin(r),0),right=V(0,0,f),back=right.clone().cross(t),q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(right,t,back)),Q=(x,g)=>new T.Quaternion().setFromAxisAngle(x,g*D);
  q.premultiply(Q(back.clone().negate(),z[3])).premultiply(Q(t,z[2])).premultiply(Q(UP,z[1]));const P=[0,1,2,3].map(i=>V(a[4+2*i],200-a[5+2*i],z[4+i]));
  return {h:V(a[0],200-a[1],z[0]),q,sh:Z4(),t:f>0?P:[P[1],P[0],P[3],P[2]],s:z[8]}};
const mix=(a,b,e)=>({h:a.h.clone().lerp(b.h,e),q:a.q.clone().slerp(b.q,e),t:a.t.map((v,i)=>v.clone().lerp(b.t[i],e)),s:a.s+(b.s-a.s)*e});
const LEN=[31,31,44,44],AN=[V(17,47,0),V(-17,47,0),V(8.5,0,0),V(-8.5,0,0)];
const anchor=(b,i)=>localPoint(b,AN[i].clone().add(b.sh[i]));const Z4=()=>[V(0,0,0),V(0,0,0),V(0,0,0),V(0,0,0)];
const pole=(b,i,u)=>{const rt=V(1,0,0).applyQuaternion(b.q),k=i%2?-1:1,c=rt.clone().cross(u);const p=i<2?c.negate().addScaledVector(rt,k*.55).add(V(0,-.25,0)):c.addScaledVector(rt,k*SP(b));p.addScaledVector(u,-p.dot(u));return p.normalize()};
const ideal=(b,i)=>{const a=anchor(b,i),d=b.E[i].clone().sub(a),L=LEN[i];let n=d.length()||1;const u=d.clone().divideScalar(n);n=Math.min(n,2*L-.5);return a.addScaledVector(u,n/2).addScaledVector(pole(b,i,u),Math.sqrt(L*L-n*n/4))};
const HK=b=>b.s>2.5?Math.min(1,(b.s-1.4)/10):0,SP=b=>b.s>2.5?1.4:b.s;
const toe=(b,i)=>{if(b.feet)return b.feet[i-2];const w=b.E[i].clone().sub(b.J[i]).normalize(),u=b.E[i].clone().sub(anchor(b,i)).normalize(),p=pole(b,i,u);const t=p.addScaledVector(w,-p.dot(w)).normalize();{const h=HK(b);if(h){const d=V(0,-1,-.35).applyQuaternion(b.q);d.addScaledVector(w,-d.dot(w)).normalize();t.lerp(d,h).normalize()}}if(b.spine){
  const low=Math.min(1,Math.max(-1,(4.3-b.E[i].y)/11));
  if(t.y<low) t.setY(0).setLength(Math.sqrt(1-low*low)).setY(low);
}else if(b.E[i].y<14&&t.y<-.2){t.y=-.05;t.normalize()}return t};
const make=p=>{const b={h:p.h.clone(),q:p.q.clone(),s:p.s,sh:Z4(),E:p.t.map(v=>v.clone()),J:[]};b.E.forEach((e,i)=>{const a=anchor(b,i),d=e.clone().sub(a),n=d.length();if(n>2*LEN[i]-1)e.copy(a).addScaledVector(d,(2*LEN[i]-1)/n)});b.J=[0,1,2,3].map(i=>ideal(b,i));return b};
// capsules: end points, radii, how a push at param u is shared
let TW=.22,RI=.0011;
// Upper body rotates about the waist. All upper anchors, grips and collision
// shapes share this transform with the renderer.
const waist=V(0,23,0);
function localPoint(b,v){
  if(b.spine && v.y>waist.y) v.sub(waist).applyQuaternion(b.spine).add(waist);
  return v.applyQuaternion(b.q).add(b.h);
}
const loc=(b,x,y,z)=>localPoint(b,V(x,y,z));
const caps=b=>{const c=[],tor=(n,p,q,r1,r2)=>c.push({n,b,a:loc(b,...p),z:loc(b,...q),r1,r2,k:'t'});
  for(const x of [6,-6]){
    if(b.spine){
      tor('T',[x,2,0],[x,23,0],11,10.8);
      tor('T',[x,23.001,0],[x,43,0],10.8,10.6);
    }else tor('T',[x,2,0],[x,43,0],11,10.6);
  }
  tor('N',[0,48,0],[0,62,0],5,5);tor('H',[0,71.5,-.5],[0,75,-.5],9.8,9.8);
  for(let i=0;i<4;i++){const s=i%2?'L':'R',leg=i>1,a=anchor(b,i);c.push({n:s+(leg?'t':'u'),b,i,a,z:b.J[i].clone(),r1:leg?9.6:7,r2:leg?7.4:5.6,k:'u'});
    const w=b.E[i].clone().sub(b.J[i]).normalize();c.push({n:s+(leg?'s':'f'),b,i,a:b.J[i].clone(),z:b.E[i].clone().addScaledVector(w,leg?0:3),r1:leg?7.4:5.6,r2:leg?5.8:5.2,k:'l'});
    if(leg){const t=toe(b,i);c.push({n:s+'k',b,i,a:b.E[i].clone(),z:b.E[i].clone().addScaledVector(t,11),r1:4.8,r2:4.3,k:'k'})}}return c};
// Flesh gives where a choke squeezes. A move can list pairs of parts, yours first, and how far each may press in.
let SOFT={};const setSoft=m=>{SOFT=m||{}},give=(A,B)=>A.b!==B.b&&SOFT[A.n+'/'+B.n]||0;
const near=(A,B)=>{const d1=A.z.clone().sub(A.a),d2=B.z.clone().sub(B.a),r=A.a.clone().sub(B.a),a=d1.dot(d1)+1e-9,e=d2.dot(d2)+1e-9,f=d2.dot(r),c=d1.dot(r),b=d1.dot(d2),den=a*e-b*b;let s=den>1e-6?Math.min(1,Math.max(0,(b*f-c*e)/den)):.5,t=(b*s+f)/e;if(t<0){t=0;s=Math.min(1,Math.max(0,-c/a))}else if(t>1){t=1;s=Math.min(1,Math.max(0,(b-c)/a))}
  const p=A.a.clone().addScaledVector(d1,s),q=B.a.clone().addScaledVector(d2,t);return {s,t,p,q,v:p.clone().sub(q),R:A.r1+(A.r2-A.r1)*s+B.r1+(B.r2-B.r1)*t-give(A,B)}};
const tmove=(b,p,d,w)=>{if(b.pin)w*=b.spine ? .55 : .05;b.h.addScaledVector(d,w);const ax=p.clone().sub(b.h).cross(d),n=ax.length();if(n>1e-6){const g=Math.min(.05,n*(b.spine ? .000075:RI)*w/TW);const h=b.h.clone();b.q.premultiply(new T.Quaternion().setFromAxisAngle(ax.divideScalar(n),g)).normalize()}};
const wt=(c,u)=>c.k==='t'?TW:c.k==='u'?TW*(1-u)+u:1;
const shove=(c,u,p,d)=>{const b=c.b;if(c.k==='t')tmove(b,p,d,TW);else if(c.k==='u'){b.J[c.i].addScaledVector(d,u);if(b.spine && c.i<2){
      const local=d.clone().applyQuaternion(b.q.clone().invert()).applyQuaternion(b.spine.clone().invert());
      b.sh[c.i].addScaledVector(local,.3*(1-u)).clampLength(0,11);
    }
    tmove(b,p,d,TW*(1-u))}else if(c.k==='l'){b.J[c.i].addScaledVector(d,1-u);b.E[c.i].addScaledVector(d,u)}else b.E[c.i].add(d)};
let SIDE=new Map(); // which side of each other two parts were on in the last frame
const remember=S=>{const M=new Map(),P=caps(S[0]),Q=caps(S[1]);P.forEach((x,i)=>Q.forEach((y,j)=>{const m=near(x,y),n=m.v.length();if(n<m.R*2.2)M.set(i*50+j,m.v.divideScalar(n||1))}));SIDE=M};
const dist=(A,B,k,lim,key)=>{const m=near(A,B);let n=m.v.length();const old=key!=null&&SIDE.get(key);if(old&&n<m.R*1.3&&m.v.dot(old)<-.15*n){const g=n+m.R,w1=wt(A,m.s),w2=wt(B,m.t),W=w1*w1+w2*w2+.15,q=Math.min(g,5);shove(A,m.s,m.p,old.clone().multiplyScalar(q*w1/W*.7));shove(B,m.t,m.q,old.clone().multiplyScalar(-q*w2/W*.7));return -g}
  const gap=n-m.R;if(k==='hit'?gap>=0:gap<=0)return gap;const dir=n>1e-3?m.v.divideScalar(n):UP.clone();let g=-gap;if(lim)g=Math.max(-lim,Math.min(lim,g));const w1=wt(A,m.s),w2=wt(B,m.t),W=w1*w1+w2*w2+.15;shove(A,m.s,m.p,dir.clone().multiplyScalar(g*w1/W*.7));shove(B,m.t,m.q,dir.multiplyScalar(-g*w2/W*.7));return gap};
// How much of the summed radii two parts of one body must keep apart, 0 = never tested.
// Neighbours overlap by design at the sockets, so the closer they sit the smaller the share.
// Moves marked loose were tuned before the neck, upper arms and joint roll were checked.
let LOOSE=false;const setLoose=on=>{LOOSE=!!on};
const selfK=(x,y)=>{if(x.i!=null&&x.i===y.i)return 0;if(LOOSE){const lim=n=>/[fsk]$/.test(n);return (!lim(x.n)&&!lim(y.n))||(x.n==='T'&&/s$/.test(y.n))||(y.n==='T'&&/s$/.test(x.n))||x.n==='N'||y.n==='N'?0:SELF}const kind=c=>c.k==='t'?c.n:c.n[1],[p,q]=[kind(x),kind(y)].sort(),is=(a,b)=>(p===a&&q===b)||(p===b&&q===a);
  if(/[TNH]/.test(p)&&/[TNH]/.test(q))return 0;if(is('T','t'))return 0;if(is('T','u'))return .55;if(is('T','s'))return .7;if(is('t','t'))return .75;if(is('u','u'))return .7;return SELF};
const selfOK=(x,y)=>selfK(x,y)>0;
const SELF=.8;
const pick=(B,n)=>{const C=caps(B);if(n==='C'||n==='W'){const y=n==='C'?[24,42]:[0,8];return [6,-6].map(x=>({n,b:B,a:loc(B,x,y[0],0),z:loc(B,x,y[1],0),r1:11,r2:10.8,k:'t'}))}
  if(n[1]==='h'){const i=n[0]==='R'?0:1,f=C.find(c=>c.n===n[0]+'f'),w=f.z;return [{n,b:B,i,a:w.clone(),z:w.clone().add(V(.01,0,0)),r1:5.2,r2:5.2,k:'k'}]}return C.filter(c=>c.n===n)};
const parse=s=>s.split(' ').map(t=>{const m=t.match(/^(\w+?)(?:([-=])(\w+))?$/);return {a:m[1],own:m[2]==='=',b:m[3]}});
const best=(X,Y)=>{let o=null;for(const x of X)for(const y of Y){const m=near(x,y),g=m.v.length()-m.R;if(!o||g<o.g)o={x,y,m,g}}return o};
const pull=(S,c,st)=>{const X=pick(S[0],c.a);if(!c.b)return;if(c.b==='mat'){const x=X[0],lo=x.a.y<x.z.y?0:1,p=lo?x.z:x.a,g=p.y-x.r1;if(Math.abs(g)>.3)shove(x,lo,p,V(0,-g*st,0));return}
  const o=best(X,pick(S[c.own?0:1],c.b));if(o.g>.2)dist(o.x,o.y,'pull',14*st)};
const floor=S=>{for(const b of S){for(const c of caps(b)){for(const [u,p,r] of [[0,c.a,c.r1],[1,c.z,c.r2]])if(p.y<r)shove(c,u,p,V(0,(r-p.y)*(c.k==='t'?1.5:1),0))}}};
const lens=S=>{for(const b of S)for(let k=0;k<2;k++)for(let i=0;i<4;i++){const a=anchor(b,i),L=LEN[i];let d=b.J[i].clone().sub(a),n=d.length()||1;const c=d.multiplyScalar((n-L)/n);b.J[i].addScaledVector(c,-.7);if(i<2){b.sh[i].add(c.clone().multiplyScalar(.3).applyQuaternion(b.q.clone().invert())).multiplyScalar(.985);const m=b.sh[i].length();if(m>11)b.sh[i].multiplyScalar(11/m)}tmove(b,a,c,.12);
  d=b.E[i].clone().sub(b.J[i]);n=d.length()||1;const e=d.multiplyScalar((n-L)/n);b.E[i].addScaledVector(e,-.6);b.J[i].addScaledVector(e,.4)}};
const hits=S=>{let w=0;const P=caps(S[0]),Q=caps(S[1]);for(let i=0;i<P.length;i++)for(let j=0;j<Q.length;j++){const x=caps1(S[0],i,P),y=caps1(S[1],j,Q);const g=dist(x,y,'hit',0,i*50+j);if(g<0){w=Math.min(w,g);P.splice(0,P.length,...caps(S[0]));Q.splice(0,Q.length,...caps(S[1]))}}
  for(const b of S){let C=caps(b);for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const k=selfK(C[i],C[j]);if(!k)continue;const x={...C[i],r1:C[i].r1*k,r2:C[i].r2*k},y={...C[j],r1:C[j].r1*k,r2:C[j].r2*k};if(dist(x,y,'hit',2)<0)C=caps(b)}}return w};
const caps1=(b,i,L)=>L[i];
const pen=S=>{let w=0,who='';for(const x of caps(S[0]))for(const y of caps(S[1])){const m=near(x,y),g=m.v.length()-m.R;if(g<w){w=g;who=x.n+'/'+y.n}}return [w,who]};
const CAP=1.6,to=(v,t,k)=>{const d=t.clone().sub(v).multiplyScalar(k),n=d.length();v.addScaledVector(d,n>CAP?CAP/n:1)};
const LI={Rh:['E',0],Lh:['E',1],Re:['J',0],Le:['J',1],Rk:['E',2],Lk:['E',3],Rn:['J',2],Ln:['J',3]};
const patt=s=>!s?[]:s.trim().split(/\s+(?=(?:P:)?[RL][heknu][>~<=])/).map(t=>{const p=t.startsWith('P:'),m=t.replace('P:','').match(/^(\w\w)([>~<=])(\w+)(?:\(([^)]*)\)|(\.\d+)(b?))$/);if(!m)throw 'att '+t;const me=p?1:0,own=m[2]==='<'||m[2]==='=';return {me,L:LI[m[1]],on:own?me:1-me,part:m[3],loc:m[4]&&V(...m[4].split(',').map(Number)),u:m[5]&&+m[5],back:!!m[6]}});
// The back of an upper arm or thigh at u: the triceps or hamstring. A bent elbow folds away from the
// triceps and a bent knee folds toward the hamstring. A straight limb has no fold, so carry the back
// of the body along the swing that raised it: an arm held out in front has its triceps underneath.
const behind=(o,c)=>{const ax=c.z.clone().sub(c.a).normalize(),f=o.E[c.i].clone().sub(o.J[c.i]).normalize(),flat=v=>v.addScaledVector(ax,-v.dot(ax)),bend=ax.angleTo(f)*180/Math.PI,k=Math.min(1,Math.max(0,(bend-15)/30)),q=o.q.clone();if(c.i<2&&o.spine)q.multiply(o.spine);
  const swing=new T.Quaternion().setFromUnitVectors(V(0,-1,0),ax.clone().applyQuaternion(q.clone().invert())),back=flat(V(0,0,1).applyQuaternion(swing).applyQuaternion(q)).normalize(),fold=flat(f);if(fold.lengthSq()>1e-6)fold.normalize();return back.multiplyScalar(1-k).addScaledVector(fold,c.i<2?-k:k).normalize()};
const seat=(o,t,k)=>{const c=caps(o).find(c=>c.n===t.part),R=c.r1+(c.r2-c.r1)*t.u+(k==='E'?5.2:5.6);return c.a.clone().lerp(c.z,t.u).addScaledVector(behind(o,c),R)};
const attach=(S,list)=>{for(const [t,w] of list){const b=S[t.me],o=S[t.on],[k,i]=t.L,v=b[k][i];if(t.loc){const g=localPoint(o,t.loc.clone()),d=g.sub(v).multiplyScalar(.3*w),n=d.length();if(n>2.2)d.multiplyScalar(2.2/n);v.add(d);if(n>.2){tmove(b,v,d,.03);tmove(o,v,d.clone().negate(),.03)}}
  else{const c=caps(o).find(c=>c.n===t.part),p=c.a.clone().lerp(c.z,t.u),R=c.r1+(c.r2-c.r1)*t.u+(k==='E'?5.2:5.6),d=v.clone().sub(p),n=d.length()||1,g=t.back?seat(o,t,k).sub(v).multiplyScalar(.3*w):d.multiplyScalar((R-n)/n*.3*w),m=g.length();if(m>2.2)g.multiplyScalar(2.2/m);v.addScaledVector(g,.75);shove(c,t.u,p,g.clone().multiplyScalar(-.25))}}};
let HELD=[new Set(),new Set()];
const goal=(S,G,k)=>S.forEach((b,j)=>{const g=G[j];b.s=g.s;to(b.h,g.h,.10*k);b.q.slerp(g.q,.16*k);for(let i=0;i<4;i++){if(!HELD[j].has('E'+i))to(b.E[i],g.t[i],.10*k);if(!HELD[j].has('J'+i))to(b.J[i],ideal(b,i),.12*k)}});
const solve=(S,G,C,n,m,AL=[])=>{HELD=[new Set(),new Set()];AL.forEach(([t,w])=>{if(w>.3)HELD[t.me].add(t.L.join(''))});for(let i=0;i<n;i++){goal(S,G,1);C.forEach(([c,w])=>pull(S,c,.5*w));attach(S,AL);if(i%2)for(const b of S)for(let k=0;k<4;k++)rig.ease(b,k,.2);lens(S);hits(S);floor(S)}
  for(let i=0;i<m;i++){for(const b of S)for(let k=0;k<4;k++)if(!HELD[S.indexOf(b)].has('J'+k))b.J[k].lerp(ideal(b,k),.02);if(i<m*.8)attach(S,AL.map(([t,w])=>[t,w*.8]));if(i<m*.6)C.forEach(([c,w])=>pull(S,c,.25*w));lens(S);hits(S);floor(S);if(i>8&&i>m*.6&&pen(S)[0]>-.35)break}lens(S)};
const copy=b=>({pin:b.pin,sh:b.sh.map(v=>v.clone()),h:b.h.clone(),q:b.q.clone(),s:b.s,E:b.E.map(v=>v.clone()),J:b.J.map(v=>v.clone())});
const rig={T,V,toe,seat,loc,anchor,caps,pick,best,near,selfOK,selfK,SELF,pen,LEN,parse,patt,localPoint,
  lens,hits,floor,remember,pull,attach,reset:()=>{SIDE=new Map()},sides:m=>m?SIDE=m:SIDE};
{const j=require('./joints');rig.twist=(b,i)=>j.twist(rig,b,i);rig.ease=(b,i,k)=>LOOSE?0:j.ease(rig,b,i,k)}
rig.setLoose=setLoose;rig.setSoft=setSoft;rig.give=give;
module.exports=rig;
if(require.main===module) build().catch(err=>{console.error(err);process.exitCode=1});
async function build(){
const {refine}=require('./refine');
const {smooth,sweepFrames}=require('./polish');
if(!process.argv[2]) throw Error('Name the moves to build, e.g. node build.js b4');
const only=process.argv[2].split(','),out={},N=36,SET=30;
for(const id of only) if(!Object.hasOwn(A,id)) throw Error('Unknown move '+id);
for(const id of only){setLoose(require('./moves/'+id).rig?.loose);setSoft(require('./moves/'+id).rig?.soft);const warm=WARM[id];if(warm){A[id]=[A[id][0],A[id][1],...A[id]];AT[id]=[AT[id][0],AT[id][1],...AT[id]];K[id]=[K[id][0],K[id][1],...K[id]]}let last,poses=A[id].map(([p,z])=>{last=z||last;const n=x=>x.split('/').map(k=>k.trim().split(' ').map(Number)),a=n(p.replace('~','')),b=n(last);return {via:p[0]==='~',f:[pose(a[0],b[0]),pose(a[1],b[1])]}});
  const con=K[id].map(parse),att=poses.map((_,i)=>patt((AT[id]||[])[i])),same2=(a,b)=>a.me===b.me&&a.L.join('')===b.L.join('');SIDE=new Map();let S=poses[0].f.map(make);if(PIN[id]!=null)for(const j of [].concat(PIN[id]))S[j].pin=1;let F=[],idx=[],st=0;
  att[0].forEach(t=>{if(t.loc)S[t.me][t.L[0]][t.L[1]].copy(localPoint(S[t.on],t.loc.clone()))});att[0].forEach(t=>{if(!t.loc){const c=caps(S[t.on]).find(c=>c.n===t.part);S[t.me][t.L[0]][t.L[1]].copy(c.a.clone().lerp(c.z,t.u)).add(V(0,0,-10).applyQuaternion(S[t.on].q))}});remember(S);TW=.012;solve(S,poses[0].f,con[0].map(c=>[c,1]),500,300,att[0].map(t=>[t,1]));TW=.1;solve(S,poses[0].f,con[0].map(c=>[c,1]),200,300,att[0].map(t=>[t,1]));TW=.22;F.push(S.map(copy));idx.push(0);remember(S);
  for(let k=1;k<poses.length;k++){const nx=st+1,via=poses[k].via,after=poses[k-1].via;for(let j=1;j<=N+(via?0:SET);j++){const e=Math.min(1,j/N),G=poses[k-1].f.map((p,i)=>mix(p,poses[k].f[i],e));const g0=poses[k-1].f.map((p,i)=>mix(p,poses[k].f[i],Math.min(1,(j-1)/N)));
      S.forEach((b,i)=>{const d=G[i].h.clone().sub(g0[i].h);b.h.add(d);const r=G[i].q.clone().multiply(g0[i].q.clone().invert());b.q.premultiply(r);b.J.forEach(v=>v.add(d));b.E.forEach((v,t)=>v.add(G[i].t[t].clone().sub(g0[i].t[t])))});
      const same=c=>con[nx].some(x=>x.a===c.a&&x.b===c.b);
      const C=[...con[st].map(c=>[c,same(c)?1:after?0:Math.max(0,1-e*2.5)]),...(via?[]:con[nx].filter(c=>!con[st].some(x=>x.a===c.a&&x.b===c.b)).map(c=>[c,Math.max(0,(e-.4)/.6)]))].filter(c=>c[1]>0);
      const sm=Math.min(1,e*1.4),AL=[...att[k].map(t=>{const o=att[k-1].find(x=>same2(x,t));if(!o)return [t,Math.min(1,e*1.6)];if(o.loc&&t.loc&&o.on===t.on)return [{...t,loc:o.loc.clone().lerp(t.loc,sm)},1];return e<.35?[o,1-e*2]:[t,Math.min(1,(e-.3)*2.5)]}),...att[k-1].filter(t=>!att[k].some(x=>same2(x,t))).map(t=>[t,Math.max(0,1-e*2.5)])].filter(x=>x[1]>0);solve(S,G,C,16,90,AL);F.push(S.map(copy));remember(S)}
    if(!via){st++;idx.push(F.length-1)}}
  // smooth over time, then clean up again
  for(let r=0;r<6;r++){const O=F.map(f=>f.map(copy));for(let i=1;i<F.length-1;i++)F[i].forEach((b,j)=>{const a=O[i-1][j],c=O[i+1][j],m=(v,x,y)=>v.multiplyScalar(.5).addScaledVector(x,.25).addScaledVector(y,.25);m(b.h,a.h,c.h);b.q.slerp(a.q.clone().slerp(c.q,.5),.5);b.sh.forEach((v,t)=>m(v,a.sh[t],c.sh[t]));b.E.forEach((v,t)=>m(v,a.E[t],c.E[t]));b.J.forEach((v,t)=>m(v,a.J[t],c.J[t]))});
    SIDE=new Map();remember(F[0]);F.forEach((f,i)=>{for(let n=0;n<60;n++){lens(f);hits(f);floor(f);if(n>3&&pen(f)[0]>-.35)break}remember(f)})}
  
  // keep fewer frames where little moves, and add solved in-between frames where a limb moves fast
  const move=(f,g)=>Math.max(...f.flatMap((b,j)=>[b.h.distanceTo(g[j].h),...b.E.map((v,t)=>v.distanceTo(g[j].E[t])),...b.J.map((v,t)=>v.distanceTo(g[j].J[t]))]));
  const half=(f,g)=>f.map((a,j)=>{const b=g[j],m=(x,y)=>x.clone().lerp(y,.5);return {pin:a.pin,sh:a.sh.map((v,t)=>m(v,b.sh[t])),h:m(a.h,b.h),q:a.q.clone().slerp(b.q,.5),s:(a.s+b.s)/2,E:a.E.map((v,t)=>m(v,b.E[t])),J:a.J.map((v,t)=>m(v,b.J[t]))}});
  const fill=(f,g,d)=>{if(d>4||move(f,g)<6)return [];const m=half(f,g);SIDE=new Map();remember(f);for(let n=0;n<120;n++){lens(m);hits(m);floor(m);if(n>3&&pen(m)[0]>-.3)break}return [...fill(f,m,d+1),m,...fill(m,g,d+1)]};
  const H=[F[0]],I=[0];let lastK=0;for(let i=1;i<F.length;i++){const key=idx.includes(i);if(key||i===F.length-1||move(F[i+1],H[H.length-1])>6.5||i-lastK>=8){H.push(...fill(H[H.length-1],F[i],0),F[i]);lastK=i;if(key)I.push(H.length-1)}}F=H;idx=I;if(warm){const c=idx[2];F=F.slice(c);idx=idx.slice(2).map(i=>i-c);con.splice(0,2);poses=poses.slice(2);att.splice(0,2)}
  // Stills without settings of their own get the same joint limits, spine and checks as a move.
  const settings=require('./moves/'+id).rig||{share:.35,spine:idx.map(()=>[[0,0,0],[0,0,0]])};
  if(settings){
    const steps=require('./moves/'+id).steps;
    refine(rig,F,idx,settings,con,steps.map(s=>s.approach==null?s:{...s,grips:s.approach}));
    if(settings.physics) await require('./anatomy').respond(rig,F,settings.physics);
    smooth(rig,F,idx,settings);
    sweepFrames(rig,F,idx);
    if(settings.finish){
      // base: leg holds that only the finish pass needs, before the hooks take over
      const holds=steps.filter(s=>!s.pose.startsWith('~')).map(s=>patt([s.grips,s.base].filter(Boolean).join(' ')));
      settings.finish(rig,F,idx,holds,require('./polish').lengths);
      sweepFrames(rig,F,idx);
      // Report errors on the completed hold, not the approach.
      steps.forEach((s,k)=>att[k]=patt(s.grips));
    }
    if(settings.hooks){require('./hooks').apply(rig,F,idx,settings.hooks,require('./polish').lengths,settings.soft);sweepFrames(rig,F,idx)}
  }
  const ps=F.map(pen),bad=ps.map((p,i)=>[i,+p[0].toFixed(1),p[1]]).sort((a,b)=>a[1]-b[1]).slice(0,3);let jump=0,len=0;F.forEach((f,i)=>f.forEach((b,j)=>{if(i)[...b.E,...b.J].forEach((v,t)=>jump=Math.max(jump,v.distanceTo([...F[i-1][j].E,...F[i-1][j].J][t])));b.J.forEach((v,t)=>{len=Math.max(len,Math.abs(v.distanceTo(anchor(b,t))-LEN[t]),Math.abs(v.distanceTo(b.E[t])-LEN[t]))})}));
  const cts=con.map((C,i)=>C.map(c=>{const S=F[idx[i]],X=pick(S[0],c.a);let p,g=0;if(!c.b){p=S[0].h.clone()}else if(c.b==='mat'){const x=X[0];p=(x.a.y<x.z.y?x.a:x.z).clone();g=p.y-x.r1;p.y=1}else{const o=best(X,pick(S[c.own?0:1],c.b));g=o.g;const n=o.m.v.length()||1;p=o.m.q.clone().addScaledVector(o.m.v,(o.y.r1+o.y.r2)/2/n)}return {a:c.a,b:c.b||'',o:c.own?1:0,p:p.toArray().map(Math.round),g:+g.toFixed(1)}}));
  const old=poses.filter(p=>!p.via).map(p=>pen(p.f.map(make))[0].toFixed(0)).join(' ');
  let mid=0,mi='';F.forEach((f,i)=>{if(i)for(const e of [.25,.5,.75]){const g=f.map((b,j)=>{const a=F[i-1][j],m=(x,y)=>x.clone().lerp(y,e);return {feet:a.feet?.map((v,i)=>m(v,b.feet[i]).normalize()),spine:a.spine?.clone().slerp(b.spine,e),sh:a.sh.map((v,t)=>m(v,b.sh[t])),h:m(a.h,b.h),q:a.q.clone().slerp(b.q,e),s:b.s,E:b.E.map((v,t)=>m(a.E[t],v)),J:b.J.map((v,t)=>m(a.J[t],v))}});const p=pen(g);if(p[0]<mid){mid=p[0];mi=i+p[1]}}});const ag=idx.map((x,q)=>{const ki=poses.map((p,i)=>i).filter(i=>!poses[i].via)[q];return att[ki].map(t=>{const S=F[x],v=S[t.me][t.L[0]][t.L[1]];let g;if(t.loc)g=localPoint(S[t.on],t.loc.clone()).distanceTo(v);else{const c=caps(S[t.on]).find(c=>c.n===t.part);g=c.a.clone().lerp(c.z,t.u).distanceTo(v)-c.r1-5.2}return [(q+1)+(t.me?'P':'Y')+t.L.join('')+'>'+t.part,+g.toFixed(0)]}).filter(x=>x[1]>4).map(x=>x.join(':')).join(' ')}).join(' | ');console.log('  grips off by',ag);console.log('  between frames',mid.toFixed(1),mi);console.log(id,'frames',F.length,'worst',JSON.stringify(bad),'before',old,'jump',jump.toFixed(0),'len',len.toFixed(1),'gaps',cts.flatMap((C,i)=>C.filter(c=>c.g>2).map(c=>i+1+c.a+'-'+c.b+':'+c.g)).join(' '));
  const buf=[];for(const f of F)for(const b of f){for(const v of [b.h,...b.J,...b.E,anchor(b,0),anchor(b,1)])buf.push(...v.toArray().map(x=>Math.round(x*40)));buf.push(...b.q.toArray().map(x=>Math.round(x*30000)),Math.round(b.s*1000))}
  out[id]={i:idx,c:cts.map(C=>C.map(({g,...c})=>c)),d:Buffer.from(new Int16Array(buf).buffer).toString('base64')};
  // Optional ankle tracks are unit vectors in world space, two per body.
  if(F[0][0].feet)out[id].feet=F.flatMap(pair=>pair.flatMap(b=>b.feet.flatMap(
    v=>v.toArray().map(x=>Math.round(x*30000)))));
  if(settings?.palm)out[id].palm=settings.palm;
  if(settings) out[id].pressure=require("./dynamics").pressure(rig,F,idx);
  if(settings) out[id].spine=F.flatMap(pair=>pair.flatMap(b=>b.spine.toArray().map(x=>Math.round(x*30000))));
}
// Validate the packed data the player will actually read before replacing
// poses.js. Existing moves are inspected separately and never rebuilt here.
const {audit,violations}=require('./validate');
for(const [id,clip] of Object.entries(out)){
  if(!clip.spine) continue;
  const failures=violations(audit(id,clip,10));
  if(failures.length && process.argv.includes('--review')){
    console.warn('Review diagnostics',...failures);
    if(process.env.POSES_OUT||!failures.some(f=>/ (overlap|swept|jump|self|floor|floorLock) /.test(f))) continue;
  }
  if(failures.length) throw Error(failures.join('\n'));
}
const w={};new Function('window',fs.readFileSync(OUT,'utf8'))(w);const merged={...w.POSES,...out};
fs.writeFileSync(OUT,'// Baked 3D poses: solved frames for each move, plus the contacts to light up at each step.\nwindow.POSES={\n'+Object.entries(merged).map(([k,v])=>k+':'+JSON.stringify(v)).join(',\n')+'\n};\n');
}
