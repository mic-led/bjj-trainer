const assert=require('node:assert/strict');
const {test}=require('node:test');
const {audit,decode,sample,violations}=require('./validate');
const {look}=require('./check');
const {loc}=require('./build');
const fs=require('node:fs');
const w={};
new Function('window',fs.readFileSync(__dirname+'/../poses.js','utf8'))(w);
const {b4,b1}=w.POSES;

test('legacy frames retain a single rigid orientation',()=>{
  const [p]=decode({...b1,spine:undefined})[0],b=sample(p,p,0);
  assert.equal(b.spine,undefined);
  assert.ok(Math.abs(loc(b,0,73,0).distanceTo(b.h)-73)<1e-6);
});
test('the upper body turns around the waist without moving hip anchors',()=>{
  const F=decode(b4),p=F[b4.i[2]][0],b=sample(p,p,0);
  const rigid={...b,spine:undefined};
  assert.deepEqual(loc(b,8.5,0,0),loc(rigid,8.5,0,0));
  assert.ok(loc(b,0,73,0).distanceTo(loc(rigid,0,73,0))>1);
});
test('b4 keeps five stops and passes motion tolerances between stops',()=>{
  assert.equal(b4.i.length,5);
  assert.deepEqual(violations(audit('b4',b4,10)),[]);
});
test('invalid packed frames and broken support are rejected',()=>{
  assert.throws(()=>decode({...b4,spine:[]}),/timeline/);
  assert.throws(()=>decode({...b4,d:b4.d.slice(8)}),/frame/);
  const data=Buffer.from(b4.d,'base64');
  // Displace the planted left ankle halfway through the shrimp.
  const frame=Math.floor((b4.i[1]+b4.i[2])/2);
  const offset=frame*152+8*6;
  data.writeInt16LE(data.readInt16LE(offset)+800,offset);
  const bad=audit('b4',{...b4,d:data.toString('base64')});
  assert.ok(violations(bad).some(msg=>msg.includes('slide')));
});

const rig=require('./build');
const {swept}=require('./sweep');
const {socket,dynamics}=require('./dynamics');
test('detect a tunnel between clear endpoints and miss a separated path',()=>{
  const segment=(x,z=0)=>({a:rig.V(x,0,z),z:rig.V(x,4,z),r1:1,r2:1});
  const fixed=segment(0);
  const event=swept(rig,segment(-5),segment(101),fixed,fixed);
  assert.ok(event && event.t<.1 && event.depth>.2);
  assert.equal(swept(rig,segment(-5,3),segment(101,3),fixed,fixed),null);
});
test('both proximal joints correct excessive backward swing in local space',()=>{
  for(const i of [0,1,2,3]){
    const p=decode(b4)[0][0],b=sample(p,p,0);
    const q=b.q.clone();
    if(i<2) q.multiply(b.spine);
    b.J[i]=rig.anchor(b,i).add(rig.V(0,18,24).applyQuaternion(q));
    const error=socket(rig,b,i,1);
    assert.ok(error>0 && socket(rig,b,i)<error);
  }
});
test('contact resistance changes the trajectories of both athletes',()=>{
  function solve(resistance){
    const F=decode(b4).map(row=>row.map(p=>sample(p,p,0)));
    dynamics(rig,F,b4.i,(_,b)=>b.h.clone(),resistance);
    return F;
  }
  const a=solve(0),b=solve(1);
  for(const j of [0,1]) assert.ok(a.some((pair,k)=>pair[j].h.distanceTo(b[k][j].h)>.01));
});
test('each move has one pressure packet per articulated frame',()=>{
  for(const [id,m] of Object.entries(w.POSES)){
    if(!require('./moves/'+id).rig) continue;
    const frames=decode(m);
    assert.equal(m.spine.length,frames.length*8);
    const data=Buffer.from(m.pressure,'base64');
    assert.equal(data.length,frames.length*42);
    assert.ok(data.some(x=>x));
  }
  assert.throws(()=>decode({...b4,pressure:''}),/timeline/);
});

