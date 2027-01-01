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
// Left and right: every clip also plays as its mirror image. W.side(on, keep) turns it on, W.sided() reads it, W.even(ref) says how
// lopsided a pose is, W.flip(ref) turns a free flow scene around. The button on the 3D view fires "side" first, so a page can handle it.
// {link:'a>b', to:'b9:0:0'} (move to a pose) and {clip:'b9', from:0, end:3} (play a move, or part of one)
// from wherever the bodies are. It fires "flow" events: step, land, idle.
// 3D moves live in poses.js: solved frames where the bodies rest against each other, and the contacts to light up.
const A=window.POSES||{};
// in the tree, stop here instead of the last step when that step is a counter or lands somewhere else
const STOP={b16:2,b22:3,b24:3};
const SVIEW={sccross:[-1.7,.6],sckesa:[-1.7,.6],sckuz:[-1.7,.6],screv:[-1.7,.6],scns:[-1.7,.6],schip:[-1.7,.6],b16:[-1.7,.6],kob:[-.25,.3],b133:[-1.05,.45],b129:[-1.9,.6]};
// starting camera (turn, height) for moves that are blocked from the usual side
// moves where the camera turns between steps, so each step's detail faces you
const TURN={b21:[[1.5,.45],[1.5,.45],[1.9,.45],[3.15,.45],[3.15,.45]],b9:[[-2.5,.5],[-2.5,.55],[-1.5,.4],[-1.1,.5],[-1.1,.5]],b10:[[-2.6,.36],[-2.5,.4],[-1.95,.6],[-1.5,.95],[-1.5,.95]]};
const VIEW={b134:[3.1,.45],b127:[2.9,.45],b135:[1.1,.4],b9:[-1.1,.5],b4:[-1.7,.6],b16:[-1.7,.6],b18:[-2.15,.55],b20:[-1.7,.6],b133:[-1.05,.45],b129:[-1.9,.6]};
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
  // Elliptical sections [height, half width, half depth, forward offset].
  // Join every ring around its seam so the shading is continuous.
  function contour(rows,n=20,length=1){
    const pos=[],index=[];
    rows.forEach(([y,x,z=x,d=0],i)=>{
      for(let j=0;j<n;j++){
        const t=2*Math.PI*j/n,a=i*n+j,b=i*n+(j+1)%n;
        pos.push(x*Math.sin(t),y*length,d+z*Math.cos(t));
        if(i)index.push(a-n,b-n,a,b-n,b,a);
      }
    });
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setIndex(index);geo.computeVertexNormals();
    const coords=geo.getAttribute('position');
    if(length!==1)for(let i=0;i<coords.count;i++)coords.setY(i,coords.getY(i)/length);
    return geo;
  }
  // Blend the waist across pelvis, lumbar and chest bones. The final bone
  // shares the upper body's authored transform so its sockets stay aligned.
  function jacket(trunk,material){
    const rows=[[-9,.1,.1],[-6,12,9],[1,16,11],[8,15.8,10.9],[14,14.8,10.2],
      [19,14,9.9],[23,14.4,10],[27,15,10.2],[32,16.2,10.8],[39,18,11],
      [44,18.7,11],[48,17,9.8],[51,12,8],[54,5.5,5],[54.2,.1,.1]];
    const geo=contour(rows,28),indices=[],weights=[];
    for(const [y] of rows)for(let i=0;i<28;i++){
      const t=T.MathUtils.smoothstep(y,12,34)*2;
      indices.push(0,1,2,0);
      weights.push(Math.max(0,1-t),1-Math.abs(t-1),Math.max(0,t-1),0);
    }
    geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4));
    geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
    // Keep the belt line and rib cage separately addressable by study mode.
    const split=5*28*6;
    geo.addGroup(0,split,0);
    geo.addGroup(split,geo.index.count-split,1);
    const skin=new T.SkinnedMesh(geo,material),bones=[new T.Bone(),new T.Bone(),new T.Bone()];
    skin.add(bones[0]);bones[0].add(bones[1]);bones[1].add(bones[2]);
    bones[1].position.y=23;
    skin.castShadow=skin.receiveShadow=true;
    trunk.add(skin);skin.bind(new T.Skeleton(bones));
    return bend=>{
      // Share flexion with the lumbar spine, leaving most axial turn to
      // the thorax. Preserve the exact chest frame used by both shoulders.
      const angles=new T.Euler().setFromQuaternion(bend);
      bones[1].quaternion.setFromEuler(new T.Euler(angles.x*.6,angles.y*.24,angles.z*.45));
      bones[2].quaternion.copy(bones[1].quaternion).invert().multiply(bend);
    };
  }
  // The one-piece body: a skinned person in a gi (person.js). It reads the pose already worked out for the
  // simple body above, so sockets, hands and feet land in the same places.
  let personGeo=null;
  function person(paint,color){
    const D=window.PERSON,raw=(s,C)=>new C(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
    if(!personGeo){
      personGeo=new T.BufferGeometry();
      personGeo.setAttribute('position',new T.Float32BufferAttribute(Float32Array.from(raw(D.p,Int16Array),x=>x/100),3));
      personGeo.setAttribute('skinIndex',new T.Uint16BufferAttribute(raw(D.b,Uint8Array),4));
      personGeo.setAttribute('skinWeight',new T.BufferAttribute(raw(D.w,Uint8Array),4,true));
      personGeo.setIndex(new T.BufferAttribute(raw(D.i,Uint16Array),1));personGeo.computeVertexNormals();
      D.g.forEach(([,,start,count],i)=>personGeo.addGroup(start,count,i));
    }
    const names=Object.keys(D.bones),rest={},list=names.map(n=>{
      const {o,m}=D.bones[n],M=new T.Matrix4().makeBasis(V(m[0],m[1],m[2]),V(m[3],m[4],m[5]),V(m[6],m[7],m[8]));
      rest[n]={o:V(...o),q:new T.Quaternion().setFromRotationMatrix(M)};
      const b=new T.Bone();b.matrixAutoUpdate=false;b.rest=M.clone().setPosition(V(...o)).invert();return b});
    const skin=new T.SkinnedMesh(personGeo,D.g.map(([part,kind])=>{const m=paint(part,color[kind]);m.side=T.DoubleSide;return m}));
    skin.frustumCulled=false;skin.castShadow=skin.receiveShadow=true;skin.visible=false;
    skin.bind(new T.Skeleton(list,list.map(b=>b.rest)),new T.Matrix4());sc.add(skin);
    const at={},one=V(1,1,1),Q=()=>new T.Quaternion(),spin=(x,a)=>Q().setFromAxisAngle(x,a),X=V(1,0,0),Y=V(0,1,0);
    const set=(n,o,q)=>{at[n]={o,q};list[names.indexOf(n)].matrixWorld.compose(o,q,one)};
    // a rest frame carried along by something that has turned by q since standing
    const carried=(n,q)=>q.clone().multiply(rest[n].q),flat=(v,u)=>v.clone().addScaledVector(u,-v.dot(u));
    const frame=(x,y)=>Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,x.clone().cross(y)));
    const angle=(a,b,u)=>Math.atan2(u.dot(a.clone().cross(b)),a.dot(b)),turned=(q,u,a)=>spin(u,a).multiply(q);
    const joined=(parent,child,n,m)=>{const q=at[parent].q.clone().multiply(rest[parent].q.clone().invert()).multiply(rest[n].q);return q.slerp(at[child].q,m??.5)};
    const follow=(parent,n,extra)=>{const P=at[parent],R=rest[parent],back=R.q.clone().invert(),o=rest[n].o.clone().sub(R.o).applyQuaternion(back).applyQuaternion(P.q).add(P.o);set(n,o,P.q.clone().multiply(back).multiply(rest[n].q).multiply(extra||Q()))};
    const pose=(b,p)=>{
      const q=p.q,h=p.v[0],bend=b.upper.quaternion,chest=q.clone().multiply(bend),waist=V(0,23,0).applyQuaternion(q).add(h);
      const a=new T.Euler().setFromQuaternion(bend);
      set('hip',h.clone(),q.clone());set('lum',waist,q.clone().multiply(Q().setFromEuler(new T.Euler(a.x*.6,a.y*.24,a.z*.45))));set('chest',waist,chest);
      const face=b.skullTurn.quaternion;
      set('head',V(0,50,0).applyQuaternion(chest).add(waist),chest.clone().multiply(face));
      set('neck',V(0,29,0).applyQuaternion(chest).add(waist),chest.clone().multiply(Q().slerp(face,.45)));
      const inChest=v=>v.clone().sub(waist).applyQuaternion(chest.clone().invert()).add(V(0,23,0));
      b.R.forEach(L=>{
        const s=L.side>0?'R':'L',root=L.t.position.clone(),mid=L.j.position.clone(),end=L.e.position.clone();
        const u=mid.clone().sub(root).normalize(),l=end.clone().sub(mid).normalize(),hinge=u.clone().cross(l);let bent=hinge.length();
        if(!L.leg){
          // the hand sits where its grip says, and the elbow gives a little to follow it
          const hold=p.grip?.[L.side>0?0:1];if(hold){const n=L.side>0?0:1,d=hold.e.clone().sub(p.v[5+n]);end.copy(hold.e);mid.copy(p.v[1+n]).addScaledVector(d,.45);u.copy(mid).sub(root).normalize();l.copy(end).sub(mid).normalize();hinge.copy(u).cross(l);bent=hinge.length()}
          const c=rest['cl'+s],from=rest['uh'+s].o.clone().sub(c.o).normalize(),to=inChest(root).sub(c.o).normalize();
          set('cl'+s,c.o.clone().sub(V(0,23,0)).applyQuaternion(chest).add(waist),chest.clone().multiply(Q().setFromUnitVectors(from,to)));
          // Swing the arm out from the chest with no twist, then find how far the elbow has turned from there.
          const start=Y.clone().applyQuaternion(rest['u2'+s].q),local=u.clone().applyQuaternion(chest.clone().invert());
          const swing=chest.clone().multiply(Q().setFromUnitVectors(start,local)).multiply(rest['u2'+s].q),sx=X.clone().applyQuaternion(swing);
          const n=flat(hinge.clone().normalize().lerp(sx,1-T.MathUtils.smoothstep(bent,.06,.3)),u).normalize(),twist=angle(sx,n,u);
          set('u2'+s,root,frame(n,u));set('u1'+s,root,turned(swing,u,twist*.55));set('uh'+s,root,joined('cl'+s,'u1'+s,'uh'+s));
          const nl=flat(n,l).normalize(),low=frame(nl,l),hq=hold?hold.q:L.e.quaternion.clone(),r=rest['f1'+s],rx=X.clone().applyQuaternion(r.q),ry=Y.clone().applyQuaternion(r.q);
          const rested=angle(rx,flat(X.clone().applyQuaternion(rest['hand'+s].q),ry).normalize(),ry);
          let roll=angle(nl,flat(X.clone().applyQuaternion(hq),l).normalize(),l)-rested;roll=Math.atan2(Math.sin(roll),Math.cos(roll));
          set('f1'+s,mid,turned(low,l,roll*.3));set('f2'+s,mid,turned(low,l,roll*.85));set('eh'+s,mid,joined('u2'+s,'f1'+s,'eh'+s));
          const [c1,c2,c3,th]=hold?hold.c:[.3,.4,.25,.2];
          set('hand'+s,end.clone().addScaledVector(l,-1.5),hq);
          follow('hand'+s,'g1'+s,spin(X,c1));follow('g1'+s,'g2'+s,spin(X,c2));follow('g2'+s,'g3'+s,spin(X,c3));
          follow('hand'+s,'t1'+s,spin(Y,-L.side*th));follow('t1'+s,'t2'+s,spin(X,.3*th));
        }else{
          const toe=V(0,0,1).applyQuaternion(L.e.quaternion),axis=u.clone().add(l).normalize();
          const front=u.clone().sub(l).normalize().lerp(flat(toe,axis).normalize(),1-T.MathUtils.smoothstep(bent,.1,.6)).normalize();
          const back=v=>flat(front.clone().negate(),v).normalize(),fu=back(u),fl=back(l);
          // Lift the knee first, then open the hip, and share what twist is left.
          const local=u.clone().applyQuaternion(q.clone().invert()),lift=Math.atan2(-local.z,-local.y),sag=V(0,-1,0).applyAxisAngle(X,lift);
          const start=Y.clone().applyQuaternion(rest['h2'+s].q);
          const swing=q.clone().multiply(Q().setFromUnitVectors(sag,local)).multiply(spin(X,lift)).multiply(Q().setFromUnitVectors(start,V(0,-1,0))).multiply(rest['h2'+s].q);
          const x=u.clone().cross(fu),twist=angle(X.clone().applyQuaternion(swing),x,u);
          set('h2'+s,root,frame(x,u));set('h1'+s,root,turned(swing,u,twist*.5));set('hh'+s,root,joined('hip','h1'+s,'hh'+s));
          set('s1'+s,mid,frame(l.clone().cross(fl),l));set('kh'+s,mid,joined('h2'+s,'s1'+s,'kh'+s));
          set('foot'+s,end,L.e.quaternion.clone());follow('foot'+s,'toe'+s,spin(X,L.toes.rotation.x));
        }
      });
    };
    return {skin,pose};
  }
  const body=(c,dark,hair)=>{
    const g=new T.Group(),trunk=new T.Group(),upper=new T.Group();
    g.add(trunk);trunk.add(upper);upper.position.y=23;
    const all=[],part={};
    const paint=(name,color)=>{
      const m=mat(color);all.push(m);(part[name]??=[]).push(m);return m;
    };
    const mesh=(parent,geo,m,x=0,y=0,z=0)=>{
      const o=new T.Mesh(geo,m);o.position.set(x,y,z);
      o.castShadow=o.receiveShadow=true;parent.add(o);return o;
    };
    const oval=(parent,m,x,y,z,w,h,d)=>{
      const o=mesh(parent,new T.SphereGeometry(1,14,10),m,x,y,z);o.scale.set(w,h,d);return o;
    };
    const skin=0xd99770,belt=paint('W',0xf3f4f5),trim=paint('C',dark);
    const flex=jacket(trunk,[paint('W',c),paint('C',c)]);
    mesh(trunk,new T.CylinderGeometry(16,16.6,4,32),belt,0,11).scale.z=.73;
    oval(trunk,belt,0,11,-12,3.7,2.6,2);
    for(const k of [-1,1]){
      mesh(trunk,new T.BoxGeometry(3,12,1.3),belt,k*3.4,5,-12).rotation.z=k*.35;
      mesh(upper,new T.BoxGeometry(3.2,31,1.6),trim,k*4.2,12,-10.5).rotation.z=-k*.31;
    }
    // A short collar follows the base of the neck.
    mesh(upper,new T.TorusGeometry(6.7,1.2,8,24).rotateX(Math.PI/2),trim,0,29).scale.z=1.1;
    const face=paint('H',skin),ink=paint('H',hair);
    // Broad cranium tapering into cheekbones and chin, above a separate neck.
    const neck=mesh(upper,new T.CylinderGeometry(5.1,6.2,14,20),paint('N',skin),0,34);
    const head=new T.Group();upper.add(head);head.position.y=50;
    mesh(head,contour([[-11,.4,1,-5],[-10,4,5,-4],[-7,6.9,7.4,-2],
      [-3,8.4,9.6,-.4],[1,8.8,10],[5,8.9,9.6],[9,6.3,7],[11,.2,.2]],24),face);
    mesh(head,contour([[-1,8.7,8,2.5],[3,9.1,10,.6],[6,9,10.2],
      [9,7.5,8.4],[11,4.8,5.6],[12,.1,.1]],24),ink).rotation.x=.28;
    oval(head,face,0,-1.6,-9.9,1.25,2.1,1.4);
    oval(head,paint('H',0x995d4c),0,-5.9,-9.45,2,.29,.32);
    for(const k of [-1,1]){
      oval(head,face,k*8.6,-1,.2,1.4,2.55,1.7);
      oval(head,ink,k*3.5,.1,-9.25,1,.57,.48);
      oval(head,ink,k*3.5,1.6,-9.15,1.9,.34,.48).rotation.z=k*.11;
    }
    function limb(i){
      const leg=i>1,side=i%2?-1:1,prefix=side>0?'R':'L';
      const prox=paint(prefix+(leg?'t':'u'),c),lower=prefix+(leg?'s':'f');
      const distal=paint(lower,c),edge=paint(lower,dark),bare=paint(prefix+(leg?'k':'h'),skin);
      const u=mesh(g,contour(leg?[[0,9.2],[.22,9.7],[.55,9],[.85,7.4],[1,7.2]]:
        [[0,6.9],[.18,7.3],[.48,6.7],[.8,5.5],[1,5.4]],20,leg?44:31),prox);
      const l=mesh(g,contour(leg?[[0,7.2],[.18,7.1],[.36,7.3],[.72,5.4],[1,4.5]]:
        [[0,5.4],[.22,5.9],[.45,5.35],[.83,4.2],[1,3.8]],20,leg?44:31),distal);
      const rad=leg?9.5:7,jr=leg?7.3:5.5;
      const t=oval(g,prox,0,0,0,rad,rad,rad),j=oval(g,distal,0,0,0,jr,jr,jr);
      const cuff=mesh(g,new T.CylinderGeometry(leg?5:4.25,leg?5.3:4.65,1,16),edge);
      const e=new T.Group();g.add(e);
      const fingers=[],toes=new T.Group();
      if(leg){
        oval(e,bare,0,0,0,4.3,4.5,4.6);
        oval(e,bare,0,0,5,4,3.9,7.3);
        oval(e,bare,0,0,9.5,4.6,3.1,4);
        e.add(toes);toes.position.z=10;
        for(let n=0;n<5;n++)oval(toes,bare,-side*(n*1.72-3.4),0,2.4-.25*n,1.04,1.6,2.3-.16*n);
      }else{
        oval(e,bare,0,1.7,0,4.1,4.5,2.9);
        // Thumb and big toe both sit toward the middle of the body when the palm or sole faces down.
        oval(e,bare,side*3.6,2.9,1.2,1.65,2.9,1.55).rotation.z=-side*.28;
        for(let n=0;n<4;n++){
          const root=new T.Group();e.add(root);root.position.set((n-1.5)*1.85,4.3,0);
          const len=[2.3,2.65,2.45,2][n];
          oval(root,bare,0,len*.46,0,1.02,len*.73,1.16);
          const tip=oval(root,bare,0,len,0,.95,len*.68,1.04);
          fingers.push({root,tip,len});
        }
      }
      // Shoulder girdle follows the actual upper-arm socket. The small
      // cap sits within the joint envelope even at full flexion.
      const collar=leg?null:mesh(g,new T.CylinderGeometry(5,4.4,1,16),prox);
      const blade=leg?null:oval(g,prox,0,0,0,6.0,8.6,3.6);
      const cap=leg?oval(g,distal,0,0,0,4.7,4.3,2.5):null;
      return {leg,side,u,l,t,j,c:cuff,e,fingers,toes,collar,blade,cap};
    }
    const R=[0,1,2,3].map(limb);sc.add(g);
    // Turn on the neck, with the chin dropping slightly toward the shoulder it faces.
    const look=(t,tuck)=>{
      // The neck follows the turn while the skull stays on its contact track.
      head.rotation.set(-.1*Math.abs(t)-tuck,t*1.05,t*.12,'YXZ');
      neck.quaternion.identity().slerp(head.quaternion,.38);
    };
    const o={g,trunk,upper,flex,face:look,R,all,part,skullTurn:head};
    o.person=window.PERSON&&person(paint,{gi:c,trim:dark,skin,hair,belt:0xf3f4f5,eye:0xf4f2ee});return o;
  };
  const you=body(0x1746c4,0x0a2566,0x3a2618),them=body(0xc01020,0x5c0610,0x17171a);
  const lay=(o,a,b)=>{const d=b.clone().sub(a),n=d.length()||1;o.position.copy(a).addScaledVector(d,.5);o.scale.set(1,n,1);o.quaternion.setFromUnitVectors(UP,d.divideScalar(n))};
  // Orient the palm from the elbow plane and flex the fingers around nearby
  // limbs. Compute from this frame alone so seeking and reverse play agree.
  // A person's own two hands locked together, as in a gable grip: how far in it is, 0 to 1, and where
  // this hand goes so the palms meet and the fingers wrap. A hand on the other wrist is not a clasp.
  const PALM=3.6;
  function clasp(e,w,mate){
    const v=mate.e.clone().sub(mate.k).normalize();
    const mine=e.clone().addScaledVector(w,PALM),theirs=mate.e.clone().addScaledVector(v,PALM);
    const d=theirs.clone().sub(mine),n=d.length();
    if(n>15||n<1e-3) return null;
    // How far along each forearm the other palm sits. Under 1 it is holding the forearm, not the hand.
    const past=Math.min(mine.clone().sub(mate.k).dot(v),theirs.clone().sub(e).dot(w)+31)/31;
    const on=(1-T.MathUtils.smoothstep(n,11.5,15))*T.MathUtils.smoothstep(past,.93,1);
    if(!on) return null;
    d.divideScalar(n);
    const flat=x=>x.clone().addScaledVector(d,-x.dot(d)),axis=flat(w),far=flat(v);
    if(axis.lengthSq()<.02||far.lengthSq()<.02) return null;
    axis.normalize();far.normalize();
    // Bring the two sets of fingers to a little more than a right angle, sharing the turn.
    const angle=Math.atan2(d.dot(axis.clone().cross(far)),axis.dot(far)),want=(angle<0?-1:1)*1.75;
    axis.applyAxisAngle(d,T.MathUtils.clamp((angle-want)/2,-.9,.9));
    const at=mine.lerp(theirs,.5).addScaledVector(d,-2.2).addScaledVector(axis,-PALM);
    return {on,at,q:new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(axis.clone().cross(d),axis,d))};
  }
  function hand(L,a,k,e,w,other,lock){
    const end=e.clone().addScaledVector(w,3);
    const v=other.v;
    let gap=Infinity,contact;
    const consider=(p,radius)=>{
      const distance=p.distanceTo(end)-radius;
      if(distance<gap){gap=distance;contact=p}
    };
    for(let i=0;i<4;i++){
      const mid=v[i+1];
      for(const point of [i<2?v[9+i]:v[0],v[5+i]]){
        const p=new T.Line3(mid,point).closestPointToPoint(end,true,new T.Vector3());
        consider(p,i<2?5.5:7);
      }
    }
    const head=V(0,50,0).applyQuaternion(other.spine||new T.Quaternion())
      .addScaledVector(UP,23).applyQuaternion(other.q).add(v[0]);
    consider(head,10);
    const post=1-T.MathUtils.smoothstep(end.y,5.5,10);
    const curl=(1-T.MathUtils.smoothstep(gap,5,13))*(1-post);
    const axis=w.clone();
    // A planted wrist extends rather than pointing the fingers into the mat.
    if(axis.y<0 && end.y<11){
      const tangent=axis.clone().setY(0);
      if(tangent.lengthSq()<.0001)tangent.copy(k).sub(a).setY(0);
      if(tangent.lengthSq()<.0001)tangent.set(L.side,0,0);
      axis.lerp(tangent.normalize(),1-T.MathUtils.smoothstep(end.y,6,11)).normalize();
    }
    const across=k.clone().sub(a).cross(axis);
    if(across.lengthSq()<.0001)across.copy(Math.abs(axis.y)<.9?UP:V(1,0,0)).cross(axis);
    across.normalize();
    // Roll the palm toward the mat for a post, keeping the wrist at
    // the solved forearm endpoint. Avoid reflecting the basis on swap.
    if(post || curl){
      const direction=contact.clone().sub(end).normalize().lerp(V(0,-1,0),post);
      const flat=axis.clone().cross(direction);
      if(flat.lengthSq()>1e-6){
        flat.normalize();
        const twist=Math.atan2(axis.dot(across.clone().cross(flat)),across.dot(flat));
        const roll=T.MathUtils.clamp(twist,-1.35,1.35);
        across.applyAxisAngle(axis,twist*post+roll*curl);
      }
    }
    const normal=across.clone().cross(axis);
    L.e.position.copy(e);
    L.e.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(across,axis,normal));
    const on=lock?lock.on:0;
    if(on)L.e.quaternion.slerp(lock.q,on);
    wrist(L,contact.clone().sub(end).normalize(),curl,post,lock);
    L.fingers.forEach(({root,tip,len})=>{
      root.rotation.x=(.18*(1-post)+curl*.91)*(1-on)+1.02*on;
      const angle=(.25*(1-post)+curl*1.07)*(1-on)+1.2*on;
      tip.rotation.x=angle;
      tip.position.set(0,len+Math.cos(angle)*len*.46,Math.sin(angle)*len*.46);
    });
  }
  // Limit hand deviation separately from roll along the forearm.
  // A supported palm and a clasp take priority over free wrist motion.
  function wrist(L,target,curl,post,lock){
    if(!curl||post>=1||lock?.on>=1)return;
    const q=L.e.quaternion,local=target.applyQuaternion(q.clone().invert());
    const side=T.MathUtils.clamp(local.x,-.32,.32);
    const flex=T.MathUtils.clamp(local.z,-.45,.55);
    const weight=.55*curl*(1-post)*(1-(lock?.on||0));
    q.multiply(new T.Quaternion().setFromEuler(new T.Euler(flex*weight,0,-side*weight)));
  }
  const setLimb=(L,a,k,e,other,pole,mate)=>{
    // Locked hands meet in the middle, and each forearm follows its hand.
    const lock=mate&&!L.leg?clasp(e,e.clone().sub(k).normalize(),mate):null;
    if(lock)e=e.clone().lerp(lock.at,lock.on);
    const u=e.clone().sub(a).normalize(),p=pole(u);p.addScaledVector(u,-p.dot(u)).normalize();
    L.t.position.copy(a);lay(L.u,a,k);lay(L.l,k,e);L.u.position.copy(a);L.l.position.copy(k);L.j.position.copy(k);const w=e.clone().sub(k).normalize();lay(L.c,e.clone().addScaledVector(w,-4),e);
    if(L.leg){
      const toe=L.aim?.clone() || p.clone().addScaledVector(w,-p.dot(w)).normalize();
      if(!L.aim && L.hook){
        const d=L.hook.clone();
        d.addScaledVector(w,-d.dot(w)).normalize();
        toe.lerp(d,L.hk).normalize();
      }
      const low=Math.min(1,Math.max(-1,(4.3-e.y)/11));
      if(toe.y<low) toe.setY(0).setLength(Math.sqrt(1-low*low)).setY(low);
      L.e.position.copy(e);
      const width=toe.clone().cross(w).normalize();
      if(width.lengthSq()<1e-8) width.copy(Math.abs(toe.y)<.9?UP:V(1,0,0)).cross(toe).normalize();
      const plane=k.clone().sub(a).cross(w);
      if(plane.lengthSq()>1e-6 && !L.hk){
        plane.normalize();
        if(plane.dot(width)<0)plane.negate();
        const bank=Math.atan2(toe.dot(width.clone().cross(plane)),width.dot(plane));
        width.applyAxisAngle(toe,.22*Math.sin(2*bank)*T.MathUtils.smoothstep(e.y,6,18)
          *T.MathUtils.smoothstep(k.clone().sub(a).angleTo(w),.2,.8));
      }
      const height=e.y+toe.y*14;
      L.toes.rotation.x=(1-T.MathUtils.smoothstep(height,1.6,6))*.35*(toe.clone().cross(width).y>0?-1:1);
      L.e.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(width,toe.clone().cross(width),toe));
    }else hand(L,a,k,e,w,other,lock)};
  function clearMat(q,leg,height){
      // Keep the end of a rotated sole or hand above the mat, including
      // samples between stops. Only adjust its pitch, never its root.
      const forward=(leg?V(0,0,1):V(0,1,0)).applyQuaternion(q);
      const min=leg?Math.max((4.8-height)/11,(4.35-height)/15):(3.8-height)/9;
      if(forward.y<min){
        const side=forward.clone().cross(UP);
        if(side.lengthSq()<1e-8)side.set(1,0,0);
        const pitch=Math.asin(Math.min(1,min))-Math.asin(Math.max(-1,forward.y));
        q.premultiply(new T.Quaternion().setFromAxisAngle(side.normalize(),pitch));
      }
  }
  const place=(b,p,other)=>{const hk=p.s>2.5?Math.min(1,(p.s-1.4)/10):0,sp=p.s>2.5?1.4:p.s;b.R.forEach(L=>{L.hk=hk;L.hook=hk?V(0,-1,-.35).applyQuaternion(p.q):null});const q=p.q,h=p.v[0],rt=V(1,0,0).applyQuaternion(q),at=(x,y,z)=>V(x,y,z).applyQuaternion(q).add(h);b.trunk.position.copy(h);b.trunk.quaternion.copy(q);
    const bend=b.upper.quaternion;
    if(p.spine) bend.copy(p.spine); else bend.identity();
    b.flex(bend);
    const upperRight=V(1,0,0).applyQuaternion(bend).applyQuaternion(q);
    [1,-1].forEach((k,i)=>{setLimb(b.R[i],p.v[9+i],p.v[1+i],p.v[5+i],other,u=>upperRight.clone().cross(u).negate().addScaledVector(upperRight,k*.55).add(V(0,-.25,0)),{e:p.v[6-i],k:p.v[2-i]});
      setLimb(b.R[2+i],at(k*8.5,0,0),p.v[3+i],p.v[7+i],other,u=>rt.clone().cross(u).addScaledVector(rt,k*sp))});
    b.R.forEach((L,i)=>{
      const q=L.e.quaternion;
      if(p.ends)q.copy(p.ends[i]);
      clearMat(q,L.leg,L.e.position.y);
    });
    const bendQ=q.clone().multiply(bend),chestUp=UP.clone().applyQuaternion(bendQ);
    const waist=at(0,23,0),back=V(0,0,1).applyQuaternion(bendQ);
    // Render the same sockets and endpoints as the contact solver. Skip
    // mesh-only articulation while making the cached orientation track.
    if(b.face)b.R.forEach((L,i)=>{
      const a=L.t.position,k=L.j.position,e=L.e.position;
      const upper=k.clone().sub(a).normalize(),lower=e.clone().sub(k).normalize();
      const bend=upper.angleTo(lower),normal=upper.clone().cross(lower);
      if(L.leg){
        const front=upper.clone().sub(lower);
        const forward=V(0,0,1).applyQuaternion(L.e.quaternion);
        const axis=upper.clone().add(lower).normalize();
        forward.addScaledVector(axis,-forward.dot(axis)).normalize();
        front.normalize().lerp(forward,1-T.MathUtils.smoothstep(bend,.1,.65)).normalize();
        L.cap.position.copy(k).addScaledVector(front,4.5);
        L.cap.quaternion.setFromUnitVectors(V(0,0,1),front);
      }else{
        const base=V(7*L.side,21,-2).applyQuaternion(bendQ).add(waist);
        lay(L.collar,base,a);
        const raise=T.MathUtils.smoothstep(upper.dot(chestUp),-.55,.95);
        L.blade.position.copy(base).lerp(a,.32).addScaledVector(chestUp,-8+2*raise)
          .addScaledVector(back,4.8);
        L.blade.quaternion.copy(bendQ).multiply(new T.Quaternion()
          .setFromAxisAngle(V(0,0,1),-L.side*raise*.58));
        // Carry forearm pronation down to the cuff independently of elbow bend.
        const across=V(1,0,0).applyQuaternion(L.e.quaternion);
        across.addScaledVector(lower,-across.dot(lower));
        if(across.lengthSq()>1e-6){
          across.normalize();
          const distal=new T.Quaternion().setFromRotationMatrix(new T.Matrix4()
            .makeBasis(across,lower,across.clone().cross(lower)));
          L.c.quaternion.copy(distal);
          L.l.quaternion.copy(distal);
          L.l.scale.x=.97;L.l.scale.z=1.03;
        }
      }
      if(normal.lengthSq()>1e-6){
        normal.normalize();
        L.u.quaternion.setFromRotationMatrix(new T.Matrix4()
          .makeBasis(normal,upper,normal.clone().cross(upper)));
        const shape=.035*T.MathUtils.smoothstep(bend,.18,1.6);
        L.u.scale.x=1+shape;L.u.scale.z=1-shape;
      }
    });
    b.head=V(0,50,0).applyQuaternion(bend).addScaledVector(UP,23).applyQuaternion(q).add(h);
    b.face?.(crossface(p,other,b.head,bendQ),
      .12*T.MathUtils.smoothstep(-chestUp.y,0,.85)*T.MathUtils.smoothstep(b.head.y,12,25));
    if(b.person?.skin.visible)b.person.pose(b,p)};
  // Pressure on the side of the jaw turns the face away from it. Only a shoulder or biceps driving in from
  // above counts, so an arm wrapped around the neck from behind leaves the head alone. -1 to 1, + looks left.
  function crossface(p,other,head,q){
    if(!other)return 0;
    const back=q.clone().invert();let turn=0;
    for(let i=0;i<2;i++){
      const s=other.v[9+i],e=other.v[1+i],c=new T.Line3(s,s.clone().lerp(e,.7)).closestPointToPoint(head,true,new T.Vector3());
      const above=T.MathUtils.smoothstep(s.y-head.y,3,11),d=c.sub(head),gap=d.length()-17;d.applyQuaternion(back);
      turn+=Math.sign(d.x)*T.MathUtils.smoothstep(Math.abs(d.x),3,8)*(1-T.MathUtils.smoothstep(gap,0,6))*above;
    }
    return T.MathUtils.clamp(turn,-1,1);
  }
  // unpack a move: per body 11 points (hip, 2 elbows, 2 knees, 2 hands, 2 feet, 2 shoulders), a rotation and the knee spread
  const ints=s=>new Int16Array(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
  // library clips hold every second frame: put the one between back, halfway
  const fat=(n,w)=>{const o=new Int16Array(n.length*2-w);for(let i=0;i<n.length;i+=w){o.set(n.subarray(i,i+w),i*2);if(i)for(let j=0;j<w;j++)o[i*2-w+j]=(n[i-w+j]+n[i+j])/2}return o};
  // the other side: z flips, every right limb becomes a left one and the other way round
  let MIR=false;try{MIR=localStorage.getItem('bjj-side')==='1'}catch{}
  const TWIN=[0,2,1,4,3,6,5,8,7,10,9],HALF=new T.Quaternion(0,1,0,0),other=n=>n.replace(/^(p?)([RL])(?=[a-z])/,(_,p,s)=>p+(s==='R'?'L':'R'));
  const flat3=v=>V(v.x,v.y,-v.z),spun=q=>new T.Quaternion(-q.x,-q.y,q.z,q.w).multiply(HALF);
  const mirrored=p=>({v:TWIN.map(k=>flat3(p.v[k])),q:spun(p.q),s:p.s,spine:p.spine&&new T.Quaternion(p.spine.x,-p.spine.y,-p.spine.z,p.spine.w),ends:p.ends&&[1,0,3,2].map(i=>spun(p.ends[i])),
    grip:p.grip&&[1,0].map(i=>({e:flat3(p.grip[i].e),q:spun(p.grip[i].q),c:p.grip[i].c})),loads:p.loads?.map(l=>({...l,pos:flat3(l.pos),dir:flat3(l.dir)}))});
  const cache={},load=(id,mir=MIR)=>mir?cache[id+'|']||(cache[id+'|']=(({F,at,c})=>({F:F.map(f=>f.map(mirrored)),at,c:c.map(l=>l.map(c=>({...c,a:other(c.a),b:other(c.b),p:[c.p[0],c.p[1],-c.p[2]]})))}))(load(id,false))):cache[id]||(cache[id]=(()=>{const m=A[id]||{d:LINKS[id],i:[],c:[]},n=m.half?fat(ints(m.d),76):ints(m.d),F=[];
    for(let i=0;i<n.length;i+=76)F.push([0,38].map(o=>{const a=n.subarray(i+o,i+o+38);return {v:Array.from({length:11},(_,k)=>V(a[k*3]/40,a[k*3+1]/40,a[k*3+2]/40)),q:new T.Quaternion(a[33],a[34],a[35],a[36]).normalize(),s:a[37]/1000}}));
    // library clips keep the spine and foot tracks packed beside the joints
    if(m.x&&!m.spine){const t=m.half?fat(ints(m.x),20):ints(m.x);m.spine=[];m.feet=[];for(let i=0;i<t.length;i+=10){m.spine.push(...t.subarray(i,i+4));m.feet.push(...t.subarray(i+4,i+10))}}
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
    // Near full extension, the elbow plane can flip by 180 degrees in
    // a single frame. Bound rotation on a cached track in both directions
    // so random seeking and backwards playback use the same orientation.
    // Use a scratch rig here: loading a link must not move either player.
    const scratch=()=>({position:new T.Vector3(),quaternion:new T.Quaternion(),scale:new T.Vector3()});
    const dummy={trunk:scratch(),upper:scratch(),flex:()=>{},R:you.R.map(({leg,side})=>({
      leg,side,t:scratch(),u:scratch(),j:scratch(),l:scratch(),c:scratch(),e:scratch(),
      toes:{rotation:{}},fingers:[]
    }))};
    // Read independent left/right instep tracks before smoothing. The
    // resulting quaternions travel with the existing seek and flow tracks.
    F.forEach((pair,k)=>pair.forEach((p,j)=>{
      if(m.feet)for(let side=0;side<2;side++){
        dummy.R[2+side].aim=V(0,0,0).fromArray(m.feet,k*12+j*6+side*3).normalize();
      }
      place(dummy,p,pair[1-j]);
      p.ends=dummy.R.map(L=>L.e.quaternion.clone());
    }));
    for(let pass=0;pass<8;pass++){
      const direction=pass%2?-1:1;
      for(let k=direction===1?1:F.length-2;k>=0&&k<F.length;k+=direction){
        F[k].forEach((p,j)=>p.ends.forEach((q,i)=>{
          const prev=F[k-direction][j].ends[i];
          const excess=prev.angleTo(q)-.42;
          if(excess>0){
            q.rotateTowards(prev,excess*.6);
            clearMat(q,i>1,p.v[5+i].y);
          }
        }));
      }
    }
    grips(F,m);
    return {F,at:m.i,c:m.c.map(l=>l.filter(c=>!c.q))}})());
  // How each hand holds on, for the one-piece bodies: turn the palm to the nearest surface within reach, on either
  // person, then close the fingers and thumb until they touch it. Smoothed over time so nothing pops.
  const near=(P,a,b,ra,rb)=>{const d=b.clone().sub(a),t=T.MathUtils.clamp(P.clone().sub(a).dot(d)/(d.lengthSq()||1),0,1),c=a.clone().addScaledVector(d,t);return {gap:P.distanceTo(c)-(ra+(rb-ra)*t),c}};
  function shapes(p){
    const q=p.q,at=(x,y,z)=>V(x,y,z).applyQuaternion(q).add(p.v[0]),chest=q.clone().multiply(p.spine||new T.Quaternion()),waist=at(0,23,0),up=(x,y,z)=>V(x,y,z).applyQuaternion(chest).add(waist);
    // each one is a tapered tube: two ends, two radii, and the body part it stands for
    const o={arm:[],leg:[],body:[]};
    [1,-1].forEach((k,i)=>{const s=i?'L':'R',e=p.v[5+i],w=e.clone().sub(p.v[1+i]).normalize();
      o.arm.push([[p.v[9+i],p.v[1+i],6.6,5.2,s+'u'],[p.v[1+i],p.v[1+i].clone().lerp(e,.82),5.4,4.1,s+'f'],[p.v[1+i].clone().lerp(e,.82),e,3,2.7,s+'f'],[e,e.clone().addScaledVector(w,6),2.4,2.4,s+'h']]);
      const toe=V(0,0,13).applyQuaternion(p.ends[2+i]).add(p.v[7+i]);o.leg.push([at(k*8.5,0,0),p.v[3+i],9.4,7.4,s+'t'],[p.v[3+i],p.v[7+i],7.2,4.6,s+'s'],[p.v[7+i],toe,3.8,2.6,s+'k']);
      o.body.push([at(k*5.5,2,0),at(k*5.5,20,0),10.5,10,'W'],[up(k*7,4,0),up(k*7,18,0),10.5,10,'C']);});
    o.head=[[up(0,30,1),up(0,40,1),6,6,'N'],[up(0,47,.5),up(0,53,.5),9.3,9.3,'H']];return o}
  function grips(all,m){
    const D=window.PERSON,wrap=m.wrap||0;if(!D)return;
    // every other frame is enough, the ones between are blended
    const F=all.filter((_,f)=>f%2===0||f===all.length-1);
    // the contacts marked on a move say what a hand is there for, so near those steps it prefers that body part
    const wants=(f,j,hand)=>{const o={};(m.c||[]).forEach((list,k)=>{const close=1-Math.abs(f-m.i[k])/(wrap&&f>m.i[k]?9:18);for(const c of list||[]){
      // with wrap on, a grip that two steps in a row share stays closed all the way between them, and one that ends lets go promptly
      const w=wrap&&f>m.i[k]&&f<m.i[k+1]&&m.c[k+1]?.some(x=>x.a===c.a&&x.b===c.b&&x.o===c.o)?1:close;if(w<=0)continue;if(c.w){if(j===1&&c.a===hand)o['1'+c.b]=Math.max(o['1'+c.b]||0,w);continue}const own=c.o?0:1;
      if(j===0&&c.a===hand)o[own+c.b]=Math.max(o[own+c.b]||0,w);if(j===own&&c.b===hand)o['0'+c.a]=Math.max(o['0'+c.a]||0,w)}});return o};
    // a move can ask for a palm to face the mat: how strongly, step by step
    const down=(f,j,hand)=>{const l=j===0&&m.palm?.[hand];if(!l)return 0;let k=0;while(k<m.i.length-2&&f>m.i[k+1])k++;return l[k]+(l[k+1]-l[k])*T.MathUtils.smoothstep(f,m.i[k],m.i[k+1])};
    const rel=(s,a,b)=>{const A=D.bones[a+s],B=D.bones[b+s],d=V(B.o[0]-A.o[0],B.o[1]-A.o[1],B.o[2]-A.o[2]),m=D.bones['hand'+s].m;return V(d.dot(V(m[0],m[1],m[2])),d.dot(V(m[3],m[4],m[5])),d.dot(V(m[6],m[7],m[8])))};
    const G={R:0,L:0};for(const s of 'RL'){const g3=rel(s,'g2','g3'),t2=rel(s,'t1','t2');G[s]={g1:rel(s,'hand','g1'),g2:rel(s,'g1','g2'),g3,tip:g3.clone().multiplyScalar(.95),t1:rel(s,'hand','t1'),t2,tt:t2.clone().multiplyScalar(1.1)}}
    const X=V(1,0,0),Y=V(0,1,0),flat=(v,u)=>v.clone().addScaledVector(u,-v.dot(u)),spin=(x,a)=>new T.Quaternion().setFromAxisAngle(x,a);
    const tracks=[0,1].flatMap(j=>[0,1].map(i=>({j,i,K:[]})));
    F.forEach((pair,at)=>{const S=pair.map(shapes),frame=Math.min(at*2,all.length-1);tracks.forEach(({j,i,K})=>{
      const p=pair[j],a=p.v[9+i],k=p.v[1+i];let e=p.v[5+i],w=e.clone().sub(k).normalize();
      const ask=wants(frame,j,(i?'L':'R')+'h'),also=wants(frame,j,(i?'R':'L')+'h'),busy=o=>Math.max(0,...Object.entries(o).filter(([k])=>!(k[0]===''+j&&k[2]==='h')).map(([,w])=>w));
      const lock=clasp(e,w,{e:p.v[6-i],k:p.v[2-i]}),on=lock?lock.on*(1-T.MathUtils.smoothstep(Math.max(busy(ask),busy(also)),.1,.6)):0;if(on){e=e.clone().lerp(lock.at,on);w=e.clone().sub(k).normalize()}
      const mine=[...S[j].leg,...S[j].arm[1-i]],solid=[...S[1-j].arm.flat(),...S[1-j].leg,...S[1-j].body,...S[1-j].head,...mine],want=ask,P=e.clone().addScaledVector(w,4.5);
      let gap=1e9,n=null,goal=null,job=null,sum=V(0,0,0);for(const c of solid){const h=near(P,...c),d=h.c.sub(P);h.gap-=8*(want[(mine.includes(c)?j:1-j)+c[4]]||0);if(h.gap<gap){gap=h.gap;goal=c}
        const w=want[(mine.includes(c)?j:1-j)+c[4]]||0;if(w>.45&&(!job||h.gap<job.gap))job={gap:h.gap,c,d,who:mine.includes(c)?j:1-j}
        // surfaces that are almost as close share the say, so the palm doesn't flip between them
        sum.addScaledVector(d.normalize(),Math.exp(-Math.max(-4,h.gap)/1.6))}
      if(job){goal=job.c;sum.normalize().lerp(job.d.normalize(),.8)}
      const pd=down(frame,j,(i?'L':'R')+'h');n=sum.normalize();if(pd)n.lerp(V(0,-1,0),pd*.92).normalize();const post=(1-T.MathUtils.smoothstep(e.y+3*w.y,5.5,10))*T.MathUtils.smoothstep(-w.y,.15,.5),hold=(1-T.MathUtils.smoothstep(gap,3.5,10))*(1-post)*(1-on),old=p.ends[i];
      let q=old.clone();if(on)q.slerp(lock.q,on);
      if(hold>0){
        const y0=Y.clone().applyQuaternion(old),z0=V(0,0,1).applyQuaternion(old);
        let y=flat(w,n);
        // a move can ask for hands that wrap across the limb they hold, so the fingers hook over it (wrap, 0 to 1)
        if(wrap&&job){const c=job.c[1].clone().sub(job.c[0]).cross(n).normalize();if(c.dot(w)<0)c.negate();y.normalize().lerp(c,wrap*T.MathUtils.smoothstep(want[job.who+job.c[4]]||0,.45,.9))}
        const thin=y.length();y.addScaledVector(flat(y0,n).add(flat(z0,n).multiplyScalar(-.35)),(1-T.MathUtils.smoothstep(thin,.15,.5))*.6).normalize();
        const bend=w.angleTo(y),most=y.dot(n)<0?1.1:1.15;if(bend>most)y=w.clone().lerp(y,0).applyAxisAngle(w.clone().cross(y).normalize(),most);
        let z=flat(n,y).normalize(),x=y.clone().cross(z);
        const m=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));q.slerp(m,hold)}
      // a hand posted on the mat lies flat, fingers pointing the way the arm leans
      if(post>0&&!on){const y=V(w.x,0,w.z).multiplyScalar(1.4).add(flat(Y.clone().applyQuaternion(old),UP).multiplyScalar(.6));if(y.length()<.15)y.set(0,0,1).applyQuaternion(p.q).setY(0).negate();y.normalize();
        // on your back with the hand up by your head, the back of the hand is what rests on the mat
        const face=V(0,0,-1).applyQuaternion(p.q).y,z=V(0,face>.6&&w.dot(UP.clone().set(0,1,0).applyQuaternion(p.q))>.3?1:-1,0);
        q.slerp(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(y.clone().cross(z),y,z)),post)}
      K.push({q,e,w,hold,on,post,solid,goal,pd,who:job?.who,fold:job&&job.who===j&&job.c[4][1]==='u'?job.c[4][0]+'f':null,want:busy(ask)})})});
    // with wrap on, a hand of yours that lets go travels straight to its next grip, keeping its angle to the forearm
    if(wrap)for(const {j,K} of tracks)for(let a=0;!j&&a<K.length;a++)if(K[a].want<.45){let b=a;while(b<K.length&&K[b].want<.45)b++;const A=K[a-1],B=K[b];
      if(A&&B)for(let f=a;f<b;f++){const v=K[f],from=u=>new T.Quaternion().setFromUnitVectors(u.w,v.w).multiply(u.q);v.q=from(A).slerp(from(B),T.MathUtils.smoothstep(f,a-1,b));v.hold=0}
      a=b}
    // hold the turn to a natural speed in both directions, smooth it, then close the fingers on what is there
    for(const {K} of tracks)for(let pass=0;pass<24;pass++){const dir=pass%2?-1:1;for(let f=dir>0?1:K.length-2;f>=0&&f<K.length;f+=dir){const over=K[f-dir].q.angleTo(K[f].q)-.3;if(over>0)K[f].q.rotateTowards(K[f-dir].q,over*.6)}}
    const soft=(K,get,r)=>K.map((_,f)=>{let t=0,o=null;for(let d=-r;d<=r;d++){const v=K[f+d];if(!v)continue;const g=Math.exp(-d*d/(r*r*.4));t+=g;o=get(v,g,o)}return [o,t]});
    const turns=tracks.map(({K})=>soft(K,(v,g,o)=>{if(!o)return [v.q.x*g,v.q.y*g,v.q.z*g,v.q.w*g];const c=o[0]*v.q.x+o[1]*v.q.y+o[2]*v.q.z+o[3]*v.q.w<0?-g:g;return [o[0]+v.q.x*c,o[1]+v.q.y*c,o[2]+v.q.z*c,o[3]+v.q.w*c]},3).map(([o])=>new T.Quaternion(...o).normalize()));
    tracks.forEach(({K},t)=>K.forEach((v,f)=>{v.q=turns[t][f];const o=v.e.clone().addScaledVector(v.w,-1.5),at=(x,y,z)=>V(x,y,z).applyQuaternion(v.q).add(o);v.palm=[1.9,-1.9].flatMap(x=>[[at(x,1.5,0),at(x,6.4,0),1.5,1.5,'h'],[at(x,6.4,0),at(x,10.5,2),1.2,1,'h']])}));
    // a hand on your own biceps closes on the biceps, even with that arm folded over it
    tracks.forEach(({K},t)=>K.forEach((v,f)=>{v.near=[...v.solid.filter(c=>c[4][1]!=='h'&&!(v.fold&&c[4]===v.fold)),...tracks.flatMap((o,n)=>n===t?[]:o.K[f].palm)]}));
    for(const {j,i,K} of tracks){const s=i?'L':'R',g=G[s],side=i?-1:1;
      K.forEach(v=>{const o=v.e.clone().addScaledVector(v.w,-1.5),into=(P,q)=>P.clone().applyQuaternion(q),dist=P=>{let d=P.y-.2;for(const c of v.near){const h=near(P,...c).gap;if(h<d)d=h}return d};
        // lift the palm off anything it is sunk into, or bring it all the way onto what it holds
        const heel=V(0,3,0),mid=V(0,6.4,0),back=V(0,0,-1).applyQuaternion(v.q),d=V(0,0,0),spot=x=>o.clone().add(d).add(into(x,v.q));
        if(!v.on){for(let t=0;t<4;t++){const g=Math.min(dist(spot(heel)),dist(spot(mid)));if(g>=1.4||d.length()>3)break;d.addScaledVector(back,1.4-g)}
          if(!d.length()&&v.hold>0){const c=spot(V(0,5,1)),h=near(c,...v.goal);d.copy(h.c).sub(c).setLength(T.MathUtils.clamp(h.gap-.4,0,4.5+6*v.want)*v.hold)}
          if(v.post)d.lerp(V(0,-T.MathUtils.clamp(o.y-2.4,-2,8.5),0),v.post)}
        // palm down means on top of what it holds, not beside it
        if(v.pd>.01&&v.goal&&!v.on){const c=o.clone().add(into(V(0,5,1),v.q)),h=near(c,...v.goal),r=c.distanceTo(h.c)-h.gap;d.lerp(h.c.add(V(0,r+.3,0)).sub(c).clampLength(0,9),v.pd*Math.min(1,v.want*1.5))}
        o.add(d);
        const wide=v.fold?[.6,-.6]:[0,2.3,-2.3],hit=(P,q)=>Math.min(...wide.map(x=>dist(P.clone().add(into(V(x,0,0),v.q)))));
        const reach=Math.max(v.hold,v.post),close=cap=>{let base=o.clone().add(into(g.g1,v.q)),q=v.q.clone(),felt=false;
          const out=[[g.g2,-.35,1.35,.28],[g.g3,0,1.5,.42],[g.tip,0,1.0,.25]].map(([bone,lo,hi,rest])=>{
            let a=lo;for(;a<hi;a+=.07){const qq=q.clone().multiply(spin(X,a+.07)),end=base.clone().add(into(bone,qq)),half=base.clone().add(into(bone.clone().multiplyScalar(.6),qq));if(Math.min(hit(end),hit(half))<1.05){felt=true;break}}
            a=rest+(Math.min(a,cap)-rest)*reach;q.multiply(spin(X,a));base.add(into(bone,q));return a});return [out,felt]};
        // with nothing to close on, stay loosely curled instead of making a fist
        let [curls,felt]=close(9);if(!felt)curls=close(.6)[0];if(v.fold)curls=curls.map((x,n)=>Math.max(x,[.2,.45,.4][n]*v.want));
        let th=0,met=false;const tb=o.clone().add(into(g.t1,v.q));for(;th<.8;th+=.08){const qq=v.q.clone().multiply(spin(Y,-side*(th+.08))),m=tb.clone().add(into(g.t2,qq)),e=m.clone().add(into(g.tt,qq));if(Math.min(dist(m),dist(e))<1){met=true;break}}if(!met)th=Math.min(th,.45);
        v.c=[...curls,.15+(th-.15)*reach,d.x,d.y,d.z]});
      const C=soft(K,(v,g,o)=>v.c.map((x,n)=>(o?o[n]:0)+x*g),3);
      K.forEach((v,f)=>{const c=C[f][0].map(x=>x/C[f][1]);if(v.on){const lock=[.95,1.05,.6,.5,0,0,0];c.forEach((x,n)=>c[n]=x+(lock[n]-x)*v.on)}const e=v.e.clone().add(V(c[4],c[5],c[6]));if(v.want&&v.goal&&!v.on){const m=V(0,5,1).applyQuaternion(v.q).add(e).addScaledVector(v.w,-1.5),h=near(m,...v.goal);if(h.gap>.4)e.add(h.c.sub(m).setLength((h.gap-.4)*T.MathUtils.smoothstep(v.want,.3,.9)))}
        (F[f][j].grip??=[])[i]={q:v.q,c:c.slice(0,4),e}})}
    // an arm that is being held may have moved to its own grip, so follow it
    tracks.forEach(({j,i,K})=>K.forEach((v,f)=>{const part=v.goal?.[4];if(!v.want||v.on||v.who==null||!/^[RL][ufh]$/.test(part))return;
      const p=F[f][v.who],n=part[0]==='L'?1:0,G=p.grip[n],k=p.v[1+n].clone().addScaledVector(G.e.clone().sub(p.v[5+n]),.45),me=F[f][j].grip[i];
      const m=V(0,5,1).applyQuaternion(v.q).add(me.e).addScaledVector(v.w,-1.5),h=part[1]==='u'?near(m,p.v[9+n],k,6.4,5):near(m,k,G.e,5,2.7);if(h.gap>.2)me.e.add(h.c.sub(m).setLength((h.gap-.2)*T.MathUtils.smoothstep(v.want,.3,.9)))}));
    all.forEach((pair,f)=>pair.forEach((p,j)=>{if(!p.grip)p.grip=[0,1].map(i=>mixGrip(all[f-1][j].grip[i],all[f+1][j].grip[i],.5))}));
  }
  const mixGrip=(a,b,e)=>({e:a.e.clone().lerp(b.e,e),q:a.q.clone().slerp(b.q,e),c:a.c.map((x,i)=>x+(b.c[i]-x)*e)});
  const mixLoad=(a,b,t)=>{
    if(!a.load || !b.load || a.pos.distanceTo(b.pos)>26 || a.dir.dot(b.dir)<0){
      const c=t<.5?a:b;
      return {...c,load:c.load*Math.abs(2*t-1)};
    }
    return {pos:a.pos.clone().lerp(b.pos,t),dir:a.dir.clone().lerp(b.dir,t).normalize(),load:a.load+(b.load-a.load)*t};
  };
  const mix=(a,b,e)=>({grip:a.grip&&b.grip?a.grip.map((g,i)=>mixGrip(g,b.grip[i],e)):undefined,ends:a.ends?.map((q,i)=>q.clone().slerp(b.ends[i],e)),loads:b.loads&&a.loads?.map((v,i)=>mixLoad(v,b.loads[i],e)),spine:a.spine?.clone().slerp(b.spine,e),v:a.v.map((x,i)=>x.clone().lerp(b.v[i],e)),q:a.q.clone().slerp(b.q,e),s:a.s+(b.s-a.s)*e});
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
  const sideBtn=document.createElement('button');sideBtn.type='button';sideBtn.className='flipside';sideBtn.textContent='Other side';sideBtn.setAttribute('aria-pressed',MIR);cv.after(sideBtn);
  sideBtn.addEventListener('click',e=>{e.stopPropagation();if(box.dispatchEvent(new CustomEvent('side',{bubbles:true,cancelable:true})))W.side(!MIR,true)});
  let az=.5,el=.36,box=null,S=[],li=[],cur=0,path=[],cons=[],mv=null,swap=false,once=false,shownPose=null,t0=0,run=true,dirty=true,cx=200,cy=42,cz=0,dist=430,goal=null,loose=false;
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
  const put=f=>{shownPose=f;showLoads();place(you,f[swap?1:0],f[swap?0:1]);place(them,f[swap?0:1],f[swap?1:0]);dirty=true};
  const face=v=>{const a=MIR?Math.PI-v[0]:v[0];return [a+2*Math.PI*Math.round((az-a)/(2*Math.PI)),v[1]]};
  const fin=()=>once&&STOP[box.dataset.anim]!=null?STOP[box.dataset.anim]:S.length-1;
  const btn=()=>box.querySelector('[data-p="0"]');
  const mark=()=>{[...li].forEach((e,j)=>e.classList.toggle('on',j===cur));const p=btn();if(p)p.textContent=run?'Pause':'Play'};
  const stepTo=n=>{const m=S.length,cut=n>=m||n<0||calm.matches;n=(n+m)%m;t0=performance.now();litOn=false;dim();
    if(cut){path=[];put(S[n]);flash()}else{const a=mv.at[cur],b=mv.at[n],F=mv.F.slice(Math.min(a,b),Math.max(a,b)+1);if(b<a)F.reverse();F[0]=shownPose;path=F}cur=n;mark();const v=TURN[box.dataset.anim]?.[n];if(v)goal=face(v);if(cut)flash()};
  const render=()=>{const w=wrap.clientWidth,h=wrap.clientHeight;if(!w)return;sideBtn.hidden=w<220;const z=ren.getSize(new T.Vector2());if(z.x!==w||z.y!==h){ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
    const d=dist*Math.max(1,(FL.on||ST.on?.95:1.25)/cam.aspect);cam.position.set(cx+d*Math.sin(az)*Math.cos(el),cy+d*Math.sin(el),cz+d*Math.cos(az)*Math.cos(el));cam.up.set(0,1,0);cam.lookAt(cx,cy-(FL.on?16:0),cz);ren.render(sc,cam);if(ST.on)ST.pins.forEach(({el,at})=>{const v=spots(at).project(cam);el.style.transform=`translate(${Math.max(20,Math.min(w-20,(v.x+1)/2*w))}px,${Math.max(20,Math.min(h-20,(1-v.y)/2*h))}px) translate(-50%,-50%)`});
    if(ST.on&&ST.draw)ST.draw(ST.marks.map(m=>{const c=spots(m.at),[t,k]=(m.to||'-').split(':'),d=t==='up'?V(0,1,0):t==='down'?V(0,-1,0):k?spot(k).sub(c).multiplyScalar(t==='from'?-1:1):V(0,0,0),n=d.length();if(n)d.multiplyScalar(46/n);const a=t==='down'?c.clone().sub(d):c,b=a.clone().add(d);return [a,b,c].flatMap(v=>{v=v.clone().project(cam);return [(v.x+1)/2*w,(1-v.y)/2*h]})}),w,h);
    const q=[you,them].map(b=>{const v=b.head.clone().project(cam);return {x:(v.x+1)/2*w,y:(1-v.y)/2*h}}),near=Math.abs(q[0].x-q[1].x)<58&&Math.abs(q[0].y-q[1].y)<34,l=q[0].x<=q[1].x?0:1;
    q.forEach((p,i)=>{let x=p.x+(near?(i===l?-34:34):0),y=p.y-(near?26:30);tags[i].style.transform=`translate(${Math.max(26,Math.min(w-30,x))}px,${Math.max(4,y)}px) translate(-50%,-50%)`})};
  // ---- free flow
  const FL={on:false,q:[],seg:null,rate:1,last:0};
  const say=(type,x)=>box.dispatchEvent(new CustomEvent('flow',{bubbles:true,detail:{type,...x}}));
  // a clip can start before its first step (at[0] above 0): the way in, which plays when the move begins
  const poseOf=(ref,mir)=>{const [id,i,sw]=ref.split(':'),m=load(id,mir),f=m.F[+i?m.at[Math.min(+i,m.at.length-1)]:0];return sw==='1'?[f[1],f[0]]:f};
  const KP=[0,3,4,7,8,9,10],pointsOf=f=>f.flatMap(p=>KP.map(k=>p.v[k]));
  // turn and slide b on the mat so it lines up with a
  const fit=(a,b)=>{const P=pointsOf(a),Q=pointsOf(b),mid=X=>X.reduce((t,v)=>t.add(v),V(0,0,0)).divideScalar(X.length),p=mid(P),q=mid(Q);let c=0,x=0;P.forEach((u,i)=>{const ax=u.x-p.x,az=u.z-p.z,bx=Q[i].x-q.x,bz=Q[i].z-q.z;c+=ax*bx+az*bz;x+=ax*bz-az*bx});
    const R=new T.Quaternion().setFromAxisAngle(UP,Math.atan2(x,c));p.y=q.y=0;return {R,t:p.sub(q.applyQuaternion(R))}};
  const shift=(f,X)=>f.map(p=>({...p,ends:p.ends?.map(q=>X.R.clone().multiply(q)),grip:p.grip?.map(g=>({...g,e:g.e.clone().applyQuaternion(X.R).add(X.t),q:X.R.clone().multiply(g.q)})),v:p.v.map(v=>v.clone().applyQuaternion(X.R).add(X.t)),q:X.R.clone().multiply(p.q)}));
  const flat=f=>f.map(p=>p.spine?p:{...p,spine:new T.Quaternion()});
  const apart=(a,b)=>{const P=pointsOf(a),Q=pointsOf(b);return Math.sqrt(P.reduce((t,v,i)=>t+v.distanceToSquared(Q[i]),0)/P.length)};
  const expand=it=>{const out=[];
    if(it.clip){const m=load(it.clip,it.m),s=it.from||0,end=Math.min(it.end??9,m.at.length-1),a=m.F[s?m.at[s]:0],X=fit(shownPose,a);
      for(let i=s;i<=end;i++){const f=i>s||!s?m.F.slice(i?m.at[i-1]:0,m.at[i]+1).map(g=>shift(g,X)):[shift(a,X)];out.push({f,ms:f.length>1?Math.max(850,Math.min(i?2200:3000,f.length*42)):450,step:i,id:it.clip,cons:m.c[i].map(c=>({...c,p:V(...c.p).applyQuaternion(X.R).add(X.t).toArray()})),hold:650})}}
    else{const L=window.LINKS?.[it.link];if(L){const F=load(it.link,it.m).F,X=fit(shownPose,F[0]);out.push({f:F.map(g=>shift(g,X)),ms:/:0:/.test(it.to+':')&&load(it.to.split(':')[0]).at[0]?2300:1500})}
      out.push({to:it.to,m:it.m,ms:420});}
    if(it.land)out[out.length-1].land=it.land;return out};
  const begin=now=>{while(!FL.seg&&FL.q.length){const n=FL.q.shift();if(!n.ms){FL.q.unshift(...expand(n));continue}
      const s=FL.seg=n;if(s.to){const g=poseOf(s.to,s.m);s.f=[shift(g,fit(shownPose,g))]}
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
  const spot=code=>{if(MIR)code=other(code);const b=code[0]==='p'?1:0,k=b?code.slice(1):code,p=shownPose[b],v=p.v,q=p.q,up=y=>V(0,y,0).applyQuaternion(q).add(v[0]),mid=(a,c)=>a.clone().lerp(c,.5),i=k[0]==='L'?1:0;
    const at={h:()=>v[5+i],k:()=>v[7+i],e:()=>v[1+i],n:()=>v[3+i],f:()=>mid(v[1+i],v[5+i]),u:()=>mid(v[9+i],v[1+i]),t:()=>mid(v[0],v[3+i]),s:()=>mid(v[3+i],v[7+i])};
    return k.length===2?at[k[1]]().clone():k==='W'?up(5):k==='C'?up(38):k==='N'?up(56):up(73)};
  const spots=c=>c.map(spot).reduce((a,v)=>a.add(v),V(0,0,0)).divideScalar(c.length);
  const litParts=c=>c.flatMap(k=>{if(MIR)k=other(k);const b=k[0]==='p'?them:you,n=k.replace('p','');return b.part[n]||b.part[n[0]+(n[1]==='e'?'f':'s')]||[]});
  // look for the nearest camera angle where nothing hides the spot
  const ray=new T.Raycaster(),clearView=p=>{you.g.updateMatrixWorld(true);them.g.updateMatrixWorld(true);let best=null;for(let i=0;i<12;i++)for(const e of [.35,.85,.08]){const a=az+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/6,d=V(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));ray.set(p.clone().addScaledVector(d,300),d.clone().negate());const h=ray.intersectObjects([you.g,them.g],true)[0],hid=h?Math.max(0,300-h.distance-16):0,s=hid*.05+Math.ceil(i/2)*.16+Math.abs(e-.35)*.3;if(!best||s<best.s)best={s,a,e}}return best};
  // library moves travel, so frame the two people as they are now, not the whole trip
  const snug=(f,p)=>Math.max(290,Math.min(520,(Math.max(...f.flatMap(b=>[...b.v,V(0,62,0).applyQuaternion(b.spine||new T.Quaternion()).applyQuaternion(b.q).add(b.v[0])]).map(v=>v.distanceTo(p)))+16)*3.05));
  const studyTick=now=>{const dt=Math.min(60,now-ST.last);ST.last=now;const F=mv.F,n=F.length-1;
    if(ST.go){const g=ST.go;g.t+=dt;const u=calm.matches?1:Math.min(1,g.t/g.ms),e=u*u*(3-2*u);ST.x=g.a+(g.b-g.a)*e;if(u>=1)ST.go=null;ST.dirty=true;box.dispatchEvent(new CustomEvent('study',{bubbles:true,detail:{x:ST.x}}))}
    else if(ST.loop){const l=ST.loop;l.t+=dt;const T1=Math.max(1700,(l.b-l.a)*85),t=l.t%(T1+1300),u=Math.max(0,Math.min(1,(t-500)/T1)),e=u*u*(3-2*u);ST.x=l.a+(l.b-l.a)*e;ST.dirty=true;box.dispatchEvent(new CustomEvent('study',{bubbles:true,detail:{x:ST.x,loop:1}}))}
    if(ST.dirty){const k=Math.min(n-1,Math.floor(ST.x));put(F[k].map((p,i)=>mix(p,F[k+1][i],ST.x-k)));ST.dirty=false}
    const c=ST.foc,H=shownPose.map(p=>p.v[0]),p=c?spots(c):V((H[0].x+H[1].x)/2,Math.max(34,Math.max(...shownPose.map(p=>spotTop(p)))*.45),(H[0].z+H[1].z)/2),D=c?205:A[box.dataset.anim]?.lib?snug(shownPose,p):ST.wide,k=calm.matches?1:1-Math.pow(.0022,dt/1000),was=cx+cy+cz+dist+az+el;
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
  W={
    study(b,id){b.dataset.anim=id;if(box===b){box=null;b.querySelector('.stage').classList.remove('live')}this.open(b);ST.on=true;run=false;path=[];litOn=false;dim();ST.x=0;ST.go=ST.loop=ST.foc=ST.view=null;ST.pins=[];ST.draw=null;ST.wide=dist*1.04;ST.last=performance.now();return mv.at},
    turn(i){const t=TURN[box?.dataset.anim]?.[i],v=t&&face(t);if(v&&ST.on)ST.view={a:v[0],e:v[1]}},
    pins(l){ST.pins=l;dirty=true},
    // force arrows: [{at:[parts], to:'up'|'down'|'to:PART'|'from:PART'}], draw gets screen points [from, to, part] for each
    marks(l,draw){ST.marks=l;ST.draw=draw;dirty=true},seek(x,ms){if(ms){ST.go={a:ST.x,b:x,ms,t:0};ST.loop=null}else{ST.go=ST.loop=null;ST.x=x;ST.dirty=true}},
    loop(a,b){ST.go=null;ST.loop=b>a?{a,b,t:0}:null},
    focus(c){dim();ST.foc=c;if(c)ST.view=clearView(spots(c));dirty=true},
    // the exact pose and camera on screen, to carry into another box
    snap:()=>({f:(swap?[shownPose[1],shownPose[0]]:shownPose),az,el,cx,cy,cz,dist,flowing:FL.on}),
    adopt(s){swap=false;loose=true;put(s.f);S=[s.f];cons=[[]];cur=0;path=[];run=false;({az,el,cx,cy,cz,dist}=s);if(s.flowing){ground.position.set(cx-615,0,cz);ground.scale.set(3,1,3);sun.position.set(cx-80,320,cz+200);sun.target.position.set(cx,0,cz);lines.forEach((l,i)=>{l.scale.z=3;l.position.set(Math.round(cx/120)*120+(i-1)*120,.1,cz)})}render()},
    flow(b,ref,snap){this.open(b);FL.on=true;FL.q=[];FL.seg=null;FL.last=performance.now();swap=false;run=false;path=[];S=[poseOf(ref)];cons=[[]];cur=0;put(S[0]);lines.forEach(l=>l.scale.z=3);ground.scale.set(3,1,3);ground.position.set(cx-615,0,cz);if(snap){this.adopt(snap);if(apart(snap.f,shift(poseOf(ref),fit(snap.f,poseOf(ref))))>1)FL.q.push({to:ref})}render()},
    // each step keeps the side it was queued with
    go(list){FL.q.push(...list.map(x=>({...x,m:x.m??MIR})))},
    sided:()=>MIR,
    even(ref){const a=poseOf(ref,false),b=poseOf(ref,true);return apart(a,shift(b,fit(a,b)))},
    side(on,keep){on=!!on;if(keep)try{localStorage.setItem('bjj-side',on?1:0)}catch{}if(on===MIR)return;MIR=on;sideBtn.setAttribute('aria-pressed',on);if(!box||FL.on)return;
      // the same moment, seen from the same spot
      if(ST.on){mv=load(box.dataset.anim);cons=mv.c;S=mv.at.map(i=>mv.F[i]);path=[];az=Math.PI-az;if(ST.view)ST.view.a=Math.PI-ST.view.a;cz=-cz;ST.dirty=true;dim();dirty=true;return}
      const b=box,was=loose?null:[Math.PI-az,el],at=cur,on0=run;box=null;b.querySelector('.stage').classList.remove('live');this.open(b);if(was)[az,el]=was;if(b.dataset.anim&&at){cur=at;put(S[at]);mark();flash()}run=on0;mark();dirty=true},
    // free flow: fade the scene out and back in on the other side, where nobody could really switch in place
    flip(ref){const g=shownPose.map(p=>mirrored(p)),turn=new T.Quaternion().setFromAxisAngle(UP,2*az-Math.PI),c=V(cx,0,cz),G=g.map(p=>({v:p.v.map(v=>V(v.x,v.y,v.z+2*cz).sub(c).applyQuaternion(turn).add(c))}));
      MIR=!MIR;sideBtn.setAttribute('aria-pressed',MIR);const f=poseOf(ref),to=()=>{cv.style.opacity=1;if(!FL.on)return;put(shift(f,fit(G,f)));S=[shownPose];cons=[[]];cur=0;dim()};if(calm.matches)return to();cv.style.transition='opacity .22s';cv.style.opacity=0;setTimeout(to,230)},stop(){FL.q=[];if(FL.seg)FL.seg.hold=0},rate(r){FL.rate=r},busy:()=>!!(FL.seg||FL.q.length),
    open(b){if(box===b)return;ST.on=false;ST.foc=null;dim();FL.on=false;FL.q=[];FL.seg=null;cz=0;ground.position.set(0,0,0);ground.scale.set(1,1,1);sun.position.set(120,320,200);sun.target.position.set(200,0,0);lines.forEach((l,i)=>{l.scale.z=1;l.position.set(85+i*120,.1,0)});box?.querySelector('.stage')?.classList.remove('live');if(box)[...li].forEach(e=>e.classList.remove('on'));
      box=b;const st=b.querySelector('.stage');st.append(wrap);st.classList.add('live');li=b.parentElement.querySelector('ol')?.children||[];
      const still=b.dataset.still?.split(':');swap=still?.[2]==='1';once='once' in b.dataset;mv=load(still?still[0]:b.dataset.anim);cons=mv.c;S=mv.at.map(i=>mv.F[i]);if(still){S=[S[+still[1]]||S[S.length-1]];cons=[[]]}
      const pts=S.flatMap(s=>s.flatMap(p=>[p.v[0],p.v[0].clone().add(V(0,62,0).applyQuaternion(p.spine||new T.Quaternion()).addScaledVector(UP,23).applyQuaternion(p.q)),p.v[7],p.v[8]])),xs=pts.map(p=>p.x),top=Math.max(...pts.map(p=>p.y)),lo=Math.min(...xs),hi=Math.max(...xs);cx=(lo+hi)/2;cy=top*.46;dist=Math.max(330,(hi-lo)*1.75+60,top*2.35+130);cur=0;path=[];run=!calm.matches&&!still;const own=A[still?still[0]:b.dataset.anim];if(own?.lib){const zs=pts.map(p=>p.z);const z=still?.82:1;dist=z*Math.max(300,Math.hypot(hi-lo,Math.max(...zs)-Math.min(...zs))*1.5+60,top*2.2+130)}az=0;[az,el]=face((still?SVIEW[still[0]]:VIEW[b.dataset.anim])||own?.v||[.5,.36]);goal=null;loose=false;t0=performance.now();put(S[0]);
      const control=box.querySelector('[data-force]');
      if(control)control.onclick=()=>this.force(!forces);
      this.force(false);this.fade(false);mark();flash()},
    play(d){if(d){run=false;stepTo(cur+d)}else{run=!run;if(run&&once&&cur>=fin())stepTo(0);t0=performance.now()-(run?1100:0);mark()}},
    cam(v){az=Math.atan2(Math.sin(az),Math.cos(az));const a=face(v==='top'?[0,1.5]:[0,.12]);goal=a;if(calm.matches){[az,el]=a;goal=null;dirty=true}},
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
    // swap between the simple bodies and the one-piece ones
    real(on){if(!you.person)return false;for(const b of [you,them]){b.person.skin.visible=on;b.g.visible=!on}if(shownPose)put(shownPose);dirty=true;return on},
    fade(on){for(const m of them.all){m.transparent=on;m.opacity=on?.32:1;m.depthWrite=!on;m.needsUpdate=true}box.querySelector('[data-fade]')?.setAttribute('aria-pressed',on);dirty=true}};
  // the real bodies come first, whichever screen opens the 3D
  if(realBody())W.real(true);
  return W};
// The one-piece body is the main one. The simple bodies stay available, and the choice is remembered.
const realBody=on=>{const k='bjj-simple';try{if(on==null)return localStorage.getItem(k)!=='1';localStorage.setItem(k,on?0:1)}catch{if(on==null)return true}return !!world()?.real(on)};
const openAnim=b=>{const w=world();if(w){w.open(b);return w}const s=b.querySelector('.stage');s.textContent=window.THREE?'This browser can\u2019t show 3D. The steps below still work.':'The 3D view couldn\u2019t load. Check your connection and reopen the page.'};
const mountAll=()=>{const b=document.querySelector('#card .anim');if(b)openAnim(b)};
document.addEventListener('toggle',e=>{const b=e.target.open&&e.target.querySelector(':scope>.anim');if(b)openAnim(b)},true);
