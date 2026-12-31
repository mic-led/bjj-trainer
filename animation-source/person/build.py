# Turns MakeHuman's CC0 base body into one skinned person in a gi that fits this app's skeleton and thicknesses.
import sys,json,numpy as np
# Get the body first: git clone --depth 1 https://github.com/makehumancommunity/makehuman (its assets are CC0).
# Then, from this folder: python3 build.py path/to/makehuman/makehuman/data/   It writes ../../person.js
D=sys.argv[1]
V=np.array([list(map(float,l.split()[1:4])) for l in open(D+'3dobjs/base.obj') if l.startswith('v ')])
def tgt(n,w):
    for l in open(D+'targets/macrodetails/'+n+'.target'):
        if l[0] in '#\n':continue
        a=l.split();V[int(a[0])]+=w*np.array(list(map(float,a[1:4])))
tgt('caucasian-male-young',1);tgt('universal-male-young-averagemuscle-averageweight',.65);tgt('universal-male-young-maxmuscle-averageweight',.35)
sk=json.load(open(D+'rigs/default.mhskel'));J={k:V[v].mean(0) for k,v in sk['joints'].items()}
import json,re,base64,numpy as np
F=[];g=None
for l in open(D+'3dobjs/base.obj'):
    if l.startswith('g '):g=l.split()[1]
    elif l.startswith('f ') and g in('body','helper-l-eye','helper-r-eye'):F.append((g,[int(a.split('/')[0])-1 for a in l.split()[1:]]))
C=lambda p:np.stack([-p[...,0]*10,(p[...,1]-1.15)*10,-p[...,2]*10],-1)
V=C(V);J={k:C(v) for k,v in J.items()};H=lambda n:J[n+'____head'];TL=lambda n:J[n+'____tail']
un=lambda v:v/np.linalg.norm(v)
# ---- bones. Each has a rest frame before (old) and after (new) fitting: origin and columns x,y,z, plus a scale
B={}
def bone(n,o,oB,no,s=(1,1,1),nB=None):B[n]=dict(o=np.array(o,float),B=np.array(oB,float),no=np.array(no,float),nB=np.array(oB if nB is None else nB,float),s=np.array(s,float),i=len(B))
I=np.eye(3);W=[0,23,0]
bone('hip',[0,0,-3.2],I,[0,0,0],(1.07,1,1));bone('lum',[0,23,-3.6],I,W,(1.07,1,1));bone('chest',[0,23,-3.4],I,W,(1.06,1,1));bone('neck',[0,50.5,-3.2],I,[0,52,0]);bone('head',[0,69.5,-6],I,[0,73,0])
S=17.
for sd,k in(('R',1),('L',-1)):
    a,e,w=H('upperarm01.'+sd),H('lowerarm01.'+sd),H('wrist.'+sd)
    sh=np.array([k*S,47,0.]);u=un(e-a);l=un(w-e);n=un(np.cross(u,l));FB=np.stack([n,u,np.cross(n,u)],1);LB=np.stack([n,l,np.cross(n,l)],1)
    base=np.array([k*7,44,-2.]);el=sh+u*31;wr=el+l*31
    bone('cl'+sd,H('clavicle.'+sd)*[1,1,1],I,H('clavicle.'+sd)+(sh-a)*.2)
    for q in('uh','u1','u2'):bone(q+sd,a,FB,sh,(1,31/np.linalg.norm(e-a),1))
    for q in('eh','f1','f2'):bone(q+sd,e,LB,el,(1,29.5/np.linalg.norm(w-e),1))
    hy=un(H('finger3-1.'+sd)-w);ac=un(H('finger2-1.'+sd)-H('finger5-1.'+sd));hz=un(np.cross(ac,hy))*k;hx=np.cross(hy,hz)
    # palm side: the fingertips curl toward it
    if np.dot(TL('finger3-3.'+sd)-H('finger3-1.'+sd),hz)<0:print('palm flipped',sd);hz=-hz;hx=-hx
    HB=np.stack([hx,hy,hz],1);hs=.8;hw=wr-l*1.5
    print(sd,'thumb side x',np.round(np.dot(H('finger1-2.'+sd)-w,hx),1),'palm/forearm',np.round([np.dot(l,hx),np.dot(l,hy),np.dot(l,hz)],2))
    bone('hand'+sd,w,HB,hw,(hs,hs,hs));HP=lambda p:hw+(p-w)*hs
    for q,j in(('g1',1),('g2',2),('g3',3)):
        p=np.mean([H(f'finger{f}-{j}.{sd}') for f in(2,3,4,5)],0);bone(q+sd,p,HB,HP(p),(hs,hs,hs))
    for q,j in(('t1',1),('t2',2)):p=H(f'finger1-{j}.{sd}');bone(q+sd,p,HB,HP(p),(hs,hs,hs))
    a,e,w=H('upperleg01.'+sd),H('lowerleg01.'+sd),H('foot.'+sd);hp=np.array([k*8.5,0,0.]);u=un(e-a);l=un(w-e)
    f=np.array([0,0,1.]);f=un(f-u*np.dot(f,u));FB=np.stack([np.cross(u,f),u,f],1);f=np.array([0,0,1.]);f=un(f-l*np.dot(f,l));LB=np.stack([np.cross(l,f),l,f],1)
    kn=hp+u*44;an=kn+l*44
    for q in('hh','h1','h2'):bone(q+sd,a,FB,hp,(1,44/np.linalg.norm(e-a),1))
    for q in('kh','s1'):bone(q+sd,e,LB,kn,(1,44/np.linalg.norm(w-e),1))
    tz=H('toe2-1.'+sd)-w;tz[1]=0;tz=un(tz);ty=np.array([0,1.,0]);FT=np.stack([np.cross(ty,tz),ty,tz],1);fs=np.array([.9,.68,.86])
    print(sd,'big toe side x',np.round(np.dot(H('toe1-1.'+sd)-w,FT[:,0]),1))
    bone('foot'+sd,w,FT,an,fs);p=np.mean([H(f'toe{t}-1.{sd}') for t in(1,2,3,4,5)],0);bone('toe'+sd,p,FT,an+FT@(fs*(FT.T@(p-w))),fs)
