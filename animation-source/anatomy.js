// Short compliant solve around each authored pose. The IK rig supplies the
// active motion. Rapier supplies passive settling, friction and reactions.
// Keep the WASM dependency out of the browser and out of legacy builds.
const R=require('@dimforge/rapier3d-compat');
const {flexion}=require('./refine');
const scale=.01;
let ready;
async function settlePair(r,pair,gravity=9.81){
  await (ready??=R.init());
  const world=new R.World({x:0,y:-gravity,z:0});
  try{
    world.timestep=1/120;
    world.createCollider(R.ColliderDesc.cuboid(10,.05,10).setTranslation(0,-.05,0).setFriction(.88));
    const athletes=pair.map((b,who)=>{
      // Metres, kg. Local body axes start parallel to the world. Restrict
      // self collisions to the existing tapered IK solver (adjacent shapes
      // intentionally overlap at sockets).
      const groups=who?0x20001:0x10002;
      const body=p=>world.createRigidBody(R.RigidBodyDesc.dynamic()
        .setTranslation(...p.clone().multiplyScalar(scale).toArray())
        .setLinearDamping(4).setAngularDamping(8));
      function segment(rb,origin,c,mass){
        const axis=c.z.clone().sub(c.a),half=axis.length()*scale/2;
        const offset=c.a.clone().lerp(c.z,.5).sub(origin).multiplyScalar(scale);
        const q=new r.T.Quaternion().setFromUnitVectors(r.V(0,1,0),axis.normalize());
        world.createCollider(R.ColliderDesc.capsule(half,(c.r1+c.r2)*scale/2)
          .setTranslation(...offset.toArray()).setRotation(q).setMass(mass)
          .setCollisionGroups(groups).setFriction(c.k==='k'?.84:.55),rb);
      }
      function link(parent,origin,p,hinge){
        const child=body(p);
        const a=p.clone().sub(origin).multiplyScalar(scale),zero=r.V(0,0,0);
        if(hinge){
          const joint=world.createImpulseJoint(R.JointData.revolute(a,zero,hinge.axis),parent,child,true);
          joint.setLimits(hinge.min,hinge.max);
          // A damped spring tracks the authored bend under contact. Near
          // either stop the passive restoring torque increases smoothly.
          const margin=Math.max(0,Math.min(-hinge.min,hinge.max));
          const tension=1-r.T.MathUtils.smoothstep(margin,0,.42);
          const stiffness=45+165*tension;
          joint.configureMotorPosition(0,stiffness,1.4*Math.sqrt(stiffness));
        }else world.createImpulseJoint(R.JointData.spherical(a,zero),parent,child,true);
        return child;
      }
      const caps=r.caps(b),hip=body(b.h),waist=r.loc(b,0,23,0),chest=link(hip,b.h,waist);
      for(const c of caps.filter(c=>c.k==='t')){
        const low=c.n==='T' && c.a.distanceTo(b.h)<15;
        segment(low?hip:chest,low?b.h:waist,c,c.n==='H'?5:c.n==='N'?1:8);
      }
      const limbs=b.J.map((j,i)=>{
        const upper=i<2,root=r.anchor(b,i);
        const proximal=link(upper?chest:hip,upper?waist:b.h,root);
        // The baked bend defines the neutral angle for this small step.
        const u=j.clone().sub(root),v=b.E[i].clone().sub(j);
        const angle=u.angleTo(v),axis=u.cross(v);
        if(axis.lengthSq()<1e-8)axis.copy(r.V(1,0,0).applyQuaternion(b.q));
        const distal=link(proximal,root,j,{axis:axis.normalize(),min:-angle,
          max:Math.max(0,flexion[i]*Math.PI/180-angle)});
        // Model the palm separately from the sleeve. Feet pivot at the
        // ankle. Angular ranges here are relative to the authored pose.
        const tip=b.E[i],foot=caps.find(c=>c.i===i && c.k==='k');
        const hinge=upper?axis.clone():v.clone().cross(foot.z.clone().sub(tip));
        if(hinge.lengthSq()<1e-8)hinge.copy(axis);
        const end=link(distal,j,tip,{axis:hinge.normalize(),min:upper?-.9:-.45,max:upper?1.1:.7});
        for(const c of caps.filter(c=>c.i===i)){
          if(c.k==='u')segment(proximal,root,c,upper?2.2:7.8);
          else if(c.k==='k')segment(end,tip,c,1);
          else if(upper){
            const dir=v.clone().normalize();
            segment(distal,j,{...c,z:tip,r2:3.9},1.25);
            segment(end,tip,{...c,a:tip,z:tip.clone().addScaledVector(dir,4),r1:4.1,r2:4.3},.45);
          }else segment(distal,j,c,3.5);
        }
        return {distal,end};
      });
      return {hip,chest,limbs};
    });
    for(let i=0;i<4;i++)world.step();
    const pos=body=>r.V().copy(body.translation()).divideScalar(scale);
    const rot=body=>new r.T.Quaternion().copy(body.rotation()).normalize();
    return athletes.map(({hip,chest,limbs})=>{
      return {h:pos(hip),q:rot(hip),bend:rot(hip).invert().multiply(rot(chest)),
        J:limbs.map(l=>pos(l.distal)),E:limbs.map(l=>pos(l.end))};
    });
  }finally{world.free()}
}

async function respond(r,frames,strength){
  if(!(strength>0 && strength<=1))throw Error('Expected physics strength in (0,1]');
  for(const pair of frames){
    const result=await settlePair(r,pair);
    pair.forEach((b,j)=>{
      const target=result[j],delta=(p,t)=>p.addScaledVector(t.clone().sub(p).clampLength(0,1.5),strength);
      const turn=q=>new r.T.Quaternion().rotateTowards(q,.035*strength);
      if(!b.pin){
        delta(b.h,target.h);
        const original=b.q.clone();
        b.q.premultiply(turn(target.q));
        b.spine.premultiply(original.clone().invert().multiply(turn(target.bend)).multiply(original));
      }
      b.J.forEach((p,i)=>{delta(p,target.J[i]);delta(b.E[i],target.E[i])});
    });
  }
}
module.exports={settlePair,respond};
