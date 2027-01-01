// Scissor sweep. GrappleMap has no scissor sweep from guard, so the setup is ours and the roll is theirs.
//   ours:       frames 1 to 5, closed guard, hip out with the shin across, leg drop, pull, scissor
//   GrappleMap: transition 1361 "bottom kicks leg" (Marcelo Garcia), frames 4 to 7, the fall and the climb to mount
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
const G=[
 pair({hip:[-.25,.14,0],up:[-.93,.36,0],right:[0,0,1],chestUp:[-.85,.52,0],hands:[[-.66,.12,.42],[-.8,.35,-.2]],elbows:[[-.7,.1,.6],[-.6,.2,-.6]],
   feet:[[.36,.58,.1],[.36,.58,-.1]],knees:[[0,.5,.9],[0,.5,-.9]],toes:[[.3,1,-.3],[.3,1,.3]]},
  {hip:[.2,.43,0],up:[-.72,.69,0],chestUp:[-.88,.47,0],hands:[[-.42,.34,-.2],[-.52,.4,.2]]}),
 pair({hip:[-.33,.17,-.12],up:[-.93,.27,.22],right:[0,-.87,.5],chestUp:[-.86,.48,.16],chestRight:[0,-.5,.87],hands:[[-.7,.12,.42],[-.8,.35,-.2]],elbows:[[-.75,0,.5],[-.6,.3,-.6]],
   feet:[[.02,.08,.43],[-.07,.44,-.25]],knees:[[-.3,.9,.5],[-.1,.6,.9]],toes:[[1,-.1,.3],[.8,.5,0]]},
  {hip:[.1,.46,0],up:[-.72,.69,0],chestUp:[-.86,.5,0],hands:[[-.42,.38,-.28],[-.56,.42,.2]]}),
 pair({hip:[-.33,.17,-.12],up:[-.93,.27,.22],right:[0,-.87,.5],chestUp:[-.86,.48,.16],chestRight:[0,-.5,.87],hands:[[-.7,.12,.42],[-.8,.35,-.2]],elbows:[[-.75,0,.5],[-.6,.3,-.6]],
   feet:[[.27,.07,.4],[-.07,.44,-.25]],knees:[[-.2,0,.9],[-.1,.6,.9]],toes:[[.2,.3,1],[.8,.5,0]]},
  {hip:[.1,.46,0],up:[-.72,.69,0],chestUp:[-.86,.5,0],hands:[[-.42,.38,-.28],[-.56,.42,.2]]}),
 pair({hip:[-.33,.17,-.12],up:[-.95,.2,.2],right:[0,-.87,.5],chestUp:[-.92,.35,.16],chestRight:[0,-.5,.87],hands:[[-.8,.1,.45],[-.85,.33,-.15]],elbows:[[-.85,0,.5],[-.8,.4,-.6]],
   feet:[[.27,.07,.4],[-.1,.45,-.25]],knees:[[-.2,0,.9],[-.1,.6,.9]],toes:[[.2,.3,1],[.8,.5,0]]},
  {hip:[.04,.5,0],up:[-.88,.47,0],chestUp:[-.97,.25,0],hands:[[-.5,.32,-.34],[-.68,.38,.24]]}),
 // the scissor: top shin drives them over, bottom leg cuts their knee out the other way
 pair({hip:[-.32,.17,-.08],up:[-.95,.22,.2],right:[0,-.97,.25],chestUp:[-.92,.36,.16],chestRight:[0,-.7,.7],hands:[[-.85,.06,.45],[-.85,.35,-.05]],elbows:[[-.85,0,.5],[-.8,.5,-.4]],
   feet:[[.3,.07,.12],[.02,.5,.1]],knees:[[0,0,.6],[-.1,.5,.9]],toes:[[.3,.2,1],[.8,.5,.3]]},
  {hip:[.07,.43,.16],up:[-.88,.36,.3],right:[0,.62,-.78],chestUp:[-.95,.16,.26],hands:[[-.45,.5,-.2],[-.72,.28,.42]],knees:[[-.6,.1,-.3],[-.6,0,0]],feet:[[.44,.14,-.1],[.45,.07,.04]]})];
// slide and turn the GrappleMap frames so they carry on from our last pose, without changing them
module.exports=({M,vec,trade,T,V,fit})=>{const g=M[1361].f.map(vec).map(trade),X=fit(G[4],g[3]);return [...G,...g.slice(3).map(X)]};
module.exports.ours=G;
