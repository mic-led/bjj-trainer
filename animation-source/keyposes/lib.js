// Short way to write key poses. S(base, changes): base is 'b19:0' (a step of a finished move), 'b19:0!' (same, people swapped) or another step.
const fs=require('fs'),dir='/home/claude/review/animation-source';
const flip=g=>(g||'').split(' ').filter(Boolean).map(t=>t.startsWith('P:')?t.slice(2):'P:'+t).join(' ');
const get=r=>{const m=r.match(/^(\w+):(\d+)(!?)$/),mv=require(dir+'/moves/'+m[1]),keys=mv.steps.filter(s=>s.pose[0]!=='~'),s=keys[+m[2]],sp=mv.rig?.spine?.[+m[2]]||[[0,0,0],[0,0,0]];
 const [a,b]=s.pose.split('/').map(x=>x.trim()),[c,d]=s.depth.split('/').map(x=>x.trim());
 return m[3]?{me:b,him:a,meD:d,himD:c,g:flip(s.grips),sp:[sp[1],sp[0]]}:{me:a,him:b,meD:c,himD:d,g:s.grips||'',sp}};
const part=t=>{const m=t.match(/^(P:)?(\w+?)(?=[<>~=])/);return (m[1]||'')+m[2]};
// grips: '+Rh>T(..)' adds or replaces by body part, '-Rh' drops one. Without a leading + the list replaces everything.
const merge=(g,n)=>{if(n==null)return g;if(!/^[+-]/.test(n.trim()))return n;let L=g.split(' ').filter(Boolean);for(const t of n.trim().split(' ').filter(Boolean)){if(t[0]==='-'){L=L.filter(x=>part(x)!==t.slice(1));continue}const k=t[0]==='+'?t.slice(1):t;L=L.filter(x=>part(x)!==part(k)||(/=/.test(k)&&/=/.test(x)&&x!==k&&/^R[kn]|^L[kn]/.test(part(k))));L.push(k)}return L.join(' ')};
const S=(base,c={})=>{const b=typeof base==='string'?get(base):base;return {me:c.me??b.me,him:c.him??b.him,meD:c.meD??b.meD,himD:c.himD??b.himD,g:merge(b.g,c.g),sp:c.sp??b.sp,soft:c.soft??b.soft}};
const out=(id,title,steps,glow)=>{const e=steps.map(s=>({pose:s.me+'/'+s.him,depth:s.meD+'/'+s.himD,grips:s.g,spine:s.sp}));
 const soft=Object.assign({},...steps.map(s=>s.soft));
 fs.writeFileSync(dir+'/moves/'+id+'.js','// '+title+'. Key poses for review, not yet an animation. Built by animation-source/draft.js.\nmodule.exports='+JSON.stringify({draft:true,pin:[0,1],...(Object.keys(soft).length&&{soft}),steps:e,glow},null,1).replace(/\[\n\s+(-?[\d.]+),\n\s+(-?[\d.]+),\n\s+(-?[\d.]+)\n\s+\]/g,'[$1,$2,$3]')+';\n')};
module.exports={S,get,out};
// Mirror left and right: z flips, near and far swap, R and L swap.
const n=s=>s.trim().split(/\s+/).map(Number),fmt=a=>a.map(x=>+(+x).toFixed(2)).join(' ');
const swapSides=g=>g.split(' ').filter(Boolean).map(t=>t.replace(/(^|P:|[~=])([RL])(?=[a-z])/g,(m,p,c)=>p+(c==='R'?'L':'R')).replace(/T\((-?[\d.]+),/g,(m,x)=>'T('+(-x)+',')).join(' ');
const mirP=p=>{const a=n(p);return fmt([...a.slice(0,4),a[6],a[7],a[4],a[5],a[10],a[11],a[8],a[9]])},mirD=d=>{const a=n(d);return fmt([-a[0],-a[1],-a[2],-a[3],-a[5],-a[4],-a[7],-a[6],a[8]])};
const flipZ=v=>v.map(([x,y,z])=>[x,-y,-z]);
const mirror=s=>({...s,me:mirP(s.me),him:mirP(s.him),meD:mirD(s.meD),himD:mirD(s.himD),g:swapSides(s.g),sp:flipZ(s.sp)});
// Turn the pair half way round on the mat, about x=c.
const rotP=(p,c)=>{const a=n(p),X=x=>2*c-x;return fmt([X(a[0]),a[1],180-a[2],-a[3],X(a[6]),a[7],X(a[4]),a[5],X(a[10]),a[11],X(a[8]),a[9]])},rotD=d=>{const a=n(d);return fmt([-a[0],a[1],a[2],-a[3],-a[5],-a[4],-a[7],-a[6],a[8]])};
const rot=(s,c=200)=>({...s,me:rotP(s.me,c),him:rotP(s.him,c),meD:rotD(s.meD),himD:rotD(s.himD)});
const shift=(s,dx)=>{const f=p=>{const a=n(p);for(const i of [0,4,6,8,10])a[i]+=dx;return fmt(a)};return {...s,me:f(s.me),him:f(s.him)}};
const swap=s=>({me:s.him,him:s.me,meD:s.himD,himD:s.meD,g:flip(s.g),sp:[s.sp[1],s.sp[0]],soft:s.soft});
const clean=g=>g.split(' ').map(t=>t.replace(/([RL])n(?=[-=]|$)/g,'$1s').replace(/([RL])e(?=[-=]|$)/g,'$1f')).join(' ');
const out0=out;Object.assign(module.exports,{mirror,rot,shift,swap,out:(i,t,s,g)=>{if(s.length!==5)throw Error(i+' has '+s.length+' steps');out0(i,t,s,g.map(clean))}});