def where(n):
    m=re.match(r'(.*)\.([LR])$',n);r,s=(m.group(1),m.group(2)) if m else (n,'')
    if r in('root','spine05','pelvis','spine04'):return 'hip'
    if r=='spine03':return 'lum'
    if r in('spine02','spine01','breast'):return 'chest'
    if r.startswith('neck'):return 'neck'
    if r in('clavicle','shoulder01'):return 'cl'+s
    d={'upperarm01':'u1','upperarm02':'u2','lowerarm01':'f1','lowerarm02':'f2','wrist':'hand','upperleg01':'h1','upperleg02':'h2','lowerleg01':'s1','lowerleg02':'s1','foot':'foot'}
    if r in d:return d[r]+s
    if r.startswith('metacarpal'):return 'hand'+s
    if r.startswith('toe'):return 'toe'+s
    m=re.match(r'finger(\d)-(\d)',r)
    if m:return (('t'+('1' if m.group(2)=='1' else '2')) if m.group(1)=='1' else 'g'+m.group(2))+s
    return 'head'
ww=json.load(open(D+'rigs/default_weights.mhw'))['weights'];N=len(V);WT=np.zeros((N,len(B)))
for n,l in ww.items():
    b=B[where(n)]['i']
    for i,x in l:WT[i,b]+=x
WT/=np.maximum(WT.sum(1,keepdims=True),1e-9)
# ---- fit: move every vertex with its bones to the new lengths
def fit(P,W):
    out=np.zeros_like(P)
    for b in B.values():
        A=b['nB']@np.diag(b['s'])@b['B'].T;out+=W[:,[b['i']]]*((P-b['o'])@A.T+b['no'])
    return out
P=fit(V,WT)
# ---- thickness: bring each limb to the radius the poses were solved with
from numpy import interp
prof={'arm':([0,.18,.48,.8,1],[6.9,7.3,6.7,5.5,5.4]),'fore':([0,.22,.45,.83,1],[5.4,5.9,5.35,4.2,3.8]),'thigh':([0,.22,.55,.85,1],[9.2,9.7,9,7.4,7.2]),'shin':([0,.18,.36,.72,1],[7.2,7.1,7.3,5.4,4.5])}
bi=lambda *n:[B[x]['i'] for x in n]
def limb(P,sd,name,A,Bn,ln,bones,mult):
    o=B[A]['no'];u=B[A]['nB'][:,1];wt=WT[:,bi(*bones)].sum(1);d=P-o;t=d@u/ln;r=d-np.outer(d@u,u);rad=np.linalg.norm(r,axis=1)
    m=wt>.6;ts=np.linspace(0,1,11);av=[]
    for x in ts:
        q=m&(abs(t-x)<.06);av.append(np.median(rad[q]) if q.sum()>5 else np.nan)
    av=np.array(av);ok=~np.isnan(av);av=interp(ts,ts[ok],av[ok]);want=interp(ts,*prof[name]);ra=want/av
    print(sd,name,'body',np.round(av,1),'poses',np.round(want,1))
    k=interp(np.clip(t,0,1),ts,ra)*mult;return r*((k-1)*wt)[:,None]