test('packed clips preserve clearance, frame continuity and hand locks',()=>{
  for(const [id,m] of Object.entries(w.POSES)){
    if(!require('./moves/'+id).rig) continue;
    const failures=violations(audit(id,m,10));
    assert.deepEqual(failures.filter(f=>/ (overlap|swept|jump|self|floor|floorLock) /.test(f)),[]);
  }
});

for(const [id,clip] of Object.entries(w.POSES)){
  const {rig:settings}=require('./moves/'+id);
  if(!settings?.checkHold) continue;
  test(id+' holds the finishing contacts during playback',()=>{
    const F=decode(clip);
    for(let n=clip.i.at(-2)*10;n<=clip.i.at(-1)*10;n++){
      const k=Math.floor(n/10),next=Math.min(k+1,F.length-1);
      const pair=F[k].map((p,j)=>sample(p,F[next][j],n/10-k));
      assert.ok(settings.checkHold(rig,...pair),id+' lost the hold at '+n/10);
    }
  });
}

const {settlePair,respond}=require('./anatomy');
test('articulated bodies settle under gravity, with mat support and deterministic seeking',async()=>{
  const pair=decode(b4)[0].map(p=>sample(p,p,0));
  const air=pair.map((b,i)=>{
    const offset=rig.V(300*i,200,0);
    for(const v of [b.h,...b.E,...b.J])v.add(offset);
    return b;
  });
  const floating=await settlePair(rig,air,0);
  const falling=await settlePair(rig,air);
  const repeat=await settlePair(rig,air);
  for(const j of [0,1]){
    assert.ok(floating[j].h.distanceTo(air[j].h)<.01);
    assert.ok(falling[j].h.y<air[j].h.y-.4);
    assert.ok(falling[j].h.distanceTo(repeat[j].h)<1e-5);
  }
  const grounded=decode(b4)[0].map(p=>sample(p,p,0));
  const supported=await settlePair(rig,grounded);
  assert.ok(supported[0].h.y-grounded[0].h.y>falling[0].h.y-air[0].h.y);
});
test('passive response preserves pinned roots and bounds limb corrections',async()=>{
  const initial=decode(b4)[0],pair=initial.map(p=>sample(p,p,0));
  pair[0].pin=1;
  await respond(rig,[pair],.65);
  assert.ok(pair[0].h.equals(initial[0].points[0]));
  pair.forEach((b,j)=>{
    assert.ok(Math.abs(b.q.length()-1)<1e-6);
    [...b.J,...b.E].forEach((p,i)=>assert.ok(p.distanceTo(initial[j].points[i+1])<=.976));
  });
  await assert.rejects(respond(rig,[pair],-1),/strength/);
});

test('stills read as real bodies: no limb through itself, no joint past its range',()=>{
  for(const [id,m] of Object.entries(w.POSES)){
    if(!require('./moves/'+id).still) continue;
    const worst=look(id,m);
    for(const [k,max] of Object.entries({overlap:.5,self:1,'shoulder twist':5,'hip twist':5,float:3}))
      assert.ok(!(worst[k]?.[0]>max),id+' '+k+' '+worst[k]);
  }
});
test('closed guard is closed: ankles crossed behind the back',()=>{
  // [move, stop, who has the guard]
  for(const [id,stop,g] of [['b10',0,0],['b11',0,0],['b12',0,1],['b12',1,1],['b12',2,1]]){
    const pair=decode(w.POSES[id])[w.POSES[id].i[stop]].map(p=>sample(p,p,0)),G=pair[g],O=pair[1-g];
    const local=v=>v.clone().sub(O.h).applyQuaternion(O.q.clone().invert());
    const [r,l]=[local(G.E[2]),local(G.E[3])],[rn,ln]=[local(G.J[2]),local(G.J[3])];
    assert.ok(r.z>15&&l.z>15,id+' ankles behind the back');
    assert.ok(r.distanceTo(l)<18,id+' ankles together');
    // Each shin passes the middle of the back, from its own knee toward the other side.
    assert.ok(rn.x<-20&&ln.x>20&&r.x>-9&&l.x<9,id+' ankles crossed');
    // Shoulders stay on the mat. The hips may hang only when the other person stands.
    const gap=y=>Math.min(loc(G,6,y,0).y,loc(G,-6,y,0).y)-10.8,stands=id==='b12'&&stop===2;
    assert.ok(gap(43)<(stands?12:4),id+' shoulders on the mat');
    assert.ok(stands||gap(2)<9,id+' hips on the mat or resting on their thighs');
  }
});

