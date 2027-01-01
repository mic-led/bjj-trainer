// Scissor sweep. GrappleMap has no scissor sweep from guard, so the setup is ours and the roll is theirs.
//   ours:       frames 1 to 5, closed guard, hip out with the shin across, leg drop, pull, scissor
//   GrappleMap: transition 1361 "bottom kicks leg" (Marcelo Garcia), frames 5 to 7, the climb to mount
// You lie with your head toward -x. +z is your right, the side the sleeve is on and the side they fall to.
const {person}=require('../stick'),{V}=require('../../build');
const them=({hip,up,right,chestUp,hands,knees,feet})=>person({hip,up,right:right||[0,0,-1],chestUp,hands,elbows:[[hands[0][0]+.1,.2,-.6],[hands[1][0]+.2,.4,.6]],
  feet:feet||[[.42,.07,-.17],[.42,.07,.17]],knees:knees||[[-.6,0,-.3],[-.6,0,.3]],toes:[[1,-.12,0],[1,-.12,0]]});
// where the lapel crosses the chest, and the wrist that puts your palm on it
const lapel=(t,from)=>{const M=t[10].clone().lerp(t[11],.5),up=M.clone().sub(t[20]).normalize(),right=t[11].clone().sub(t[10]).normalize(),front=up.clone().cross(right),c=M.addScaledVector(up,-.05).addScaledVector(front,.12).addScaledVector(right,.03);
  const back=V(...from).sub(c).normalize();return c.addScaledVector(back,-.02).toArray()};
// the wrist that puts your right palm on their left sleeve, just above the hand
const sleeve=(t,from)=>{const c=t[14].clone().lerp(t[12],.18),back=V(...from).sub(c).normalize();return c.addScaledVector(back,.075).toArray()};
// both people of one frame: theirs first, so your left hand can find the collar
const pair=(me,t)=>{const o=them(t);return [person({...me,hands:[sleeve(o,me.hands[0]),lapel(o,me.hands[1])]}),o]};
// You are on your right hip from frame 2 on, hips slid out away from the sleeve side, chest turned toward them.
const side={hip:[-.3,.17,-.12],up:[-.85,.24,.42],right:[.1,-.95,.3],chestUp:[-.8,.46,.34],chestRight:[.2,-.75,.6]};
// The top leg: shin is a diagonal wedge, knee high toward their far shoulder, instep around their near hip.
const wedge={foot:[.14,.42,-.27],knee:[-.25,.8,.4],toe:[.95,.1,.3]},loaded={foot:[.07,.48,-.27],knee:[-.25,.8,.4],toe:[.95,.1,.3]};
// The bottom leg: flat on the mat, knee just past theirs, calf along the outside of their shin.
const flat={foot:[.3,.07,.24],knee:[-.2,0,.9],toe:[.25,.1,1]};
const legs=(r,l)=>({feet:[r.foot,l.foot],knees:[r.knee,l.knee],toes:[r.toe,l.toe]});
const kneel={knees:[[-.6,0,-.2],[-.6,0,.2]],feet:[[.43,.07,-.13],[.43,.07,.13]]};
const G=[
 // 1 closed guard just opening, posture broken with collar and sleeve
 pair({hip:[-.25,.14,0],up:[-.93,.36,0],right:[0,0,1],chestUp:[-.85,.52,0],hands:[[-.66,.12,.42],[-.8,.35,-.2]],elbows:[[-.7,.1,.6],[-.6,.2,-.6]],
   feet:[[.36,.58,.1],[.36,.58,-.1]],knees:[[0,.5,.9],[0,.5,-.9]],toes:[[.3,1,-.3],[.3,1,.3]]},
  {...kneel,hip:[.2,.43,0],up:[-.72,.69,0],chestUp:[-.88,.47,0],hands:[[-.42,.34,-.2],[-.52,.4,.2]]}),
 // 2 hip out, top shin in, bottom leg still against their thigh
 pair({...side,hands:[[-.7,.12,.42],[-.8,.35,-.05]],elbows:[[-.75,0,.6],[-.6,.45,-.5]],...legs({foot:[.27,.3,.3],knee:[-.2,.4,.9],toe:[.3,.6,.6]},wedge)},
  {...kneel,hip:[.16,.46,0],up:[-.75,.66,0],chestUp:[-.86,.5,0],hands:[[-.4,.4,-.3],[-.52,.42,.22]]}),
 // 3 bottom leg drops flat and stays tight to their knee and calf
 pair({...side,hands:[[-.7,.12,.42],[-.8,.35,-.05]],elbows:[[-.75,0,.6],[-.6,.45,-.5]],...legs(flat,wedge)},
  {...kneel,hip:[.14,.47,0],up:[-.77,.64,0],chestUp:[-.88,.47,0],hands:[[-.4,.4,-.3],[-.54,.4,.24]]}),
 // 4 pull: their chest comes past their hips and their weight sits on the shin
 pair({...side,up:[-.88,.17,.42],chestUp:[-.86,.33,.36],hands:[[-.8,.1,.5],[-.9,.3,.05]],elbows:[[-.9,0,.6],[-.75,.45,-.5]],...legs(flat,loaded)},
  {...kneel,hip:[.06,.53,0],up:[-.92,.39,0],chestUp:[-.98,.2,0],hands:[[-.5,.34,-.34],[-.7,.34,.3]]}),
 // 5 the scissor: shin drives over toward the sleeve side, bottom leg cuts their knee back underneath
 pair({...side,hip:[-.3,.17,-.1],up:[-.9,.2,.34],right:[.05,-.98,.18],chestUp:[-.88,.34,.3],chestRight:[.1,-.85,.5],hands:[[-.85,.06,.55],[-.9,.3,.1]],elbows:[[-.9,0,.7],[-.8,.5,-.3]],
   ...legs({foot:[.27,.07,-.02],knee:[-.1,0,.7],toe:[.25,.1,1]},{foot:[.1,.6,-.08],knee:[-.15,.8,.8],toe:[.95,-.1,.3]})},
  {hip:[.1,.47,.17],up:[-.88,.36,.3],right:[0,.66,-.75],chestUp:[-.95,.14,.28],hands:[[-.45,.5,-.2],[-.74,.24,.46]],knees:[[-.6,.1,-.3],[-.6,0,-.1]],feet:[[.48,.16,-.16],[.48,.07,-.04]]})];
// slide and turn the GrappleMap frames so they carry on from our last pose, without changing them
module.exports=({M,vec,trade,T,V,fit})=>{const g=M[1361].f.map(vec).map(trade),X=fit(G[4],g[3]);return [...G,...g.slice(4).map(X)]};
module.exports.ours=G;