CL=P.copy()
for sd in 'RL':
    for a in((sd,'arm','u1'+sd,0,31,('u1'+sd,'u2'+sd)),(sd,'fore','f1'+sd,0,31,('f1'+sd,'f2'+sd)),(sd,'thigh','h1'+sd,0,44,('h1'+sd,'h2'+sd)),(sd,'shin','s1'+sd,0,44,('s1'+sd,))):CL+=limb(P,*a,.97)

# ---- the gi: the body's own surface, let out a little and smoothed so it hangs like cloth
body=[f for g,f in F if g=='body'];used=np.unique(np.concatenate(body))
def tri(fs):
    out=[]
    for f in fs:
        for i in range(1,len(f)-1):out.append((f[0],f[i],f[i+1]))
    return np.array(out)
def normals(P,T):
    n=np.zeros_like(P);c=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]])
    for i in range(3):np.add.at(n,T[:,i],c)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
TB=tri(body);dom=WT.argmax(1);nm=list(B);D0=np.array([re.sub('[RL]$','',nm[i]) if nm[i] not in('hip','lum','chest','neck','head') else nm[i] for i in dom])
along=np.zeros(N)
for sd in 'RL':
    for a,ln in(('f1',31),('s1',44)):
        b=B[a+sd];q=(P-b['no'])@b['nB'][:,1]/ln;m=np.isin(dom,bi(a+sd,'hand'+sd,*(('f2'+sd,) if a=='f1' else ('foot'+sd,))));along[m]=q[m]
x,y,z=P.T
VX=lambda yy:np.interp(yy,[13,30,36,42,47,60],[-7,0,2.4,4.8,6.8,7]);vee=(z<1)&(abs(x)<VX(y)-.7)&(y>31)
cloth=np.isin(D0,['hip','lum','chest','cl','uh','u1','u2','h1','h2','hh'])|(np.isin(D0,['eh','f1','f2'])&(along<.84))|(np.isin(D0,['kh','s1'])&(along<.84))
neckr=np.hypot(x,(z-1)*.9);neckr=np.hypot(x,z-1);# the neckline is a tilted ring around the neck, seen from a point inside the chest
NC=np.array([0,49,2.]);EL=lambda f:np.interp(f,[.2*np.pi,.33*np.pi,.5*np.pi,.75*np.pi,np.pi],[.25,.62,.86,.72,.66])
dv=P-NC;fa=np.arctan2(abs(dv[:,0]),-dv[:,2]);ele=np.arctan2(dv[:,1],np.hypot(dv[:,0],dv[:,2]))
cloth|=(D0=='neck');cloth&=~((ele>EL(fa)+.07)&(y>47))&~vee&~(D0=='head')
Nn=normals(P,TB)
def smooth(P,T,m,it,lam=.5,fix=None):
    E=np.unique(np.sort(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1),axis=0);P=P.copy()
    for _ in range(it):
        s=np.zeros_like(P);c=np.zeros(len(P));np.add.at(s,E[:,0],P[E[:,1]]);np.add.at(s,E[:,1],P[E[:,0]]);np.add.at(c,E[:,0],1);np.add.at(c,E[:,1],1)
        a=s/np.maximum(c,1)[:,None];k=m&(c>0);P[k]+=lam*(a[k]-P[k])
    return P
