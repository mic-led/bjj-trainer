// Body check for every move and still: node check.js [poses file] [--all]
// Reports what a viewer would notice: a limb through its own body, a joint past
// its range, a body floating, or the two people overlapping. Read only.
const fs=require('fs'),rig=require('./build'),{decode,sample}=require('./validate');
const {near,caps,pen,twist,selfK}=rig;
function look(id,m){
  rig.setLoose(false);
  let soft;try{soft=require('./moves/'+id).rig?.soft}catch{}
  rig.setSoft(soft);
  const F=decode(m),worst={};
  const note=(k,v,at)=>{if(v>0&&(!worst[k]||v>worst[k][0]))worst[k]=[v,at]};
  let still=false;try{still=require('./moves/'+id).still}catch{}
  F.forEach((f,i)=>{if(still&&i<F.length-1)return;const S=f.map(p=>sample(p,p,0));
    note('overlap',-pen(S)[0],i+' '+pen(S)[1]);
    S.forEach((b,j)=>{const C=caps(b),who=j?'partner ':'you ';
      for(let x=0;x<C.length;x++)for(let y=x+1;y<C.length;y++){const k=selfK(C[x],C[y]);if(k){const n=near(C[x],C[y]);note('self',k*n.R-n.v.length(),i+' '+who+C[x].n+'/'+C[y].n)}}
      for(let l=0;l<4;l++)note(l<2?'shoulder twist':'hip twist',twist(b,l).over,i+' '+who+['Ru','Lu','Rt','Lt'][l]);
      note('float',Math.min(...C.flatMap(c=>[c.a.y-c.r1,c.z.y-c.r2])),i+' '+who);
    })});
  return worst;
}
module.exports={look};
if(require.main===module){
  const file=process.argv.slice(2).find(a=>!a.startsWith('--'))||__dirname+'/../poses.js',w={};new Function('window',fs.readFileSync(file,'utf8'))(w);
  const ids=process.argv.filter(a=>/^--id=/.test(a)).flatMap(a=>a.slice(5).split(','));
  for(const id of ids.length?ids:Object.keys(w.POSES)){const r=look(id,w.POSES[id]);
    console.log(id.padEnd(8),Object.entries(r).filter(([k,[v]])=>v>({overlap:.5,self:1,'shoulder twist':5,'hip twist':5,float:3})[k]).map(([k,[v,at]])=>`${k} ${v.toFixed(0)} (${at.trim()})`).join('   ')||'clean')}
}
