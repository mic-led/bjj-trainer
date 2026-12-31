// Continuous collision detection on swept capsule segments. For linear
// endpoint motion, separation on a fixed axis at both ends proves separation
// throughout the interval. Subdivide only intervals without a certificate.
function swept(rig,a,b,c,d,tolerance=.2){
  function at(x,y,t){
    return {a:x.a.clone().lerp(y.a,t),z:x.z.clone().lerp(y.z,t),r1:x.r1,r2:x.r2,b:x.b,n:x.n};
  }
  const give=rig.give?.(a,c)||0;
  function gap(x,y,n){
    return give+Math.min(x.a.dot(n)-x.r1,x.z.dot(n)-x.r2)-
      Math.max(y.a.dot(n)+y.r1,y.z.dot(n)+y.r2);
  }
  const travel=Math.max(a.a.distanceTo(b.a),a.z.distanceTo(b.z))+
    Math.max(c.a.distanceTo(d.a),c.z.distanceTo(d.z));
  const maxRadius=Math.max(a.r1,a.r2)+Math.max(c.r1,c.r2);
  const start=rig.near(a,c),end=rig.near(b,d);
  const clearance=m=>m.v.length()-m.R;
  if(start.v.length()>maxRadius+travel) return null;
  // Existing endpoint penetration is resolved by the static solver.
  const threshold=Math.min(-tolerance,clearance(start)-.02,clearance(end)-.02);
  function search(l,r,x,y,u,v,depth){
    const t=(l+r)/2,p=at(a,b,t),q=at(c,d,t),m=rig.near(p,q);
    const distance=clearance(m);
    if(distance<threshold) return {t,depth:-distance};
    const n=m.v.normalize();
    if(gap(x,u,n)>=threshold && gap(y,v,n)>=threshold) return null;
    if(depth>=12 || travel*(r-l)<.04) return null;
    return search(l,t,x,p,u,q,depth+1)||search(t,r,p,y,q,v,depth+1);
  }
  return search(0,1,a,b,c,d,0);
}
function crossings(rig,prev,next,tolerance){
  const events=[];
  for(let i=0;i<prev[0].length;i++){
    const a=prev[0][i],b=next[0][i];
    for(let j=0;j<prev[1].length;j++){
      const c=prev[1][j],d=next[1][j];
      const hit=swept(rig,a,b,c,d,tolerance);
      if(hit) events.push({...hit,parts:a.n+'/'+c.n});
    }
  }
  return events;
}
module.exports={swept,crossings};