TC=np.array([t for t in TB if cloth[t].all()]);cv=np.zeros(N,bool);cv[np.unique(TC)]=1
trunk=np.isin(D0,['hip','lum','chest','cl','hh','uh','neck'])|(np.isin(D0,['h1'])&(y>-12));P0=P.copy();P=smooth(P,TB,cloth&trunk,16);P=smooth(P,TB,cloth&(z<-3)&(y>27)&(y<46)&(abs(x)>4),700,.9);CL=CL+P-P0;Nn=normals(P,TB);loose=np.where(trunk,1.3,.9)
from collections import Counter
eg=Counter(tuple(sorted(e)) for t in TC for e in((t[0],t[1]),(t[1],t[2]),(t[2],t[0])));rim=np.zeros(N,bool);rim[[v for e,n in eg.items() if n==1 for v in e]]=1;rim&=trunk
free=cv&~rim;CL=smooth(CL+Nn*loose[:,None],TC,free,10);CL=smooth(CL,TC,free&trunk,18)
# smoothing shrinks tubes, so put the volume back, and never let skin show through
Cn=normals(CL,TC);gap=((CL-P)*Cn).sum(1);CL+=Cn*np.clip(.7-gap,0,4)[:,None]*cv[:,None];CL=smooth(CL,TC,free,3,.4)
# vertices of the finished person: skin, then cloth, then extras
out=dict(p=[],w=[]);idx={}
def add(P_,W_):
    s=sum(len(a) for a in out['p']);out['p'].append(np.asarray(P_,float));out['w'].append(np.asarray(W_,float));return s
def put(part,kind,T):idx.setdefault((part,kind),[]).append(np.asarray(T))
part_of={'hip':'W','lum':'W','chest':'C','cl':'C','neck':'N','head':'H','u':'u','uh':'u','u1':'u','u2':'u','eh':'f','f1':'f','f2':'f','hand':'h','g1':'h','g2':'h','g3':'h','t1':'h','t2':'h','hh':'t','h1':'t','h2':'t','kh':'s','s1':'s','foot':'k','toe':'k'}
def pname(v):
    d=nm[np.argmax(WT[v].sum(0))];sd=d[-1] if d not in('hip','lum','chest','neck','head') else '';r=d[:-1] if sd else d;q=part_of[r];return q if q in 'WCNH' else sd+q
def parts(T,kind,remap):
    for t in T:PT.setdefault((pname(t),kind),[]).append([remap[i] for i in t])
PT={}
near=smooth(np.repeat(cloth[:,None]*1.,3,1),TB,np.ones(N,bool),3,1.)[:,0]
TS=np.array([t for t in TB if near[t].min()<.97 or not cloth[t].all()]);sv=np.unique(TS)
# skin that sits under cloth is pulled in a touch
P=np.where((near<.9)[:,None],P0,P);PS=P-Nn*(cloth*np.where(trunk,2.4,.4))[:,None]
s0=add(PS[sv],WT[sv]);rs=dict(zip(sv,range(s0,s0+len(sv))))
hair=(D0=='head')&((y>74.5+np.clip(-z-3,0,20)*.75)|((z>2.5)&(y>67.5)))&~((abs(x)>7.2)&(z<3.6)&(y<76.5))
TH=np.array([t for t in TB if hair[t].all()]);parts([t for t in TS if not hair[t].all()],'skin',rs)
eh=Counter(tuple(sorted(e)) for t in TH for e in((t[0],t[1]),(t[1],t[2]),(t[2],t[0])));lp=np.array([e for e,n in eh.items() if n==1]);HP_=P+Nn*.75
for _ in range(7):
    q=np.zeros_like(HP_);c=np.zeros(N);np.add.at(q,lp[:,0],HP_[lp[:,1]]);np.add.at(q,lp[:,1],HP_[lp[:,0]]);np.add.at(c,lp.reshape(-1),1);k=c==2;HP_[k]=.5*HP_[k]+.5*q[k]/c[k][:,None]
