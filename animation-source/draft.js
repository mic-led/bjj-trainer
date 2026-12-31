// node draft.js b26 [out file]: solve the key poses of a draft one at a time, with no motion between them.
// Quick to run and quick to correct, so the technique can be checked before anything is animated.
// Each step is settled on its own as a still, then the five are packed as one clip in drafts.js.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const [,,ids,out=path.join(__dirname,'../drafts.js')]=process.argv,read=f=>{const w={};if(fs.existsSync(f))new Function('window',fs.readFileSync(f,'utf8'))(w);return w};
const all=read(out).DRAFTS||{};
for(const id of ids.split(',')){
  const m=require('./moves/'+id),frames=[],spine=[],c=[];
  m.steps.forEach((s,k)=>{
    const name=`_${id}_${k}`,file=path.join(__dirname,'moves',name+'.js'),tmp=path.join(require('os').tmpdir(),name+'.js');
    fs.writeFileSync(file,'module.exports='+JSON.stringify({still:true,rig:{share:.35,spine:[s.spine||[[0,0,0],[0,0,0]],s.spine||[[0,0,0],[0,0,0]]],soft:m.soft},warm:false,pin:s.pin??m.pin,steps:[s,s],glow:[m.glow[k],m.glow[k]]}));
    fs.writeFileSync(tmp,'window.POSES={};\n');
    try{execFileSync('node',[path.join(__dirname,'build.js'),name,'--review'],{env:{...process.env,POSES_OUT:tmp},stdio:'pipe'})}catch(e){console.log(id,k+1,'did not settle:',String(e.stderr).split('\n').find(l=>/Error/.test(l)))}
    finally{fs.unlinkSync(file)}
    const p=read(tmp).POSES?.[name];if(!p)throw Error(id+' step '+(k+1)+' has no pose');fs.unlinkSync(tmp);
    const b=Buffer.from(p.d,'base64');frames.push(b.subarray(b.length-152));spine.push(...p.spine.slice(-8));c.push(p.c.at(-1));
  });
  all[id]={i:m.steps.map((_,k)=>k),c,d:Buffer.concat(frames).toString('base64'),spine};
  console.log(id,'done');
}
const now=read(out).DRAFTS||{};for(const id of ids.split(','))now[id]=all[id];
fs.writeFileSync(out,'// Key poses waiting for review, one frame per step. Made by animation-source/draft.js.\nwindow.DRAFTS={\n'+Object.entries(now).map(([k,v])=>k+':'+JSON.stringify(v)).join(',\n')+'\n};\n');
