// 3D player. Owned by the animation side; index.html only uses these names:
//   A          the animated moves, by id
//   anim(id)   markup for a move's player ('' if it isn't animated)
//   openAnim   show 3D in a player box, mountAll shows the drill card's
//   calm       true when the viewer prefers less motion
// A box takes data-anim="b4" for a move, or data-still="b4:0:1" for one pose
// (move, step, 1 to swap you and your partner). data-once plays a move a single
// time and then fires a "played" event.
// Free flow: W.flow(box, ref) opens one endless scene, W.go(list) plays a list of
// Study: W.study(box, id, pins) holds a move still. W.seek(frame, ms) moves through
// it, W.focus(parts) flies the camera to body parts, W.loop(a, b) repeats a stretch.
// (W.snap() and W.adopt(s) carry the same pose and camera from one box to another)
// {link:'a>b', to:'b9:0:0'} (move to a pose) and {clip:'b9', end:3} (play a move)
// from wherever the bodies are. It fires "flow" events: step, land, idle.
// 3D moves live in poses.js: solved frames where the bodies rest against each other, and the contacts to light up.
const A=window.POSES||{};
// in the tree, stop here instead of the last step when that step is a counter or lands somewhere else
const STOP={b9:3,b16:3,b22:3,b24:3};
const SVIEW={b16:[-1.7,.6],b15:[-1.2,.6],kob:[-.25,.3]};
// starting camera (turn, height) for moves that are blocked from the usual side
const VIEW={b10:[2.38,.5],b4:[-1.7,.6],b16:[-1.7,.6],b18:[-1.7,.6],b20:[-1.7,.6]};
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const anim=id=>A[id]?`<div class="anim" data-anim="${id}"><div class="stage"><button data-load>Show in 3D</button></div><div class="ctl"><button data-p="-1" aria-label="Previous step">Back</button><button data-p="0">Pause</button><button data-p="1" aria-label="Next step">Next</button></div><div class="ctl"><button data-cam="side">Side</button><button data-cam="top">Above</button><button data-fade aria-pressed="false">X-ray</button></div>${A[id].pressure?'<button style="width:100%;margin-top:8px" data-force aria-pressed="false">Show pressure</button><p class="soft" data-key hidden>Estimated contact load · Cyan to orange shows increasing pressure. Arrows show force from blue on red.</p>':''}<p class="soft">Drag sideways to spin. Yellow lights up the contact that matters at each step.</p></div>`:'';