test('hip bump: both of their arms stay over your thighs, never under a leg',()=>{
  const m=w.POSES.b9,F=decode(m);
  // Height of the arm above the leg where the two cross, seen from above.
  const cross=(p,q,a,b)=>{
    const d=(q.x-p.x)*(b.z-a.z)-(q.z-p.z)*(b.x-a.x);
    if(Math.abs(d)<1e-6) return null;
    const t=((a.x-p.x)*(b.z-a.z)-(a.z-p.z)*(b.x-a.x))/d,u=((a.x-p.x)*(q.z-p.z)-(a.z-p.z)*(q.x-p.x))/d;
    return t<0||t>1||u<0||u>1?null:p.y+(q.y-p.y)*t-a.y-(b.y-a.y)*u;
  };
  F.forEach((f,k)=>{
    const [a,b]=f.map(p=>sample(p,p,0));
    for(const arm of [0,1]) for(const leg of [2,3]){
      const hand=b.E[arm].clone().add(b.E[arm].clone().sub(b.J[arm]).setLength(6));
      const parts=[[rig.anchor(b,arm),b.J[arm]],[b.J[arm],hand]];
      const thigh=parts.map(s=>cross(...s,rig.anchor(a,leg),a.J[leg])),shin=parts.map(s=>cross(...s,a.J[leg],a.E[leg]));
      for(const h of [...thigh,...shin]) assert.ok(h==null||h>0,'under a leg at frame '+k);
      // Their right arm goes with your left leg, and their left with your right.
      if(arm+leg===3 && k<=m.i[2] && m.i.includes(k)) assert.ok(thigh.some(h=>h>0),'over the thigh at frame '+k);
    }
  });
});
test('hip bump: your hand stays on the back of their upper arm from the sit-up to mount',()=>{
  const m=w.POSES.b9,F=decode(m);
  for(let k=m.i[1];k<F.length;k++){
    const [a,b]=F[k].map(p=>sample(p,p,0)),arm=rig.caps(b).find(c=>c.n==='Ru'),hit=rig.near(rig.pick(a,'Rh')[0],arm);
    assert.ok(hit.v.length()-hit.R<5,'hand off the arm at frame '+k);
    assert.ok(hit.t>.4&&hit.t<.95,'hand is above the elbow at frame '+k);
    assert.ok(a.E[0].distanceTo(rig.seat(b,{part:'Ru',u:hit.t},'E'))<13,'hand on the triceps side at frame '+k);
  }
});
test('side control: the hands are locked behind the far shoulder',()=>{
  for(const [id,steps] of [['sccross',[2]],['b16',[2,3,4]]]){
    const m=w.POSES[id],F=decode(m);
    for(const s of steps){
      const [a,b]=F[m.i[s]].map(p=>sample(p,p,0));
      const gap=rig.near(rig.pick(a,'Rh')[0],rig.pick(a,'Lh')[0]);
      assert.ok(gap.v.length()-gap.R<4,id+' step '+(s+1)+': hands apart');
      // Behind the shoulder in their own frame: past the back of the chest, up near the shoulders.
      for(const e of [0,1]){
        const v=a.E[e].clone().sub(b.h).applyQuaternion(b.q.clone().invert());
        assert.ok(v.y>38&&v.y<62&&v.z>4&&v.x<-10,id+' step '+(s+1)+': hand '+e+' at '+v.toArray().map(Math.round));
      }
    }
  }
});
test('side control: chest flat across theirs, shoulder on the jaw',()=>{
  const {T,V}=rig;
  for(const [id,steps] of [['sccross',[2]],['schip',[2]],['b16',[0,1,2,3]]]){
    const m=w.POSES[id],F=decode(m);
    for(const s of steps){
      const [a,b]=F[m.i[s]].map(p=>sample(p,p,0)),name=id+' step '+(s+1);
      const back=b.q.clone().invert(),into=v=>v.clone().sub(b.h).applyQuaternion(back);
      const on=(x,y)=>rig.loc(a,x,y,-10.5),line=into(on(0,46)).sub(into(on(0,6)));
      assert.ok(Math.abs(line.y)<Math.abs(line.x)*.45,name+': cut across at an angle');
      const body=rig.caps(b).filter(c=>c.k==='t');
      const gap=p=>Math.min(...body.map(c=>{const d=c.z.clone().sub(c.a),t=T.MathUtils.clamp(p.clone().sub(c.a).dot(d)/d.lengthSq(),0,1);return p.distanceTo(c.a.clone().addScaledVector(d,t))-c.r1-(c.r2-c.r1)*t}));
      // Left, middle and right of the chest all carry weight, and the breastbone is over theirs.
      for(const x of [-8,0,8]) assert.ok(gap(on(x,43))<4,name+': chest off them by '+gap(on(x,43)).toFixed(1));
      assert.ok(Math.abs(into(on(0,43)).x)<12,name+': chest not over the middle');
      const jaw=rig.loc(b,7,65,-7),arm=rig.caps(a).find(c=>c.n==='Lu'),d=arm.z.clone().sub(arm.a),t=T.MathUtils.clamp(jaw.clone().sub(arm.a).dot(d)/d.lengthSq(),0,1);
      assert.ok(jaw.distanceTo(arm.a.clone().addScaledVector(d,t))-arm.r1<1.5,name+': no shoulder on the jaw');
    }
  }
});


