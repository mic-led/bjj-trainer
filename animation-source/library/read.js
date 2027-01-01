// Reads GrappleMap.txt: 601 positions and 1485 transitions, each a list of poses for two people with 23 joints.
// The file is public domain, by Eelis and contributors: https://github.com/Eelis/GrappleMap
// An item's number is its place in the file. 0 to 600 are positions, 601 and up are transitions.
const fs=require('fs'),L=fs.readFileSync(__dirname+'/GrappleMap.txt','utf8').split('\n');
const D='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',ix=Object.fromEntries([...D].map((c,i)=>[c,i]));
const items=[];let cur=null;
for(const l of L){if(l.startsWith('    '))cur.d.push(l.trim());else if(l.trim()){if(!cur||cur.d.length)items.push(cur={h:[],d:[]});cur.h.push(l)}}
const pose=s=>{const v=[];for(let i=0;i<s.length;i+=2)v.push((ix[s[i]]*62+ix[s[i+1]])/1000);
  return [0,1].map(p=>Array.from({length:23},(_,j)=>{const k=(p*23+j)*3;return [v[k]-2,v[k+1],v[k+2]-2]}))};
module.exports=items.map(it=>{const s=it.d.join(''),f=[];for(let k=0;k<s.length;k+=276)f.push(pose(s.slice(k,k+276)));return {n:it.h[0].replace(/\\n/g,' '),f}});