let W=null; // one shared 3D stage, moved to whichever animation is open
const world=()=>{if(W)return W;const T=window.THREE;if(!T)return null;
  const V=(x,y,z)=>new T.Vector3(x,y,z),UP=V(0,1,0);
  let ren;try{ren=new T.WebGLRenderer({antialias:true,alpha:true})}catch{return null}
  ren.setPixelRatio(Math.min(devicePixelRatio||1,2));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.outputEncoding=T.sRGBEncoding;
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1.3,10,2000);
  sc.add(new T.HemisphereLight(0xffffff,0x5a6684,.5));const sun=new T.DirectionalLight(0xffffff,.62);sun.position.set(120,320,200);sun.target.position.set(200,0,0);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.radius=4;sun.shadow.bias=-.002;Object.assign(sun.shadow.camera,{left:-220,right:220,top:220,bottom:-220,near:50,far:800});sc.add(sun,sun.target);
  const mat=(c,o)=>new T.MeshStandardMaterial({color:c,roughness:.8,...o});
  const floor=new T.Mesh(new T.BoxGeometry(480,8,300),mat(0xa9bad8));floor.position.set(205,-4,0);floor.receiveShadow=true;const ground=new T.Group(),lines=[];ground.add(floor);sc.add(ground);
  for(const x of [85,205,325]){const l=new T.Mesh(new T.BoxGeometry(1.2,.3,300),mat(0xe8eef9));l.position.set(x,.1,0);sc.add(l);lines.push(l)}
  const body=(c,dark,hair)=>{const g=new T.Group(),M={gi:mat(c),dk:mat(dark),sk:mat(0xd08c60),hr:mat(hair),bt:mat(0xffffff),bk:mat(0x14161a)},
      add=(geo,m,p,s,par=trunk)=>{const o=new T.Mesh(geo,m);if(p)o.position.set(...p);if(s)o.scale.set(...s);o.castShadow=true;o.receiveShadow=true;par.add(o);return o};
    const trunk=new T.Group();g.add(trunk);
    // local axes: x = their right, y = head, z = their back
    add(new T.SphereGeometry(1,24,16),M.gi,[0,3,0],[15.5,12,11.5]);
    const waist=add(new T.CylinderGeometry(15.5,13.5,34,24),M.gi,[0,23,0],[1,1,.72]);
    add(new T.SphereGeometry(1,24,16),M.gi,[0,42,0],[18,14,11.5]);
    add(new T.TorusGeometry(14.8,2.1,8,28).rotateX(Math.PI/2),M.bt,[0,11,0],[1,1,.72]);
    add(new T.BoxGeometry(6,5,4),M.bt,[0,11,-11.4]);
    for(const k of [-1,1]){const l=add(new T.BoxGeometry(3.4,36,1.6),M.dk,[k*4.4,31,-11.6]);l.rotation.z=-k*.24;const e=add(new T.CylinderGeometry(1.8,1.8,14,8),M.bt,[k*3,5,-11.2]);e.rotation.z=k*.35}
    add(new T.CylinderGeometry(5,6,14,14),M.sk,[0,58,0]);add(new T.SphereGeometry(1,24,18),M.sk,[0,73,-.5],[9.6,12,10.8]);
    add(new T.SphereGeometry(1,24,18,0,Math.PI*2,0,Math.PI*.55),M.hr,[0,74.5,1.4],[10.3,12.4,11]).rotation.x=.45;
    add(new T.ConeGeometry(1.9,4.5,10),M.sk,[0,72,-11.6]).rotation.x=-.35;
    for(const k of [-1,1]){add(new T.SphereGeometry(1.25,10,8),M.bk,[k*3.6,75,-10]);add(new T.SphereGeometry(2.3,10,8),M.sk,[k*9.6,73,0])}
    const seg=(r1,r2,m)=>{const o=add(new T.CylinderGeometry(r2,r1,1,16),m,null,null,g);return o},ball=(r,m)=>add(new T.SphereGeometry(r,16,12),m,null,null,g);
    const limb=(a,b,c2,leg)=>({u:seg(a,b,M.gi),l:seg(b,c2,M.gi),j:ball(b,M.gi),t:ball(a,M.gi),c:seg(c2+.7,c2+.7,M.dk),e:leg?ball(1,M.sk):ball(5,M.sk),leg});
    const R=[limb(7.2,5.8,5,0),limb(7.2,5.8,5,0),limb(10,7.6,5.8,1),limb(10,7.6,5.8,1)];sc.add(g);
    const all=[...Object.values(M)],own=(list)=>{const c={};for(const o of list){const k=o.material.uuid;o.material=c[k]||(c[k]=o.material.clone());if(!all.includes(o.material))all.push(o.material)}return Object.values(c)};
    const kids=trunk.children,at=(lo,hi)=>kids.filter(o=>o.position.y>=lo&&o.position.y<hi),part={W:own(at(-5,20)),C:own(at(20,50)),N:own(at(50,65)),H:own(at(65,99))};
    ['Ru','Lu','Rt','Lt'].forEach((n,i)=>{const L=R[i];part[n]=own([L.u,L.t]);part[n[0]+(i>1?'s':'f')]=own([L.l,L.j,L.c]);part[n[0]+(i>1?'k':'h')]=own([L.e])});
    // Keep the pelvis and belt on the root. The upper gi and head pivot
    // together, and the waist cylinder bridges their two orientations.
    const upper=new T.Group();
    upper.position.y=23;
    for(const mesh of [...kids]) if(mesh.position.y>23){
      upper.add(mesh);
      mesh.position.y-=23;
    }
    trunk.add(upper);
    return {g,trunk,upper,waist,R,all,part}};
  const you=body(0x1746c4,0x0a2566,0x3a2618),them=body(0xc01020,0x5c0610,0x17171a);
  const lay=(o,a,b)=>{const d=b.clone().sub(a),n=d.length()||1;o.position.copy(a).addScaledVector(d,.5);o.scale.set(1,n,1);o.quaternion.setFromUnitVectors(UP,d.divideScalar(n))};
  const setLimb=(L,a,k,e,s,pole)=>{const u=e.clone().sub(a).normalize(),p=pole(u);p.addScaledVector(u,-p.dot(u)).normalize();
    L.t.position.copy(a);lay(L.u,a,k);lay(L.l,k,e);L.j.position.copy(k);const w=e.clone().sub(k).normalize();lay(L.c,e.clone().addScaledVector(w,-4),e);
    if(L.leg){const toe=p.clone().addScaledVector(w,-p.dot(w)).normalize();if(L.hook){const d=L.hook.clone();d.addScaledVector(w,-d.dot(w)).normalize();toe.lerp(d,L.hk).normalize()}const low=Math.min(1,Math.max(-1,(4.3-e.y)/11));
      if(toe.y<low) toe.setY(0).setLength(Math.sqrt(1-low*low)).setY(low);
      L.e.position.copy(e).addScaledVector(toe,5);L.e.scale.set(4.6,4.4,10);L.e.quaternion.setFromUnitVectors(V(0,0,1),toe)}else L.e.position.copy(e).addScaledVector(w,3)};
  const place=(b,p)=>{const hk=p.s>2.5?Math.min(1,(p.s-1.4)/10):0,sp=p.s>2.5?1.4:p.s;b.R.forEach(L=>{L.hk=hk;L.hook=hk?V(0,-1,-.35).applyQuaternion(p.q):null});const q=p.q,h=p.v[0],rt=V(1,0,0).applyQuaternion(q),at=(x,y,z)=>V(x,y,z).applyQuaternion(q).add(h);b.trunk.position.copy(h);b.trunk.quaternion.copy(q);
    const bend=b.upper.quaternion;
    if(p.spine) bend.copy(p.spine); else bend.identity();
    const top=V(0,17,0).applyQuaternion(bend),bottom=V(0,-17,0);
    b.waist.position.copy(top).lerp(bottom,.5).addScaledVector(UP,23);
    const axis=top.sub(bottom);
    b.waist.scale.y=axis.length()/34;
    b.waist.quaternion.identity().slerp(bend,.5);
    const upperRight=V(1,0,0).applyQuaternion(bend).applyQuaternion(q);
    [1,-1].forEach((k,i)=>{setLimb(b.R[i],p.v[9+i],p.v[1+i],p.v[5+i],0,u=>upperRight.clone().cross(u).negate().addScaledVector(upperRight,k*.55).add(V(0,-.25,0)));
      setLimb(b.R[2+i],at(k*8.5,0,0),p.v[3+i],p.v[7+i],0,u=>rt.clone().cross(u).addScaledVector(rt,k*sp))});b.head=V(0,50,0).applyQuaternion(bend).addScaledVector(UP,23).applyQuaternion(q).add(h)};
  // unpack a move: per body 11 points (hip, 2 elbows, 2 knees, 2 hands, 2 feet, 2 shoulders), a rotation and the knee spread
  const cache={},load=id=>cache[id]||(cache[id]=(()=>{const m=A[id]||{d:LINKS[id],i:[],c:[]},b=Uint8Array.from(atob(m.d),c=>c.charCodeAt(0)),n=new Int16Array(b.buffer),F=[];
    for(let i=0;i<n.length;i+=76)F.push([0,38].map(o=>{const a=n.subarray(i+o,i+o+38);return {v:Array.from({length:11},(_,k)=>V(a[k*3]/40,a[k*3+1]/40,a[k*3+2]/40)),q:new T.Quaternion(a[33],a[34],a[35],a[36]).normalize(),s:a[37]/1000}}));
    if(m.spine) F.forEach((pair,k)=>pair.forEach((p,j)=>{
      p.spine=new T.Quaternion().fromArray(m.spine,8*k+4*j).normalize();
    }));
    if(m.pressure){
      const data=new Int16Array(Uint8Array.from(atob(m.pressure),x=>x.charCodeAt(0)).buffer);
      F.forEach(([p],k)=>p.loads=[0,1,2].map(j=>{
        const offset=k*21+j*7;
        return {pos:new T.Vector3().fromArray(data,offset).divideScalar(40),
          dir:new T.Vector3().fromArray(data,offset+3).normalize(),load:data[offset+6]/1000};
      }));
    }
    return {F,at:m.i,c:m.c}})());
  const mixLoad=(a,b,t)=>{
    if(!a.load || !b.load || a.pos.distanceTo(b.pos)>26 || a.dir.dot(b.dir)<0){
      const c=t<.5?a:b;
      return {...c,load:c.load*Math.abs(2*t-1)};
    }
    return {pos:a.pos.clone().lerp(b.pos,t),dir:a.dir.clone().lerp(b.dir,t).normalize(),load:a.load+(b.load-a.load)*t};
  };
  const mix=(a,b,e)=>({loads:b.loads&&a.loads?.map((v,i)=>mixLoad(v,b.loads[i],e)),spine:a.spine?.clone().slerp(b.spine,e),v:a.v.map((x,i)=>x.clone().lerp(b.v[i],e)),q:a.q.clone().slerp(b.q,e),s:a.s+(b.s-a.s)*e});
  // contact glow
  const dot=document.createElement('canvas');dot.width=dot.height=128;{const c=dot.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,235,1)');g.addColorStop(.22,'rgba(255,226,60,.95)');g.addColorStop(.5,'rgba(255,190,0,.38)');g.addColorStop(1,'rgba(255,180,0,0)');c.fillStyle=g;c.fillRect(0,0,128,128)}
  const tex=new T.CanvasTexture(dot),halos=[0,1,2,3].map(()=>{const h=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,opacity:0,depthTest:false,depthWrite:false}));h.renderOrder=9;h.visible=false;sc.add(h);return h});
  const GLOW=new T.Color(0xffc400);let lit=0,litOn=false;
  const parts=c=>[[you,c.a],[c.o?you:them,c.b]].flatMap(([b,n])=>b.part[n]||[]);
  const dim=()=>{for(const b of [you,them])for(const m of b.all){m.emissive.set(0);m.emissiveIntensity=0;if(m.userData.c)m.color.copy(m.userData.c)}halos.forEach(h=>h.visible=false);dirty=true};
  document.addEventListener('played',e=>{const t=e.target.parentElement.querySelector('#then');if(t)t.classList.add('ready')});
  const flash=()=>{dim();lit=performance.now();litOn=true};
  const glow=now=>{if(!litOn)return;const t=(now-lit)/1000,END=1.9;if(t>END||path.length){litOn=false;dim();return}
    const k=calm.matches?1:Math.min(1,t/.18)*Math.min(1,(END-t)/.5)*(.82+.18*Math.cos(t*9));
    cons[cur].forEach((c,i)=>{for(const m of parts(c)){m.color.copy(m.userData.c||(m.userData.c=m.color.clone())).lerp(GLOW,.75*k);m.emissive.copy(GLOW);m.emissiveIntensity=.28*k}const h=halos[i];if(h){h.visible=true;h.position.set(...c.p);h.scale.setScalar(dist*.07*(.85+.15*k));h.material.opacity=k}});dirty=true};
  const wrap=document.createElement('div');wrap.className='gl';const cv=ren.domElement;cv.setAttribute('role','img');cv.setAttribute('aria-label','3D animation of the steps below. Arrow keys turn it.');cv.tabIndex=0;
  const tags=['You','Partner'].map(t=>{const e=document.createElement('span');e.textContent=t;wrap.append(e);return e});wrap.prepend(cv);
  let az=.5,el=.36,box=null,S=[],li=[],cur=0,path=[],cons=[],mv=null,swap=false,once=false,shownPose=null,t0=0,run=true,dirty=true,cx=200,cy=42,cz=0,dist=430,goal=null;
  let forces=false;
  const loadCanvas=document.createElement('canvas');
  loadCanvas.width=loadCanvas.height=96;
  const ctx=loadCanvas.getContext('2d'),gradient=ctx.createRadialGradient(48,48,0,48,48,48);
  gradient.addColorStop(0,'white');
  gradient.addColorStop(.36,'rgba(255,255,255,.84)');
  gradient.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,96,96);
  const pressureMap=new T.CanvasTexture(loadCanvas);
  const zones=[0,1,2].map(()=>{
    const marker=new T.Sprite(new T.SpriteMaterial({map:pressureMap,transparent:true,depthTest:false,depthWrite:false}));
    const arrow=new T.ArrowHelper(UP,V(0,0,0),20,0xffffff);
    for(const m of [arrow.line,arrow.cone]){
      m.material.depthTest=false;m.material.depthWrite=false;m.material.transparent=true;m.renderOrder=13;
    }
    marker.renderOrder=12;
    marker.visible=arrow.visible=false;
    sc.add(marker,arrow);
    return {marker,arrow};
  });
  const showLoads=()=>{
    zones.forEach(({marker,arrow},i)=>{
      const c=shownPose?.[0].loads?.[i];
      marker.visible=arrow.visible=!!(forces&&c&&c.load>.025);
      if(!marker.visible)return;
      const size=21+27*c.load;
      const color=new T.Color(0x00edff).lerp(new T.Color(0xff5100),c.load);
      marker.material.color.copy(color);
      marker.material.opacity=.9;
      marker.scale.set(size,size,1);
      marker.position.copy(c.pos);
      arrow.position.copy(c.pos);
      arrow.setDirection(c.dir);
      arrow.setLength(size,10,8);
      arrow.setColor(color);
    });
    dirty=true;
  };
  const put=f=>{shownPose=f;showLoads();place(you,f[swap?1:0]);place(them,f[swap?0:1]);dirty=true};
  const fin=()=>once&&STOP[box.dataset.anim]!=null?STOP[box.dataset.anim]:S.length-1;
  const btn=()=>box.querySelector('[data-p="0"]');
  const mark=()=>{[...li].forEach((e,j)=>e.classList.toggle('on',j===cur));const p=btn();if(p)p.textContent=run?'Pause':'Play'};
  const stepTo=n=>{const m=S.length,cut=n>=m||n<0||calm.matches;n=(n+m)%m;t0=performance.now();litOn=false;dim();
    if(cut){path=[];put(S[n]);flash()}else{const a=mv.at[cur],b=mv.at[n],F=mv.F.slice(Math.min(a,b),Math.max(a,b)+1);if(b<a)F.reverse();F[0]=shownPose;path=F}cur=n;mark();if(cut)flash()};
  const render=()=>{const w=wrap.clientWidth,h=wrap.clientHeight;if(!w)return;const z=ren.getSize(new T.Vector2());if(z.x!==w||z.y!==h){ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
    const d=dist*Math.max(1,(FL.on||ST.on?.95:1.25)/cam.aspect);cam.position.set(cx+d*Math.sin(az)*Math.cos(el),cy+d*Math.sin(el),cz+d*Math.cos(az)*Math.cos(el));cam.up.set(0,1,0);cam.lookAt(cx,cy-(FL.on?16:0),cz);ren.render(sc,cam);if(ST.on)ST.pins.forEach(({el,at})=>{const v=spots(at).project(cam);el.style.transform=`translate(${Math.max(20,Math.min(w-20,(v.x+1)/2*w))}px,${Math.max(20,Math.min(h-20,(1-v.y)/2*h))}px) translate(-50%,-50%)`});
    if(ST.on&&ST.draw)ST.draw(ST.marks.map(m=>{const c=spots(m.at),[t,k]=(m.to||'-').split(':'),d=t==='up'?V(0,1,0):t==='down'?V(0,-1,0):k?spot(k).sub(c).multiplyScalar(t==='from'?-1:1):V(0,0,0),n=d.length();if(n)d.multiplyScalar(46/n);const a=t==='down'?c.clone().sub(d):c,b=a.clone().add(d);return [a,b,c].flatMap(v=>{v=v.clone().project(cam);return [(v.x+1)/2*w,(1-v.y)/2*h]})}),w,h);
    const q=[you,them].map(b=>{const v=b.head.clone().project(cam);return {x:(v.x+1)/2*w,y:(1-v.y)/2*h}}),near=Math.abs(q[0].x-q[1].x)<58&&Math.abs(q[0].y-q[1].y)<34,l=q[0].x<=q[1].x?0:1;
    q.forEach((p,i)=>{let x=p.x+(near?(i===l?-34:34):0),y=p.y-(near?26:30);tags[i].style.transform=`translate(${Math.max(26,Math.min(w-30,x))}px,${Math.max(4,y)}px) translate(-50%,-50%)`})};
  // ---- free flow
  const FL={on:false,q:[],seg:null,rate:1,last:0};
  const say=(type,x)=>box.dispatchEvent(new CustomEvent('flow',{bubbles:true,detail:{type,...x}}));
  const poseOf=ref=>{const [id,i,sw]=ref.split(':'),m=load(id),f=m.F[m.at[Math.min(+i,m.at.length-1)]];return sw==='1'?[f[1],f[0]]:f};
  const KP=[0,3,4,7,8,9,10],pointsOf=f=>f.flatMap(p=>KP.map(k=>p.v[k]));
  // turn and slide b on the mat so it lines up with a
  const fit=(a,b)=>{const P=pointsOf(a),Q=pointsOf(b),mid=X=>X.reduce((t,v)=>t.add(v),V(0,0,0)).divideScalar(X.length),p=mid(P),q=mid(Q);let c=0,x=0;P.forEach((u,i)=>{const ax=u.x-p.x,az=u.z-p.z,bx=Q[i].x-q.x,bz=Q[i].z-q.z;c+=ax*bx+az*bz;x+=ax*bz-az*bx});
    const R=new T.Quaternion().setFromAxisAngle(UP,Math.atan2(x,c));p.y=q.y=0;return {R,t:p.sub(q.applyQuaternion(R))}};
  const shift=(f,X)=>f.map(p=>({...p,v:p.v.map(v=>v.clone().applyQuaternion(X.R).add(X.t)),q:X.R.clone().multiply(p.q)}));
  const flat=f=>f.map(p=>p.spine?p:{...p,spine:new T.Quaternion()});
  const apart=(a,b)=>{const P=pointsOf(a),Q=pointsOf(b);return Math.sqrt(P.reduce((t,v,i)=>t+v.distanceToSquared(Q[i]),0)/P.length)};
  const expand=it=>{const out=[];
    if(it.clip){const m=load(it.clip),end=Math.min(it.end??9,m.at.length-1),X=fit(shownPose,m.F[0]);
      for(let i=0;i<=end;i++){const f=i?m.F.slice(m.at[i-1],m.at[i]+1).map(g=>shift(g,X)):[m.F[0]].map(g=>shift(g,X));out.push({f,ms:i?Math.max(850,Math.min(2200,f.length*42)):450,step:i,id:it.clip,cons:m.c[i].map(c=>({...c,p:V(...c.p).applyQuaternion(X.R).add(X.t).toArray()})),hold:650})}}
    else{const L=window.LINKS?.[it.link];if(L){const F=load(it.link).F,X=fit(shownPose,F[0]);out.push({f:F.map(g=>shift(g,X)),ms:1500})}
      out.push({to:it.to,ms:420});}
    if(it.land)out[out.length-1].land=it.land;return out};
  const begin=now=>{while(!FL.seg&&FL.q.length){const n=FL.q.shift();if(!n.ms){FL.q.unshift(...expand(n));continue}
      const s=FL.seg=n;if(s.to)s.f=[shift(poseOf(s.to),fit(shownPose,poseOf(s.to)))];
      const gap=apart(shownPose,s.f[0]);if(gap>.5||s.f.length===1)s.f=[shownPose,...s.f];s.lead=s.f.length>2&&gap>4?Math.min(500,gap*18):0;s.f=s.f.some(g=>g.some(p=>p.spine))?s.f.map(flat):s.f;s.t=0;litOn=false;dim();if(s.id)say('step',{id:s.id,step:s.step})}};
  const flowTick=now=>{const dt=Math.min(60,now-FL.last)*FL.rate;FL.last=now;if(!FL.seg&&FL.q.length)begin(now);const s=FL.seg;
    if(s){s.t+=dt;const n=s.f.length-1,total=s.lead+s.ms;
      if(!s.done){let x;if(calm.matches)x=n;else if(s.lead&&s.t<s.lead){const u=s.t/s.lead;x=u*u*(3-2*u)}else{const u=Math.min(1,(s.t-s.lead)/s.ms),e=u*u*(3-2*u);x=s.lead?1+e*(n-1):e*n}
        const k=Math.min(n-1,Math.floor(x));put(s.f[k].map((p,i)=>mix(p,s.f[k+1][i],x-k)));
        if(x>=n){put(s.f[n]);s.done=true;if(s.cons){cons=[s.cons];cur=0;path=[];flash()}if(s.land)say('land',{at:s.land})}}
      if(s.done&&s.t>=total+(s.hold||0)){FL.seg=null;if(!FL.q.length)say('idle')}}
    const H=shownPose.map(p=>p.v[0]),hx=(H[0].x+H[1].x)/2,hz=(H[0].z+H[1].z)/2,top=Math.max(...shownPose.map(p=>p.v[0].y+V(0,85,0).applyQuaternion(p.q).y)),k=1-Math.pow(.004,dt/1000),was=cx+cy+cz+dist;
    cx+=(hx-cx)*k;cz+=(hz-cz)*k;cy+=(Math.max(34,top*.45)-cy)*k;dist+=(Math.max(360,top*1.9+190)-dist)*k;
    ground.position.set(cx-615,0,cz);sun.position.set(cx-80,320,cz+200);sun.target.position.set(cx,0,cz);lines.forEach((l,i)=>{l.position.x=Math.round(cx/120)*120+(i-1)*120;l.position.z=cz});if(Math.abs(cx+cy+cz+dist-was)>.02)dirty=true};
  // ---- study: one move, frame by frame, with the camera on a detail
  const ST={marks:[],draw:null,on:false,x:0,go:null,loop:null,foc:null,pins:[],last:0,view:null,rate:1};
  const spot=code=>{const b=code[0]==='p'?1:0,k=b?code.slice(1):code,p=shownPose[b],v=p.v,q=p.q,up=y=>V(0,y,0).applyQuaternion(q).add(v[0]),mid=(a,c)=>a.clone().lerp(c,.5),i=k[0]==='L'?1:0;
    const at={h:()=>v[5+i],k:()=>v[7+i],e:()=>v[1+i],n:()=>v[3+i],f:()=>mid(v[1+i],v[5+i]),u:()=>mid(v[9+i],v[1+i]),t:()=>mid(v[0],v[3+i]),s:()=>mid(v[3+i],v[7+i])};
    return k.length===2?at[k[1]]().clone():k==='W'?up(5):k==='C'?up(38):k==='N'?up(56):up(73)};
  const spots=c=>c.map(spot).reduce((a,v)=>a.add(v),V(0,0,0)).divideScalar(c.length);
  const litParts=c=>c.flatMap(k=>{const b=k[0]==='p'?them:you,n=k.replace('p','');return b.part[n]||b.part[n[0]+(n[1]==='e'?'f':'s')]||[]});
  // look for the nearest camera angle where nothing hides the spot
  const ray=new T.Raycaster(),clearView=p=>{you.g.updateMatrixWorld(true);them.g.updateMatrixWorld(true);let best=null;for(let i=0;i<12;i++)for(const e of [.35,.85,.08]){const a=az+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/6,d=V(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));ray.set(p.clone().addScaledVector(d,300),d.clone().negate());const h=ray.intersectObjects([you.g,them.g],true)[0],hid=h?Math.max(0,300-h.distance-16):0,s=hid*.05+Math.ceil(i/2)*.16+Math.abs(e-.35)*.3;if(!best||s<best.s)best={s,a,e}}return best};
  const studyTick=now=>{const dt=Math.min(60,now-ST.last);ST.last=now;const F=mv.F,n=F.length-1;
    if(ST.go){const g=ST.go;g.t+=dt;const u=calm.matches?1:Math.min(1,g.t/g.ms),e=u*u*(3-2*u);ST.x=g.a+(g.b-g.a)*e;if(u>=1)ST.go=null;ST.dirty=true;box.dispatchEvent(new CustomEvent('study',{bubbles:true,detail:{x:ST.x}}))}
    else if(ST.loop){const l=ST.loop;l.t+=dt;const T1=Math.max(1700,(l.b-l.a)*85),t=l.t%(T1+1300),u=Math.max(0,Math.min(1,(t-500)/T1)),e=u*u*(3-2*u);ST.x=l.a+(l.b-l.a)*e;ST.dirty=true;box.dispatchEvent(new CustomEvent('study',{bubbles:true,detail:{x:ST.x,loop:1}}))}
    if(ST.dirty){const k=Math.min(n-1,Math.floor(ST.x));put(F[k].map((p,i)=>mix(p,F[k+1][i],ST.x-k)));ST.dirty=false}
    const c=ST.foc,H=shownPose.map(p=>p.v[0]),p=c?spots(c):V((H[0].x+H[1].x)/2,Math.max(34,Math.max(...shownPose.map(p=>spotTop(p)))*.45),(H[0].z+H[1].z)/2),D=c?205:ST.wide,k=calm.matches?1:1-Math.pow(.0022,dt/1000),was=cx+cy+cz+dist+az+el;
    cx+=(p.x-cx)*k;cy+=(p.y-cy)*k;cz+=(p.z-cz)*k;dist+=(D-dist)*k;if(ST.view){az+=(ST.view.a-az)*k;el+=(ST.view.e-el)*k;if(Math.abs(ST.view.a-az)+Math.abs(ST.view.e-el)<.01)ST.view=null}
    if(Math.abs(cx+cy+cz+dist+az+el-was)>.01)dirty=true;
    if(c){const g=.62+.38*Math.sin(now/260);for(const m of litParts(c)){m.color.copy(m.userData.c||(m.userData.c=m.color.clone())).lerp(GLOW,.5*g+.15);m.emissive.copy(GLOW);m.emissiveIntensity=.22*g}dirty=true}};
  const spotTop=p=>p.v[0].y+V(0,85,0).applyQuaternion(p.q).y;
  const tick=now=>{requestAnimationFrame(tick);if(!box||!box.isConnected||!box.offsetParent){t0=now;FL.last=ST.last=now;return}
    if(ST.on)studyTick(now);
    else if(FL.on)flowTick(now);
    else if(path.length>1){const n=path.length-1,u=Math.min(1,(now-t0)/Math.max(900,Math.min(1900,n*42))),x=u*u*(3-2*u)*n,k=Math.min(n-1,Math.floor(x));put(path[k].map((p,i)=>mix(p,path[k+1][i],x-k)));if(u>=1){put(path[n]);path=[];t0=now;flash()}}
    else if(run&&now-t0>(cur===fin()?(once?1200:3000):2200)){if(once&&cur===fin()){run=false;mark();box.dispatchEvent(new CustomEvent('played',{bubbles:true}))}else stepTo(cur+1)}
    glow(now);
    if(goal){az+=(goal[0]-az)*.18;el+=(goal[1]-el)*.18;dirty=true;if(Math.abs(goal[0]-az)+Math.abs(goal[1]-el)<.004)goal=null}
    if(dirty||ren.getSize(new T.Vector2()).x!==wrap.clientWidth){dirty=false;render()}};
  let drag=null;cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];goal=null;cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!drag)return;ST.view=null;az-=(e.clientX-drag[0])*.011;el=Math.max(.05,Math.min(1.5,el+(e.clientY-drag[1])*.008));drag=[e.clientX,e.clientY];dirty=true});
  for(const n of ['pointerup','pointercancel'])cv.addEventListener(n,()=>drag=null);
  cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,.15],ArrowDown:[0,-.15]}[e.key];if(!k)return;e.preventDefault();az+=k[0];el=Math.max(.05,Math.min(1.5,el+k[1]));dirty=true});
  requestAnimationFrame(tick);
  return W={
    study(b,id){b.dataset.anim=id;if(box===b){box=null;b.querySelector('.stage').classList.remove('live')}this.open(b);ST.on=true;run=false;path=[];litOn=false;dim();ST.x=0;ST.go=ST.loop=ST.foc=ST.view=null;ST.pins=[];ST.draw=null;ST.wide=dist*1.04;ST.last=performance.now();return mv.at},
    pins(l){ST.pins=l;dirty=true},
    // force arrows: [{at:[parts], to:'up'|'down'|'to:PART'|'from:PART'}], draw gets screen points [from, to, part] for each
    marks(l,draw){ST.marks=l;ST.draw=draw;dirty=true},seek(x,ms){if(ms){ST.go={a:ST.x,b:x,ms,t:0};ST.loop=null}else{ST.go=ST.loop=null;ST.x=x;ST.dirty=true}},
    loop(a,b){ST.go=null;ST.loop=b>a?{a,b,t:0}:null},
    focus(c){dim();ST.foc=c;if(c)ST.view=clearView(spots(c));dirty=true},
    // the exact pose and camera on screen, to carry into another box
    snap:()=>({f:(swap?[shownPose[1],shownPose[0]]:shownPose),az,el,cx,cy,cz,dist,flowing:FL.on}),
    adopt(s){swap=false;put(s.f);S=[s.f];cons=[[]];cur=0;path=[];run=false;({az,el,cx,cy,cz,dist}=s);if(s.flowing){ground.position.set(cx-615,0,cz);ground.scale.set(3,1,3);sun.position.set(cx-80,320,cz+200);sun.target.position.set(cx,0,cz);lines.forEach((l,i)=>{l.scale.z=3;l.position.set(Math.round(cx/120)*120+(i-1)*120,.1,cz)})}render()},
    flow(b,ref,snap){this.open(b);FL.on=true;FL.q=[];FL.seg=null;FL.last=performance.now();swap=false;run=false;path=[];S=[poseOf(ref)];cons=[[]];cur=0;put(S[0]);lines.forEach(l=>l.scale.z=3);ground.scale.set(3,1,3);ground.position.set(cx-615,0,cz);if(snap){this.adopt(snap);if(apart(snap.f,shift(poseOf(ref),fit(snap.f,poseOf(ref))))>1)FL.q.push({to:ref})}render()},
    go(list){FL.q.push(...list)},stop(){FL.q=[];if(FL.seg)FL.seg.hold=0},rate(r){FL.rate=r},busy:()=>!!(FL.seg||FL.q.length),
    open(b){if(box===b)return;ST.on=false;ST.foc=null;dim();FL.on=false;FL.q=[];FL.seg=null;cz=0;ground.position.set(0,0,0);ground.scale.set(1,1,1);sun.position.set(120,320,200);sun.target.position.set(200,0,0);lines.forEach((l,i)=>{l.scale.z=1;l.position.set(85+i*120,.1,0)});box?.querySelector('.stage')?.classList.remove('live');if(box)[...li].forEach(e=>e.classList.remove('on'));
      box=b;const st=b.querySelector('.stage');st.append(wrap);st.classList.add('live');li=b.parentElement.querySelector('ol')?.children||[];
      const still=b.dataset.still?.split(':');swap=still?.[2]==='1';once='once' in b.dataset;mv=load(still?still[0]:b.dataset.anim);cons=mv.c;S=mv.at.map(i=>mv.F[i]);if(still){S=[S[+still[1]]||S[S.length-1]];cons=[[]]}
      const pts=S.flatMap(s=>s.flatMap(p=>[p.v[0],p.v[0].clone().add(V(0,62,0).applyQuaternion(p.spine||new T.Quaternion()).addScaledVector(UP,23).applyQuaternion(p.q)),p.v[7],p.v[8]])),xs=pts.map(p=>p.x),top=Math.max(...pts.map(p=>p.y)),lo=Math.min(...xs),hi=Math.max(...xs);cx=(lo+hi)/2;cy=top*.46;dist=Math.max(330,(hi-lo)*1.75+60,top*2.35+130);cur=0;path=[];run=!calm.matches&&!still;[az,el]=still?(SVIEW[still[0]]||[.5,.36]):VIEW[b.dataset.anim]||[.5,.36];goal=null;t0=performance.now();put(S[0]);
      const control=box.querySelector('[data-force]');
      if(control)control.onclick=()=>this.force(!forces);
      this.force(false);this.fade(false);mark();flash()},
    play(d){if(d){run=false;stepTo(cur+d)}else{run=!run;if(run&&once&&cur>=fin())stepTo(0);t0=performance.now()-(run?1100:0);mark()}},
    cam(v){const a=v==='top'?[0,1.5]:[0,.12];az=Math.atan2(Math.sin(az),Math.cos(az));goal=a;if(calm.matches){[az,el]=a;goal=null;dirty=true}},
    force(on){
      const button=box.querySelector('[data-force]');
      forces=!!button&&on;
      if(button){
        button.setAttribute('aria-pressed',forces);
        button.textContent=forces?'Hide pressure':'Show pressure';
        box.querySelector('[data-key]').hidden=!forces;
      }
      showLoads();
    },
    fade(on){for(const m of them.all){m.transparent=on;m.opacity=on?.32:1;m.depthWrite=!on;m.needsUpdate=true}box.querySelector('[data-fade]')?.setAttribute('aria-pressed',on);dirty=true}}};
const openAnim=b=>{const w=world();if(w){w.open(b);return w}const s=b.querySelector('.stage');s.textContent=window.THREE?'This browser can\u2019t show 3D. The steps below still work.':'The 3D view couldn\u2019t load. Check your connection and reopen the page.'};
const mountAll=()=>{const b=document.querySelector('#card .anim');if(b)openAnim(b)};
document.addEventListener('toggle',e=>{const b=e.target.open&&e.target.querySelector(':scope>.anim');if(b)openAnim(b)},true);