hv=np.unique(TH);hs0=add(HP_[hv],WT[hv]);rh=dict(zip(hv,range(hs0,hs0+len(hv))));parts(TH,'hair',rh);parts([t for t in TS if hair[t].all()],'skin',rs)
edge=rim&(CL[:,2]<1)&(CL[:,1]>28)&(CL[:,1]<51)&(abs(abs(CL[:,0])-VX(CL[:,1]))<5);CL[edge,0]=np.sign(CL[edge,0])*VX(CL[edge,1]);CL[edge,2]+=.4
cvv=np.unique(TC);c0=add(CL[cvv],WT[cvv]);rc=dict(zip(cvv,range(c0,c0+len(cvv))));parts(TC,'gi',rc)
# hems: fold each open edge back to the skin so the cloth has thickness
from collections import Counter
ed=Counter(tuple(sorted(e)) for t in TC for e in((t[0],t[1]),(t[1],t[2]),(t[2],t[0])))
hem=[(a,b) for t in TC for a,b in((t[0],t[1]),(t[1],t[2]),(t[2],t[0])) if ed[tuple(sorted((a,b)))]==1 and not np.isin(D0[[a,b]],['hip','lum','chest','cl','neck','uh','u1']).any()];he=np.unique(hem)
h1=add(CL[he]+Cn[he]*.35,WT[he]);h2=add(P[he]*.75+CL[he]*.25,WT[he]);r1=dict(zip(he,range(h1,h1+len(he))));r2=dict(zip(he,range(h2,h2+len(he))))
for a,b in hem:
    k=pname([a,b]);PT.setdefault((k,'trim'),[]).extend([[rc[b],rc[a],r1[a]],[rc[b],r1[a],r1[b]],[r1[b],r1[a],r2[a]],[r1[b],r2[a],r2[b]]])
# rays onto the finished surface, for the belt and lapels
TR=TB;SP=smooth(np.where(cloth[:,None],CL,P+Nn*1.0),TB,np.isin(D0,['hip','lum','chest','cl','neck','hh','h1']),8)
for _ in range(2):
    ns=normals(SP,TB);SP+=ns*np.clip(.3-((SP-np.where(cloth[:,None],CL,P))*ns).sum(1),0,2)[:,None]
tk=np.array([t for t in TR if np.isin(D0[t],['hip','lum','chest','cl','neck','uh','hh','h1']).all() and P[t][:,1].max()<63]);A0,A1,A2=(SP[tk[:,i]] for i in range(3));e1,e2=A1-A0,A2-A0
def hit(o,d,first=False):
    o=np.array(o,float);d=un(np.array(d,float));h=np.cross(d,e2);a=(e1*h).sum(1);f=1/np.where(abs(a)<1e-9,1e9,a);s=o-A0;u=f*(s*h).sum(1);q=np.cross(s,e1);v=f*(q@d);t=f*(e2*q).sum(1)
    ok=(u>-1e-6)&(v>-1e-6)&(u+v<1+1e-6)&(t>0);i=(np.where(ok,t,1e9).argmin() if first else np.where(ok,t,-1).argmax())
    if not ok.any():return None
    w=(1-u[i]-v[i])*WT[tk[i,0]]+u[i]*WT[tk[i,1]]+v[i]*WT[tk[i,2]];return o+d*t[i],w
def ribbon(rows,ws,part,kind,close=False):
    n,m=len(rows),len(rows[0]);s=add(np.reshape(rows,(-1,3)),np.reshape(ws,(-1,len(B))));T=[]
    for i in range(n if close else n-1):
        j=(i+1)%n
        for k in range(m-1):a,b,c,d=s+i*m+k,s+i*m+k+1,s+j*m+k+1,s+j*m+k;T+=[[a,c,b],[a,d,c]]
    PT.setdefault((part,kind),[]).extend(T)
rows=[];ws=[]
for a in np.linspace(0,2*np.pi,48,endpoint=False):
    d=[np.sin(a),0,np.cos(a)];pr=[hit([0,yy,0],d) for yy in(9,11,13)];r=max(np.hypot(p[0][0],p[0][2]) for p in pr);dv=np.array(d);w=pr[1][1]
    rows.append([[*(dv*(r-.6)+[0,8.9,0])],[*(dv*(r+1.1)+[0,9,0])],[*(dv*(r+1.3)+[0,11,0])],[*(dv*(r+1.1)+[0,13,0])],[*(dv*(r-.6)+[0,13.1,0])]]);ws.append([w]*5)
