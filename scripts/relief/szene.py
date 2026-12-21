import numpy as np, json, math, sys, os
import mitsuba as mi
mi.set_variant('llvm_ad_rgb' if os.environ.get('LL') else 'scalar_rgb')
from scipy import ndimage as nd
from PIL import Image, ImageDraw
D=np.load('dem.npz'); A=np.maximum(D['A'],0); x0,y0,z=int(D['x0']),int(D['y0']),int(D['z'])
N=2**z*256
def px(lon,lat): return (lon+180)/360*N-x0*256,(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*N-y0*256
def rings():
    t=json.load(open('wa/package/countries-10m.json')); s,tr=t['transform']['scale'],t['transform']['translate']
    arcs=[]
    for a in t['arcs']:
        x=y=0;o=[]
        for dx,dy in a: x+=dx;y+=dy;o.append((x*s[0]+tr[0],y*s[1]+tr[1]))
        arcs.append(o)
    g=[g for g in t['objects']['countries']['geometries'] if g['properties']['name']=='Germany'][0]
    R=[]
    for poly in g['arcs']:
        r=[]
        for i in poly[0]: p=arcs[i] if i>=0 else arcs[~i][::-1]; r+=p if not r else p[1:]
        R.append(r)
    return R
S=3  # supersample mask
H,W=A.shape
im=Image.new('L',(W*2,H*2)); d=ImageDraw.Draw(im)
for r in rings():
    q=[(a*2,b*2) for a,b in (px(*p) for p in r)]
    ar=abs(sum(q[i][0]*q[i-1][1]-q[i-1][0]*q[i][1] for i in range(len(q))))/2
    if ar>250*4: d.polygon(q,fill=255)
M=nd.gaussian_filter(np.asarray(im.resize((W,H),Image.BOX)).astype(float)/255,1.2)
E=float(os.environ.get('EX',16)); step=int(os.environ.get('STEP',2))
kmpp=40075/N*math.cos(math.radians(51.2))
h=nd.gaussian_filter(A,float(os.environ.get("SM",1.4)))
Z=(h/1000)**.82*E/kmpp   # in px
M2=M[::step,::step]; Z2=Z[::step,::step]; hh,ww=M2.shape
yy,xx=np.mgrid[0:hh,0:ww]*step
C=(px(10.4,51.15))
def world(X,Y,Zv): return np.stack([X-C[0],-(Y-C[1]),Zv],-1)
SLAB=16.
ins=M2>.5
# snap border vertices: move to isoline by gradient
gy,gx=np.gradient(M2,step); g2=gx**2+gy**2+1e-6
near=(np.abs(M2-.5)<.45)&(nd.binary_dilation(ins)^nd.binary_erosion(ins))
dxs=np.clip((.5-M2)*gx/g2,-step*.7,step*.7)*near; dys=np.clip((.5-M2)*gy/g2,-step*.7,step*.7)*near
V=world(xx+dxs,yy+dys,Z2).reshape(-1,3)
use=nd.binary_dilation(ins,np.ones((3,3)))
cell=ins[:-1,:-1]|ins[1:,:-1]|ins[:-1,1:]|ins[1:,1:]
cell=(ins[:-1,:-1].astype(int)+ins[1:,:-1]+ins[:-1,1:]+ins[1:,1:])>=2
idx=np.arange(hh*ww).reshape(hh,ww)
a,b,c,e=idx[:-1,:-1][cell],idx[:-1,1:][cell],idx[1:,:-1][cell],idx[1:,1:][cell]
top=np.concatenate([np.stack([a,c,b],1),np.stack([b,c,e],1)])
# walls
from collections import Counter
P=np.pad(cell,1)
walls=[]
def add(mask,p,q): walls.append(np.stack([p[mask],q[mask]],1))
add(cell&~P[:-2,1:-1],idx[:-1,1:],idx[:-1,:-1]); add(cell&~P[2:,1:-1],idx[1:,:-1],idx[1:,1:])
add(cell&~P[1:-1,:-2],idx[:-1,:-1],idx[1:,:-1]); add(cell&~P[1:-1,2:],idx[1:,1:],idx[:-1,1:])
w=np.concatenate(walls); 
Vb=V.copy(); Vb[:,2]=-SLAB
n=len(w); WV=np.concatenate([V[w[:,0]],V[w[:,1]],Vb[w[:,0]],Vb[w[:,1]]]); i=np.arange(n)
WF=np.concatenate([np.stack([i,i+2*n,i+n],1),np.stack([i+n,i+2*n,i+3*n],1)])
def mesh(name,V,F,bsdf,smooth):
    used=np.unique(F); mp=np.zeros(len(V),int); mp[used]=np.arange(len(used)); V=V[used];F=mp[F]
    p=mi.Properties(); p['bsdf']=mi.load_dict(bsdf); 
    m=mi.Mesh(name,len(V),len(F),has_vertex_normals=smooth,props=p)
    if name=='t':
        q=np.clip(V[:,2]/np.percentile(Z[M>.5],99.6),0,1)[:,None]; st=[0,.12,.3,.55,.8,1.]; fa=np.array([[.40,.45,.48],[.46,.50,.53],[.54,.58,.60],[.64,.67,.68],[.76,.78,.79],[.92,.92,.92]])
        m.add_attribute('vertex_color',3,np.stack([np.interp(q[:,0],st,fa[:,k]) for k in range(3)],1).astype('f').ravel())
    t=mi.traverse(m)
    t['vertex_positions']=V.astype('f').ravel(); t['faces']=F.astype('u4').ravel()
    if smooth:
        fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); vn=np.zeros_like(V)
        for k in range(3): np.add.at(vn,F[:,k],fn)
        vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-9; t['vertex_normals']=vn.astype('f').ravel()
    t.update(); return m
# camera
tilt=math.radians(float(os.environ.get('TILT',34))); dist=5200; fov=float(os.environ.get('FOV',21.5))
tgt=np.array([0,-34.,0]); org=tgt+dist*np.array([0,-math.sin(tilt),math.cos(tilt)])
RW,RH=[int(v) for v in os.environ.get('RES','600x700').split('x')]
def project(X,Y,Zv):
    p=world(np.asarray(X,float),np.asarray(Y,float),np.asarray(Zv,float))-org
    f=(tgt-org)/np.linalg.norm(tgt-org); r=np.cross(f,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,f)
    s=1/math.tan(math.radians(fov/2)); d=p@f
    return .5+.5*(p@r)/d*s*RH/RW, .5-.5*(p@u)/d*s   # fov on y
def height(X,Y): return nd.map_coordinates(Z,[np.asarray(Y),np.asarray(X)],order=1)
