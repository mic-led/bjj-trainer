// Only for the web version. Keeps the whole app on the phone so it opens with no signal, and looks for a newer copy in the
// background. The list of files comes from the script tags in index.html, so a new .js file is picked up by itself.
const BOX='bjj-trainer',EXTRA=['links.js','archivo.woff2','manifest.webmanifest','icon-180.png','icon-512.png'];
const get=async u=>{const r=await fetch(u,{cache:'no-cache'});if(!r.ok)throw Error(u+' '+r.status);return r};
const mark=async r=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',await r.clone().arrayBuffer()))].join();
// download everything before saving anything, so old and new files never mix
const pull=async()=>{const page=await get('./'),names=['./',...[...(await page.clone().text()).matchAll(/<script src="([^":]+)"/g)].map(m=>m[1]),...EXTRA],
  got=[page,...await Promise.all(names.slice(1).map(get))],box=await caches.open(BOX);
  const diff=await Promise.all(names.map(async(n,i)=>{const old=await box.match(n);return !old||await mark(old)!==await mark(got[i])}));
  await Promise.all(names.map((n,i)=>diff[i]&&box.put(n,got[i])));return diff.some(Boolean)};
let busy=null;const once=()=>busy||(busy=pull().finally(()=>{busy=null}));
addEventListener('install',e=>e.waitUntil(once().then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith((async()=>(await (await caches.open(BOX)).match(r.mode==='navigate'?'./':r,{ignoreSearch:true}))||fetch(r))())});
addEventListener('message',e=>{if(e.data==='check')e.waitUntil(once().then(fresh=>{if(fresh)e.source.postMessage('fresh')}).catch(()=>{}))});