ribbon(rows,ws,'W','belt',True);front=min(r[2][2] for r in rows)
# lapels: from the back of the neck, over the collarbone, crossing at the chest and under the belt
def lapel(k,lift):
    # from the back of the neck around to the collarbone, then down the edge of the opening and under the belt
    c=[];dn=[]
    for f in np.linspace(np.pi,.36*np.pi,18):c.append([f,0,0]);dn.append(1)
    for yy in np.linspace(48.5,12.5,34):c.append([k*VX(yy),yy,0]);dn.append(0)
    rows=[];ws=[]
    for i,(q,top) in enumerate(zip(c,dn)):
        q=np.array(q);row=[]
        if not top:t=np.array(c[min(i+1,len(c)-1)])-np.array(c[i] if dn[i-1] else c[i-1]);side=un(np.array([t[1],-t[0],0]));side*=np.sign(side[0])*k
        for o in(-2.2,-1,1,2.4):row.append(hit(NC,[k*np.sin(q[0])*np.cos(EL(q[0])-o*.105),np.sin(EL(q[0])-o*.105),-np.cos(q[0])*np.cos(EL(q[0])-o*.105)],True) if top else hit([q[0]+side[0]*o,q[1]+side[1]*o,-60],[0,0,1],True))
        rows.append([None if h is None else h[0] for h in row]);ws.append([None if h is None else h[1] for h in row])
    for j in range(4):
        good=[i for i in range(len(rows)) if rows[i][j] is not None];
        for i in range(len(rows)):
            if rows[i][j] is None:g=min(good,key=lambda x:abs(x-i));rows[i][j]=rows[g][j];ws[i][j]=ws[g][j]
    R=np.array(rows,float);WR=np.array(ws,float)
    for _ in range(5):R[1:-1]=(R[:-2]+2*R[1:-1]+R[2:])/4;WR[1:-1]=(WR[:-2]+2*WR[1:-1]+WR[2:])/4
    R[0,:,0]=0
    t=np.gradient(R,axis=0);ac=R[:,-1:]-R[:,:1];n=np.cross(t,np.repeat(ac,4,1));n/=np.linalg.norm(n,axis=2,keepdims=True);n*=np.sign((n*(R-[0,40,3])).sum(2,keepdims=True))
    up=R+n*(np.array([.55,.95,.95,.55])[None,:,None]+lift);lo=R-n*.5
    ribbon(np.concatenate([lo[:,:1],up,lo[:,-1:]],1),np.concatenate([WR[:,:1],WR,WR[:,-1:]],1),'C','trim')
lapel(1,.15);lapel(-1,.75)
# skirt of the jacket, let out below the belt
RS=[];WS=[]
for a in np.linspace(0,2*np.pi,56,endpoint=False):
    d=np.array([np.sin(a),0,np.cos(a)]);r=0;row=[];wr=[]
    for n,yy in enumerate((11,7.5,3.5,-1,-5.5,-10)):
        h=hit([0,yy,0],d);r=max(r*(1.0 if n<3 else 1.02),np.hypot(h[0][0],h[0][2])+(.8 if yy>0 else 1.9) if h else 0)
        side=np.zeros(len(B));k=np.clip((6-yy)/26,0,.6);mix=np.clip(d[0]*1.6,-1,1);side[B['hip']['i']]=1-k;side[B['hhR']['i']]+=k*(.5+.5*mix);side[B['hhL']['i']]+=k*(.5-.5*mix)
        row.append(d*r+[0,yy,0]);wr.append(h[1]*.6+side*.4 if h else side)
    RS.append(row);WS.append(wr)
RS=np.array(RS);WS=np.array(WS)
for n in range(9):
    if n<3:RS=(np.roll(RS,1,0)+2*RS+np.roll(RS,-1,0))/4
    WS=(np.roll(WS,1,0)+2*WS+np.roll(WS,-1,0))/4
RS=np.concatenate([RS,RS[:,-1:]*[.965,1,.965]],1);WS=np.concatenate([WS,WS[:,-1:]],1)
ribbon(RS,WS,'W','gi',True)
# eyes and brows
for g_ in('helper-r-eye','helper-l-eye'):
    fs=[f for q,f in F if q==g_];v=np.unique(np.concatenate(fs));T=tri(fs);s1=add(P0[v]+[0,0,.05],np.eye(len(B))[[B['head']['i']]*len(v)]);m=dict(zip(v,range(s1,s1+len(v))));c=P0[v].mean(0);fz=P0[v][:,2].min()
    for t in T:
        q=P0[t].mean(0);PT.setdefault(('H','hair' if np.hypot(q[0]-c[0],q[1]-c[1])<.62 and q[2]<c[2] else 'eye'),[]).append([m[i] for i in t])
    bv=(D0=='head')&(abs(P0[:,1]-c[1]-1.75+.12*abs(abs(P0[:,0])-3.6))<.55)&(abs(abs(P0[:,0])-3.5)<2.2)&(np.sign(P0[:,0])==np.sign(c[0]))&(P0[:,2]<-3);TBv=np.array([t for t in TB if bv[t].all()])
    if len(TBv):
        v=np.unique(TBv);s1=add(P0[v]+Nn[v]*.12,WT[v]);m=dict(zip(v,range(s1,s1+len(v))));PT.setdefault(('H','hair'),[]).extend([[m[i] for i in t] for t in TBv])
