#!/usr/bin/env python3
"""Pictures of an animation, to check it against its written steps.

  python3 library/view.py b8                 the five steps, with each step's text
  python3 library/view.py b8 all             ten moments through the whole motion
  python3 library/view.py b8:3               one step from five sides (the last one is from above)
  python3 library/view.py b8 sticks          the raw poses of a made move, before they are fitted to the bodies

Writes view.png in the current folder. Blue is you. Needs: pip install playwright pillow numpy, and playwright install chromium.
"""
import base64,io,json,os,re,subprocess,sys,textwrap
from PIL import Image,ImageDraw,ImageFont
HERE=os.path.dirname(os.path.abspath(__file__));SITE=os.path.dirname(os.path.dirname(HERE))
def font(n):
    for f in('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','/System/Library/Fonts/Supplemental/Arial Bold.ttf'):
        if os.path.exists(f):return ImageFont.truetype(f,n)
    return ImageFont.load_default()
def node(js):
    r=subprocess.run(['node','-e',js],capture_output=True,text=True,cwd=HERE)
    if r.returncode:sys.exit(r.stderr[-1500:])
    return json.loads(r.stdout)
def texts():
    return node("""const fs=require('fs'),S='../../';global.window={};eval(fs.readFileSync(S+'moves.js','utf8'));const h=fs.readFileSync(S+'index.html','utf8'),i=h.indexOf('const C=['),C=eval(h.slice(i+8,h.indexOf('\\n]',i)+2));
      const o={};for(const c of C)o[c.id||c[0]]=c.s||c[3];for(const m of window.MOVES)o[m.id]=m.s;console.log(JSON.stringify(o))""")
def sticks(name):
    import numpy as np
    F=np.array(node(f"const I=require('./import'),r=require('../build');console.log(JSON.stringify(require('./made/{name}')({{...I,T:r.T,V:r.V}}).map(f=>f.map(p=>p.map(v=>v.toArray())))))"))
    L=[(0,2),(2,4),(4,6),(6,8),(1,3),(3,5),(5,7),(7,9),(8,9),(8,20),(9,20),(20,10),(20,11),(10,11),(10,12),(12,14),(14,16),(16,18),(11,13),(13,15),(15,17),(17,19),(21,22),(10,21),(11,21)]
    W=300;V=[('side',0,.15),('feet',1.57,.25),('other side',3.14,.15),('above',0,1.45)];im=Image.new('RGB',(W*len(F),W*len(V)),'white');d=ImageDraw.Draw(im);c=F.mean(axis=(0,1,2))
    import math
    for v,(n,a,e) in enumerate(V):
        for k,P in enumerate(F):
            q=P-c;x=q[...,0]*math.cos(a)-q[...,2]*math.sin(a);z=q[...,0]*math.sin(a)+q[...,2]*math.cos(a);y=q[...,1]*math.cos(e)-z*math.sin(e);z2=q[...,1]*math.sin(e)+z*math.cos(e)
            X=W*k+W/2+x*165;Y=W*v+W*.55-y*165
            for _,p,i,j in sorted((z2[p][i]+z2[p][j],p,i,j) for p in(0,1) for i,j in L):
                limb=i<20 and j<20 and (i,j) not in((8,9),(10,11));right=i%2==1
                col=[((20,70,220),(130,180,255),(0,20,110)),((200,20,40),(255,150,160),(120,0,20))][p][2 if not limb else 0 if right else 1];d.line([X[p][i],Y[p][i],X[p][j],Y[p][j]],fill=col,width=6)
            for p in(0,1):d.ellipse([X[p][22]-12,Y[p][22]-12,X[p][22]+12,Y[p][22]+12],outline=[(20,70,220),(200,20,40)][p],width=4)
            d.text((W*k+6,W*v+4),f'{n} {k+1}',fill='black',font=font(13))
    im.save('view.png');print('view.png',im.size,'bright limbs are right, pale limbs are left')
def shots(name,step,every):
    from playwright.sync_api import sync_playwright
    W,H=400,340;pl=open(SITE+'/player.js').read();h=open(SITE+'/index.html').read();a='  W={';i=h.index('const start=d=>{held');tmp=[SITE+'/_view.js',SITE+'/_view.html']
    try:
        open(tmp[0],'w').write(pl.replace(a,'  window.__pv=e=>eval(e);\n'+a));open(tmp[1],'w').write((h[:i]+'window.__=e=>eval(e);'+h[i:]).replace('src="player.js"','src="_view.js"'))
        with sync_playwright() as p:
            b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':620,'height':800});g.on('pageerror',lambda e:print('page error',str(e)[:300]))
            g.goto('file://'+tmp[1]+'#positions');g.wait_for_timeout(1500);g.evaluate("()=>{__('world()')}");g.evaluate("e=>__(e)","openStudy('b10')");g.wait_for_timeout(900);pv=lambda x:g.evaluate('e=>__pv(e)',x);pv('W.real(true)');pv(f'ren.setSize({W*2},{H*2},false);cam.aspect={W}/{H};cam.updateProjectionMatrix();1')
            at=pv(f"load('{name}').at");n=pv(f"load('{name}').F.length")
            jobs=[(at[step],a,f'step {step+1}') for a in('[0,.45]','[1.57,.45]','[3.14,.45]','[4.7,.45]','[0,1.5]')] if step is not None else [(round(k*(n-1)/9),None,f'{k*100//9}%') for k in range(10)] if every else [(f,None,f'step {k+1}') for k,f in enumerate(at)]
            T=[]
            for f,a,lab in jobs:
                u=pv(f"""(()=>{{const f=load('{name}').F[{f}];put(f);[az,el]={a or "A['"+name+"'].v||VIEW['"+name+"']||[.5,.36]"};const q=f.flatMap(p=>[...p.v]),c=V(0,0,0);q.forEach(v=>c.add(v));c.divideScalar(q.length);const R=Math.max(...q.map(v=>v.distanceTo(c)))+22,d=R*2.5;
                  cam.position.set(c.x+d*Math.sin(az)*Math.cos(el),c.y+d*Math.sin(el),c.z+d*Math.cos(az)*Math.cos(el));cam.up.set(0,1,0);cam.lookAt(c.x,c.y,c.z);cam.updateMatrixWorld();ren.setClearColor(0xe6edfb,1);ren.render(sc,cam);return ren.domElement.toDataURL('image/jpeg',.9)}})()""")
                T.append((Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').resize((W,H),Image.LANCZOS),lab))
            b.close()
    finally:
        for t in tmp:
            if os.path.exists(t):os.remove(t)
    tx=texts().get(name,[]);o=Image.new('RGB',(W*5,(H+44)*((len(T)+4)//5)),'white');d=ImageDraw.Draw(o)
    for k,(im,lab) in enumerate(T):
        x,y=W*(k%5),(H+44)*(k//5);o.paste(im,(x,y));d.text((x+6,y+4),f'{name} {lab}',fill='black',font=font(16))
        t=tx[step] if step is not None and k==0 else tx[k] if step is None and not every and k<len(tx) else ''
        for j,l in enumerate(textwrap.wrap(t,46)[:2]):d.text((x+6,y+H+3+j*19),l,fill='black',font=font(14))
    o.save('view.png');print('view.png',o.size)
a=sys.argv[1:] or sys.exit(__doc__);name,_,st=a[0].partition(':');mode=a[1] if len(a)>1 else ''
sticks(name) if mode=='sticks' else shots(name,int(st)-1 if st else None,mode=='all')