test('ankle tracks preserve side and direction between samples',()=>{
  const count=decode(b4).length;
  const feet=Array.from({length:count*4},(_,i)=>i%2?[30000,0,0]:[0,0,30000]).flat();
  feet.splice(12,3,30000,0,0);
  const f=decode({...b4,feet});
  const body=sample(f[0][0],f[1][0],.5);
  assert.ok(rig.toe(body,2).distanceTo(rig.V(1,0,1).normalize())<1e-6);
  assert.ok(rig.toe(body,3).equals(rig.V(1,0,0)));
  assert.throws(()=>decode({...b4,feet:feet.slice(3)}),/timeline/);
  feet.fill(0,0,3);
  assert.throws(()=>decode({...b4,feet}),/foot direction/);
});

for(const [id,clip] of Object.entries(w.POSES)){
  const {rig:settings}=require('./moves/'+id);
  if(!settings?.checkFrame)continue;
  test(id+' maintains its contacts and joint directions through playback',()=>{
    const F=decode(clip);
    for(let n=0;n<=clip.i.at(-1)*10;n++){
      const k=Math.floor(n/10),next=Math.min(k+1,F.length-1);
      const pair=F[k].map((p,j)=>sample(p,F[next][j],n/10-k));
      assert.ok(settings.checkFrame(rig,...pair,n/10,clip.i),id+' invalid pose at '+n/10);
    }
  });
}

const mobility=require('./mobility');
test('passive resistance ramps smoothly and mobility rejects invalid gains',()=>{
  assert.equal(mobility.spring(70,80),0);
  assert.equal(mobility.spring(90,80),10);
  assert.ok(mobility.spring(79,80)<mobility.spring(80,80));
  const p=decode(b4)[0][0],b=sample(p,p,0);
  assert.throws(()=>mobility.relax(rig,b,2,1.1),/strength/);
  const old=b.J[2].clone();
  mobility.relax(rig,b,2,0);
  assert.ok(old.equals(b.J[2]));
});

test('knee rotation allowance changes with flexion, mirrored on both sides',()=>{
  const p=decode(b4)[0][0],b=sample(p,p,0);
  b.q.identity();
  for(const i of [2,3]){
    b.J[i].copy(rig.anchor(b,i)).add(rig.V(0,-44,0));
    function envelope(angle){
      b.E[i].copy(b.J[i]).add(rig.V(0,-44*Math.cos(angle),44*Math.sin(angle)));
      return mobility.measure(rig,b,i);
    }
    assert.ok(envelope(.5).limit<envelope(1.6).limit);
    assert.equal(envelope(0).strain,0);
  }
});