# belt knot and tails
def blob(c,r,part,kind,w,rot=0):
    rr=[];wq=[]
    for a in np.linspace(0,2*np.pi,14,endpoint=False):
        l=[]
        for b in np.linspace(-np.pi/2,np.pi/2,8):
            sg=lambda v:np.sign(v)*abs(v)**.6;p=np.array([sg(np.cos(b))*sg(np.cos(a)),sg(np.sin(b)),sg(np.cos(b))*sg(np.sin(a))])*r;p=np.array([p[0]*np.cos(rot)-p[1]*np.sin(rot),p[0]*np.sin(rot)+p[1]*np.cos(rot),p[2]]);l.append(p+c)
        rr.append(l[::-1]);wq.append([w]*8)
    ribbon(rr,wq,part,kind,True)
hw=np.zeros(len(B));hw[B['hip']['i']]=1;hh=hw*.6;hh[B['hhR']['i']]=.2;hh[B['hhL']['i']]=.2
blob([0,11,front-.8],[3.1,2.5,1.5],'W','belt',hw)
for k in(-1,1):blob([k*3.9,4.6,front-1.2],[1.75,6.6,.55],'W','belt',hh,k*.42)
# ---- the front of the jacket belongs to the chest, so raising an arm doesn't pull it open
PP=np.concatenate(out['p']);WW=np.concatenate(out['w'])
arm=bi(*[b+sd for sd in 'RL' for b in('cl','uh','u1','u2')]);keep=np.clip((13.5-abs(PP[:,0]))/6,0,1)*np.clip((3-PP[:,2])/5,0,1)*((PP[:,1]>12)&(PP[:,1]<54));mv=WW[:,arm]*keep[:,None];WW[:,arm]-=mv;WW[:,B['chest']['i']]+=mv.sum(1)
# ---- half joints: skin between two bones follows a bone turned half way, so bent joints keep their shape
for sd in 'RL':
    for par,h,ch in((('cl','chest','lum','neck'),'uh',('u1','u2')),(('u1','u2'),'eh',('f1','f2')),(('hip','lum'),'hh',('h1','h2')),(('h1','h2'),'kh',('s1',))):
        g=lambda t:bi(*[(x if x in B else x+sd) for x in t]);pi,ci,hi=g(par),g(ch),B[h+sd]['i'];a,b=WW[:,pi].sum(1),WW[:,ci].sum(1);m=np.minimum(a,b);T=np.maximum(m,1e-9)
        WW[:,pi]*=(1-m/np.maximum(a,1e-9))[:,None];WW[:,ci]*=(1-m/np.maximum(b,1e-9))[:,None];WW[:,hi]+=2*m
top=np.argsort(-WW,1)[:,:4];tw=np.take_along_axis(WW,top,1);tw/=tw.sum(1,keepdims=True);q=np.round(tw*255).astype(int);q[:,0]+=255-q.sum(1)
order=[];groups=[]
for (p,k),t in sorted(PT.items()):
    groups.append([p,k,sum(len(x)*3 for x in order),len(t)*3]);order.append(np.array(t))
ix=np.concatenate(order);b64=lambda a,t:base64.b64encode(np.asarray(a).astype(t).tobytes()).decode()
data=dict(p=b64(np.round(PP*100),'<i2'),b=b64(top,'u1'),w=b64(q,'u1'),i=b64(ix.reshape(-1),'<u2'),g=groups,bones={n:dict(o=np.round(b['no'],3).tolist(),m=np.round(b['nB'].T.reshape(-1),4).tolist()) for n,b in B.items()})
s='// One person in a gi, made from MakeHuman\'s base body (CC0, makehumancommunity.org) by animation-source/person/build.py. Do not edit by hand.\nwindow.PERSON='+json.dumps(data,separators=(',',':'))+';\n'
open('../../person.js','w').write(s);print('verts',len(PP),'tris',len(ix),'KB',len(s)//1024,'groups',len(groups))
