// Opens a library clip into the plain form the other tools read: every frame back, spine and feet as lists.
const ints=s=>new Int16Array(Uint8Array.from(Buffer.from(s,'base64')).buffer);
const fat=(n,w)=>{const o=new Float64Array(n.length*2-w);for(let i=0;i<n.length;i+=w)for(let j=0;j<w;j++){o[i*2+j]=n[i+j];if(i)o[i*2-w+j]=(n[i-w+j]+n[i+j])/2}return o};
const unit=(a,at,size)=>{const n=Math.hypot(...a.slice(at,at+size));for(let i=at;i<at+size;i++)a[i]=Math.round(a[i]/n*30000)};
module.exports=m=>{if(!m.lib)return m;const d=m.half?fat(ints(m.d),76):ints(m.d),x=m.half?fat(ints(m.x),20):Float64Array.from(ints(m.x)),spine=[],feet=[];
  for(let i=0;i<d.length;i+=38)unit(d,i+33,4);
  for(let i=0;i<x.length;i+=10){const row=x.slice(i,i+10);unit(row,0,4);const near=row.slice(4);for(const k of [0,3]){const n=Math.hypot(near[k],near[k+1],near[k+2])||1;for(let c=0;c<3;c++)near[k+c]=near[k+c]/n*30000}spine.push(...row.slice(0,4));feet.push(...near)}
  return {i:m.i,c:m.c,...(m.way?{way:m.way}:{}),d:Buffer.from(Int16Array.from(d,Math.round).buffer).toString('base64'),spine,feet}};