test('compensation reduces strain without dragging wrists, ankles or the chest',()=>{
  for(const id of ['b1','b17','b24']){
    let before=0,after=0;
    for(const pair of decode(w.POSES[id]))for(const p of pair){
      const b=sample(p,p,0),head=rig.loc(b,0,73,0);
      const score=()=>b.J.reduce((n,_,i)=>n+mobility.measure(rig,b,i).cost,0);
      before+=score();
      for(const i of [2,3,0,1])mobility.relax(rig,b,i,.65);
      after+=score();
      assert.ok(head.distanceTo(rig.loc(b,0,73,0))<1e-6);
      b.E.forEach((e,i)=>assert.ok(e.equals(p.points[5+i])));
    }
    assert.ok(after<before,id+' did not improve');
  }
});

test('pinned pelvis stays fixed and a free pelvis can compensate',()=>{
  let moved=false;
  for(const pair of decode(w.POSES.b1)){
    const p=pair[1],b=sample(p,p,0),root=b.h.clone();
    b.pin=1;
    for(const i of [2,3])mobility.compensate(rig,b,i,.65);
    assert.ok(b.h.equals(root)&&b.q.equals(p.q));
    b.pin=0;
    for(const i of [2,3])mobility.compensate(rig,b,i,.65);
    if(b.h.distanceTo(root)>1e-5){moved=true;break}
  }
  assert.ok(moved);
});
test('anatomy diagnostics identify rotation between stops and missing support',()=>{
  const peaks=audit('b17',w.POSES.b17,2,true).peaks;
  assert.ok(peaks.hipRoll.value>0 && peaks.planeChange.value>0);
  const air=decode(b4)[0].map(p=>sample(p,p,0));
  for(const b of air)for(const v of [b.h,...b.J,...b.E])v.y+=300;
  assert.equal(mobility.balance(rig,air),null);
});

