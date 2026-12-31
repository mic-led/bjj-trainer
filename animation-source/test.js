const assert=require('node:assert/strict');
const {test}=require('node:test');
const {audit,decode,sample,violations}=require('./validate');
const {loc}=require('./build');
const fs=require('node:fs');
const w={};
new Function('window',fs.readFileSync(__dirname+'/../poses.js','utf8'))(w);
const {b4,b1}=w.POSES;

test('legacy frames retain a single rigid orientation',()=>{
  const [p]=decode(b1)[0],b=sample(p,p,0);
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
