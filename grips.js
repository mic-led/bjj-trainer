// Hand grips: how to lock your own hands, with a close-up 3D view. Owned by the site.
// @id | name | short name | what it is
// lines: best, why, feel, bad / how | a / b / c / key | name | detail / + advantage / - disadvantage / they | what they do | your answer
window.GRIPS=(t=>{const o={};let m;for(const l of t.trim().split('\n')){const s=l.slice(l.indexOf(' ')+1);
  if(l[0]==='@'){const a=l.slice(1).split(' | ');o[a[0]]=m={n:a[1],s:a[2],is:a[3],pro:[],con:[],key:[],they:[]};continue}
  if(l[0]==='+')m.pro.push(s);else if(l[0]==='-')m.con.push(s);else if(l.startsWith('how | '))m.how=l.slice(6).split(' / ');
  else if(l.startsWith('key | ')||l.startsWith('they | ')){const [k,a,b]=l.split(' | ');m[k].push([a,b])}else m[l.slice(0,l.indexOf(' '))]=s}return o})(`
@gable | Gable grip | Gable | Palm to palm with your hands crossed. Each hand wraps the edge of the other, and your thumbs stay tucked beside your fingers.
best Squeezing something tight: a body lock, an arm triangle, or holding your own arm in.
how | Turn one palm up and the other palm down / Cross them so your fingers point away from each other, like a plus sign / Press the palms flat together / Wrap all four fingers of each hand around the other hand / Tuck both thumbs beside your fingers
key | No laced fingers | Fingers laced between each other can get twisted or broken, and the grip is weaker.
key | Thumbs tucked | A thumb sticking out leaves a gap, and it's the easiest thing for them to peel.
key | Palms flat | If you can see space between your palms, you're holding on with your fingers only.
key | Elbows in | The hands only lock. The squeeze comes from pulling your elbows toward each other.
why Your palms carry the load, so your fingers don't tire as fast. The crossed hands also let your elbows come close together, which makes the circle of your arms smaller.
feel Your wrists are close, your elbows want to come in, and your hands feel like one block.
bad Squeezing with your hands. Lock them, relax the fingers a little, and squeeze with your elbows and chest.
+ The tightest squeeze of the two, because your elbows can come together.
+ Your palms take the pressure instead of your fingertips.
+ Quick to switch which hand is on top when they fight it.
- It needs the most reach. Around a big body your palms may not meet.
- It can slide apart when your hands are sweaty and your elbows are wide.
they | They pry at one wrist | Pull that elbow into your ribs, or switch which hand is on top.
they | They're too wide to close it | Use the S-grip, get your chest closer, then change back.
@sgrip | S-grip | S-grip | Your fingers hook into each other. One palm faces you and the other faces away, so the two hands make an S.
best Reaching around something wide, or locking up fast before you're close enough for the gable.
how | Turn one palm toward you and the other away / Bend the fingers of both hands into hooks / Hook the fingers together / Close the hooks so your fingertips press into the other hand / Pull your elbows apart a little to load it
key | All four fingers | Hook to the middle knuckles. Fingertips alone open as soon as they push back.
key | Thumbs rest on top | Lay each thumb against the other hand. They don't need to squeeze.
key | It works by pulling | The hooks get tighter when your elbows pull apart, so keep some tension in it.
key | A step on the way | Once you've pulled them close, there's often room to change to the gable.
why Only your fingers overlap, so your arms reach a few inches farther than with your palms together.
feel The grip gets tighter when you pull your elbows apart.
bad Holding a long fight with it. Your fingers do all of the work and they tire first.
+ Longest reach, for a big body or a leg held far away.
+ Fast to catch, since your fingers only need to touch.
+ Gets stronger when it's pulled straight apart.
- Your fingers carry everything, so they tire faster.
- Looser squeeze. Your elbows stay wider than with the gable.
- If they turn your wrists or peel one hand back, the hooks open.
they | They peel your fingers | Let go and lock again deeper, before they get two hands on it.
they | They push your wrists apart | Bring your chest in and change to the gable.
`);
// where each grip goes: move or position id | first choice | note about it | note about the other one
window.GRIPUSE=(t=>{const o={};for(const l of t.trim().split('\n')){const [id,g,a,b]=l.split(' | ');o[id]={g,a,b}}return o})(`
b30 | gable | Lock it low on their back and pull your elbows in. | If you can't close your palms behind them, catch it with the S-grip first and pull their hips to you.
b37 | gable | Lock around the waist with your head tight to their body. | Use the S-grip around a wide waist, then change once your chest is on them.
b58 | gable | Around the waist, just above the hips. | The S-grip catches them when they're moving away.
b23 | gable | Behind the knee with your elbows pinched. | The S-grip works when the leg is still far from your chest.
b36 | gable | Lock around their thighs and pull them to your chest. | Big legs may only leave room for the S-grip.
b31 | gable | With their arm inside, the gable gives you a flat, strong lift under the neck. | With only the neck, many people hold their own choking hand instead of either grip.
b63 | gable | With their arm inside, the gable gives you a flat, strong lift under the neck. | With only the neck, many people hold their own choking hand instead of either grip.
crosschest | gable | Palm to palm behind the far shoulder, one arm under the head and one under the armpit. Squeeze your elbows in. | The S-grip closes the gap on wide shoulders, but it's weaker when they bridge.
sprawl | gable | Keep it locked behind the far shoulder while your legs go back, and pull your elbows in. | The S-grip closes the gap on wide shoulders, but it's weaker when they bridge.
b16 | gable | Palm to palm behind the far shoulder. Squeeze your elbows in, and open it only when you attack. | The S-grip closes the gap on wide shoulders, but it's weaker when they bridge.
b47 | gable | Lock it once your biceps is deep on the neck, then let your hips do the work. | The S-grip closes a longer gap, but it's harder to squeeze.
b53 | gable | Palms together by their far shoulder, then bring your elbows in. | Start with the S-grip if your arm isn't deep enough yet.
b35 | gable | The gable holds against a straight pull. It only buys time, so start moving right away. | The S-grip lets go when they pry one wrist, so use it only for a second.
b81 | gable | The gable holds against a straight pull. It only buys time, so start moving right away. | The S-grip lets go when they pry one wrist, so use it only for a second.
b22 | gable | Palms together on their chest, with the under arm's hand on top. | The S-grip gives you more reach around a big chest.
b43 | gable | Palms together on their chest, with the under arm's hand on top. | The S-grip catches the seatbelt while they're still turning.
b45 | gable | Palms together on their chest, with the under arm's hand on top. | The S-grip catches the seatbelt while they're still turning.
b54 | gable | Palms together on their chest, with the under arm's hand on top. | The S-grip gives you more reach around a big chest.
b59 | sgrip | There's usually a wide back between your hands here, so hook your fingers first. | Change to the gable once your chest is tight to their back.
doubleunder | gable | Lock it low on their back and pull their hips to yours. | Use the S-grip when you can't reach all the way around.
overunder | gable | Lock behind their back when you want to throw or step around. | The S-grip closes it when their hips are far away.
standback | gable | Around the waist, just above the hips. | The S-grip helps when they stretch away from you.
seatbeltb | gable | Palms together on their chest, with the under arm's hand on top. | The S-grip gives you more reach around a big chest.
turtseat | sgrip | Reaching around a turtled back is wide, so hook your fingers first. | Change to the gable once they start to open up.
kesa | gable | When you go for the head and arm choke, lock your palms by their far shoulder. | The S-grip closes a longer gap if their shoulder is wide.
`);
// two hands and forearms, close up. t = 0 apart, t = 1 locked
window.gripView=box=>{const T=window.THREE;if(!T)return null;let ren;try{ren=new T.WebGLRenderer({antialias:true,alpha:true})}catch{return null}
  const V=(x,y,z)=>new T.Vector3(x,y,z),sc=new T.Scene(),cam=new T.PerspectiveCamera(28,1,1,400),cv=ren.domElement,wrap=document.createElement('div');wrap.className='gl';wrap.append(cv);
  ren.outputEncoding=T.sRGBEncoding;ren.setPixelRatio(Math.min(2,devicePixelRatio||1));sc.add(new T.HemisphereLight(0xffffff,0x4a5268,.75));const sun=new T.DirectionalLight(0xffffff,.95);sun.position.set(-20,40,30);sc.add(sun);const rim=new T.DirectionalLight(0xbfd2ff,.25);rim.position.set(25,-10,-30);sc.add(rim);
  const mat=c=>new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:.7}),ball=new T.SphereGeometry(1,24,18),tube=new T.CylinderGeometry(1,1,1,24,1,true);
  // one hand: fingers along +y, palm facing +z, thumb on +x for the right and -x for the left
  const hand=(s,skin,sleeve)=>{const g=new T.Group(),m=mat(skin),nail=mat(0xf3d3c0);sc.add(g);
    const put=(p,x,y,z,a,b,c,k=m)=>{const o=new T.Mesh(ball,k);o.position.set(x,y,z);o.scale.set(a,b,c);p.add(o);return o};
    const bone=(p,len,r0,r1)=>{const o=new T.Mesh(new T.CylinderGeometry(r1,r0,len,20),m);o.position.y=len/2;p.add(o);put(p,0,0,0,r0,r0,r0);put(p,0,len,0,r1,r1,r1)};
    // palm: a flat rounded block, narrower at the wrist, with a pad under the thumb
    const pg=new T.BoxGeometry(2,2,2,18,20,10),q=pg.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),n=Math.pow(Math.pow(Math.abs(x),5)+Math.pow(Math.abs(y),5)+Math.pow(Math.abs(z),3.2),-1/4.6),u=(y*n+1)/2,w=2.75+1.5*Math.sin(Math.min(1,u*1.25)*Math.PI/2);q.setXYZ(i,x*n*w,(y*n+1)*4.75-.7,z*n*(1.55-.25*u))}
    pg.deleteAttribute('normal');pg.deleteAttribute('uv');{const key=new Map(),idx=[],pos=[],ix=pg.index;for(let i=0;i<ix.count;i++){const v=ix.getX(i),k=[q.getX(v),q.getY(v),q.getZ(v)].map(n=>n.toFixed(3)).join();if(!key.has(k)){key.set(k,pos.length/3);pos.push(q.getX(v),q.getY(v),q.getZ(v))}idx.push(key.get(k))}pg.setIndex(idx);pg.setAttribute('position',new T.Float32BufferAttribute(pos,3))}pg.computeVertexNormals();g.add(new T.Mesh(pg,m));
    put(g,s*2.5,3.1,.75,1.7,2.9,1.1);put(g,-s*2.5,3.2,.6,1.4,3,.95);
    const F=[0,1,2,3].map(i=>{const len=[[4.4,2.7,2.1],[4.8,3,2.2],[4.5,2.8,2.2],[3.6,2.2,1.9]][i],r=[.98,1,.97,.86][i];let p=g;const J=[];
      len.forEach((l,n)=>{const j=new T.Group();if(n)j.position.y=len[n-1];else j.position.set(s*(3.05-i*2.03),8.5-(i===3?.5:i===0?.1:-.1),-.1);p.add(j);bone(j,l,r*(1-n*.07),r*(1-(n+1)*.07));if(n===2)put(j,0,l*.62,-r*.68,r*.55,l*.33,.2,nail);J.push(j);p=j});return J});
    const th=[];{let p=g;[[4,1.35,1.15],[3.1,1.12,1],[2.4,1,.82]].forEach(([l,a,b],n)=>{const j=new T.Group();if(n)j.position.y=[0,4,3.1][n];else j.position.set(s*2.4,1.7,.25);p.add(j);bone(j,l,a,b);if(n===2)put(j,0,l*.62,-.7,.5,l*.35,.2,nail);th.push(j);p=j})}
    const wr=new T.Mesh(new T.CylinderGeometry(2.45,2.6,4,24),m);wr.position.y=-1.6;wr.scale.z=.72;g.add(wr);
    const sl=new T.Mesh(new T.CylinderGeometry(3.5,4.5,17,28,1),mat(sleeve));sl.position.y=-11.6;sl.scale.z=.86;g.add(sl);const cf=new T.Mesh(new T.TorusGeometry(3.35,.42,10,28),mat(sleeve));cf.rotation.x=Math.PI/2;cf.position.y=-3.2;cf.scale.y=.86;g.add(cf);
    return {g,F,th,s}};
  const R=hand(1,0xe9b797,0x1746c4),L=hand(-1,0xc98f6b,0x5b8cf0);
  const D=Math.PI/180,frame=(Y,Z)=>new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(Y.clone().cross(Z),Y,Z));
  const c=Math.SQRT1_2;
  // where each hand sits, how far each finger joint bends, and the thumb angles [out, in] per joint
  const POSE={
    gable:{R:{y:V(-c,0,-c),z:V(0,1,0),at:V(0,-1.35,0),mid:4.6},L:{y:V(c,0,-c),z:V(0,-1,0),at:V(0,1.35,0),mid:3.7},off:V(7,6,5),bend:[66,74,44],thumb:[[-9,2],[5,16],[4,58]],view:[.35,.75],dist:58},
    sgrip:{R:{y:V(-1,0,0),z:V(0,0,1),at:V(-1.55,0,-2.35),mid:13.1},L:{y:V(1,0,0),z:V(0,0,-1),at:V(1.55,0,2.35),mid:13.1},off:V(9,0,3),bend:[4,84,86],thumb:[[-16,20],[8,16],[4,18]],view:[-.3,.95],dist:66}};
  let id='gable',t=1,run=null,az=.5,el=.5,drag=null,on=true,raf=0;
  const set=()=>{const P=POSE[id],e=t*t*(3-2*t);for(const [H,k,sg] of [[R,P.R,1],[L,P.L,-1]]){H.g.quaternion.copy(frame(k.y,k.z));
      const apart=V(P.off.x*sg,-Math.abs(k.z.y)*P.off.y*Math.sign(k.z.y||1),P.off.z*-(k.z.z||0)*1.0);H.g.position.copy(k.at).addScaledVector(k.y,-k.mid).addScaledVector(apart,1-e);
      H.F.forEach((J,i)=>J.forEach((j,n)=>{j.rotation.x=D*(P.bend[n]*Math.max(0,Math.min(1,(t-.35)/.6))+(1-e)*8);if(!n)j.rotation.z=D*H.s*(1.5-i)*-1.6*(1-e)}));
      H.th.forEach((j,n)=>{j.rotation.set(D*P.thumb[n][1],0,D*H.s*(P.thumb[n][0]-(1-e)*(n?0:22)))})}};
  const draw=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;const s=ren.getPixelRatio();if(cv.width!==Math.round(w*s)||cv.height!==Math.round(h*s)){ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
    const d=POSE[id].dist*Math.max(1,1.15/cam.aspect);cam.position.set(Math.sin(az)*Math.cos(el)*d,Math.sin(el)*d,Math.cos(az)*Math.cos(el)*d);cam.lookAt(0,-.6,0);ren.render(sc,cam)};
  const calm=matchMedia('(prefers-reduced-motion:reduce)');
  const tick=now=>{raf=0;if(!cv.isConnected)return;if(run!=null){t=Math.min(1,(now-run)/1500);if(t>=1)run=null;set()}draw();if(run!=null)raf=requestAnimationFrame(tick)};
  const ask=()=>{if(!raf)raf=requestAnimationFrame(tick)};
  cv.tabIndex=0;cv.setAttribute('role','img');
  cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!drag)return;az-=(e.clientX-drag[0])*.011;el=Math.max(-1.45,Math.min(1.45,el+(e.clientY-drag[1])*.008));drag=[e.clientX,e.clientY];ask()});
  for(const k of ['pointerup','pointercancel'])cv.addEventListener(k,()=>drag=null);
  cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,.15],ArrowDown:[0,-.15]}[e.key];if(!k)return;e.preventDefault();az+=k[0];el=Math.max(-1.45,Math.min(1.45,el+k[1]));ask()});
  const ro=new ResizeObserver(ask);
  return {el:wrap,mount(b){box=b;b.append(wrap);ro.disconnect();ro.observe(b);ask()},
    show(g,play=true){id=g;[az,el]=POSE[g].view;cv.setAttribute('aria-label',window.GRIPS[g].n+', two hands close up. Drag or use the arrow keys to turn.');if(play&&!calm.matches){t=0;run=performance.now()}else{t=1;run=null}set();ask()},
    back(){az+=Math.PI;ask()},at(x,a,b){run=null;t=x;if(a!=null){az=a;el=b}set();draw()}}};