// Clips brought in from GrappleMap: they open, move without snapping, keep limb lengths and don't sink into each other at a step.
{
  const lib={},fs=require('fs'),open=require('./library/clip'),picks=require('./library/picks');
  new Function('window',fs.readFileSync(__dirname+'/../poses2.js','utf8').replace(/^for\(.*$/m,''))(lib);
  test('every library pick has a clip and no hand-made move is replaced',()=>{
    assert.deepEqual(Object.keys(lib.POSES2).sort(),[...Object.keys(picks.stills),...Object.keys(picks.moves)].sort());
    for(const id of Object.keys(picks.moves))assert.ok(!w.POSES[id],id+' already has its own animation');
  });
  // Half guard means one leg of the top person is between both legs of the bottom person, and the other leg is outside.
  // Stretch a sheet between the bottom person's legs, hip to foot, and count which of the top person's legs go through it.
  test('half guard traps exactly one leg',()=>{
    const legs=b=>[2,3].map(i=>[rig.anchor(b,i),b.J[i],b.E[i]]),along=(l,t)=>t<.5?l[0].clone().lerp(l[1],t*2):l[1].clone().lerp(l[2],t*2-1);
    const cross=(p,q,a,b,c)=>{const d=q.clone().sub(p),e=b.clone().sub(a),f=c.clone().sub(a),h=d.clone().cross(f),k=e.dot(h);if(Math.abs(k)<1e-9)return 0;
      const s=p.clone().sub(a),u=s.dot(h)/k,g=s.cross(e),v=d.dot(g)/k,t=f.dot(g)/k;return u>=0&&u<=1&&v>=0&&u+v<=1&&t>=0&&t<=1?Math.sign(k):0};
    const trapped=(top,bottom)=>{const [A,B]=legs(bottom);return legs(top).map(l=>{let n=0;for(const [p,q] of [[l[0],l[1]],[l[1],l[2]]])for(let i=0;i<12;i++){
      const a=along(A,i/12),b=along(A,(i+1)/12),c=along(B,i/12),d=along(B,(i+1)/12);n+=cross(p,q,a,b,c)+cross(p,q,b,d,c)}return n!==0})};
    const at=(id,step,top)=>{const m=lib.POSES2[id],pair=decode(open(m))[m.i[step]].map(p=>sample(p,p,0));return trapped(pair[top],pair[1-top]).filter(Boolean).length};
    for(const [id,step,top] of [['halftop',0,0],['halfbot',0,1],['b15',0,0],['b15',1,0],['b15',2,0],['b15',3,0],['crosshalf',0,0],['smashhalf',0,0],['kshield',0,1],['underhalf',0,1],['lockdown',0,1]])
      assert.equal(at(id,step,top),1,id+' step '+(step+1));
    assert.equal(at('b15',4,0),0,'b15 ends with the leg free');
  });
  test('library clips play smoothly with whole limbs',()=>{
    for(const [id,m] of Object.entries(lib.POSES2)){
      const F=decode(open(m)),far=(a,b)=>a.distanceTo(b);
      F.forEach((pair,k)=>pair.forEach((p,j)=>{
        for(let i=1;i<9;i++){const jump=k?far(p.points[i],F[k-1][j].points[i]):0;assert.ok(jump<13,id+' jumps '+jump.toFixed(1)+' at '+k)}
        for(const [e,h] of [[1,5],[2,6],[3,7],[4,8]]){const want=e<3?31:44,L=far(p.points[e],p.points[h]);assert.ok(Math.abs(L-want)<3,id+' limb '+L.toFixed(1)+' at '+k)}
      }));
      for(const k of m.i){const pair=F[k].map(p=>sample(p,p,0)),gap=-rig.pen(pair)[0];assert.ok(gap<4.5,id+' overlaps '+gap.toFixed(1)+' '+rig.pen(pair)[1]+' at '+k)}
    }
  });
}

test('every takedown from standing has a grip that opens it',()=>{
  const w={};new Function('window',fs.readFileSync(__dirname+'/../setups.js','utf8'))(w);new Function('window',fs.readFileSync(__dirname+'/../moves.js','utf8'))(w);
  const {mine,first,defend}=w.TIEUP,opens=new Set(mine.flatMap(t=>w.SETUPS[t].open.map(o=>o[0])));
  const page=fs.readFileSync(__dirname+'/../index.html','utf8'),drills=[...page.matchAll(/^\['(b\d+)','stand'/gm)].map(m=>m[1]);
  for(const id of [...drills,...w.MOVES.filter(m=>m.p==='stand').map(m=>m.id)])assert.ok(opens.has(id)||defend.includes(id),id+' needs a grip');
  // and you can get to every grip from the ones you start with
  const seen=new Set(first);for(let n=-1;n!==seen.size;){n=seen.size;for(const t of [...seen])for(const [to] of w.SETUPS[t].go)if(mine.includes(to))seen.add(to)}
  assert.deepEqual([...mine].filter(t=>!seen.has(t)),[]);
});

test('no-grip shots start from the plain stance and finish like the move they belong to',()=>{
  const w={};new Function('window',fs.readFileSync(__dirname+'/../setups.js','utf8'))(w);const P={};new Function('window','POSES2',fs.readFileSync(__dirname+'/../poses2.js','utf8').replace(/^for\(.*$/m,''))(P);
  const open=require('./library/clip'),frame=(id,last)=>{const m=P.POSES2[id],F=decode(open(m));return F[last?m.i.at(-1):0]};
  for(const [id,{clip}] of Object.entries(w.TIEUP.open)){
    assert.ok(P.POSES2[clip],clip+' is missing');assert.equal(P.POSES2[clip].i.length,P.POSES2[id].i.length);
    const a=frame(clip,false),s=frame('stand',false),gap=f=>f[0].points[0].distanceTo(f[1].points[0]);assert.ok(Math.abs(gap(a)-gap(s))<3,clip+' should start from standing');
    assert.ok(Math.abs(gap(frame(clip,true))-gap(frame(id,true)))<3,clip+' should finish like '+id);
  }
});
