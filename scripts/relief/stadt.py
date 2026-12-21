import numpy as np, json, math, sys, os, time
import mitsuba as mi; mi.set_variant('llvm_ad_rgb')
from scipy import ndimage as nd
from PIL import Image, ImageDraw
import mapbox_earcut as ec
from shapely.geometry import shape, box, Polygon, LineString, Point
from shapely.ops import transform, unary_union
LON,LAT=10.7745,53.6993; kx=math.cos(math.radians(LAT))*111320; ky=111320
P=lambda g:transform(lambda x,y,z=None:((x-LON)*kx,(y-LAT)*ky),g)
G='../geo/'; R0=4600; S=float(os.environ.get('GS',7))  # Meter je Zelle
n=int(2*R0/S)+1; ax=np.linspace(-R0,R0,n); XX,YY=np.meshgrid(ax,ax[::-1])
D=np.load('rz.npz'); N=2**13*256
lon=XX/kx+LON; lat=YY/ky+LAT
px=(lon+180)/360*N-int(D['x0'])*256; py=(1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*N-int(D['y0'])*256
Z=nd.map_coordinates(nd.gaussian_filter(D['A'],3),[py,px],order=1)
def raster(polys,ss=2):
    im=Image.new('L',(n*ss,n*ss)); d=ImageDraw.Draw(im); f=lambda r:[((x+R0)/S*ss,(R0-y)/S*ss) for x,y in r.coords]
    for p in polys:
        for q in (p.geoms if hasattr(p,'geoms') else [p]):
            if q.geom_type!='Polygon': continue
            d.polygon(f(q.exterior),fill=255)
            for i in q.interiors: d.polygon(f(i),fill=0)
    return np.asarray(im.resize((n,n),Image.BOX)).astype(float)/255
W=[P(shape(q['g'])) for q in json.load(open(G+'water.json')) if 'Polygon' in q['g']['type']]
W=unary_union([w.buffer(0) for w in W if w.area>6000]).buffer(4).buffer(-4)
M=raster(list(W.geoms) if hasattr(W,'geoms') else [W])
lake=3.9
Zs=np.where(M>.5,np.nan,Z); Z=np.maximum(Z,lake+1.2)
dist=nd.distance_transform_edt(M<.5)*S; Z=lake+1.0+(Z-lake-1.0)*np.clip(dist/60,0,1)**.7
EX=float(os.environ.get('EX',1.8)); Z=(Z-lake)*EX
F=[P(shape(q['g'])).buffer(0) for q in json.load(open(G+'land2.json')) if 'Polygon' in q['g']['type'] and (q['c'] in('forest','wood','tree_row','scrub') or q['s'] in('forest','tree','shrub'))]
f=raster(F); rng=np.random.default_rng(3); noise=nd.gaussian_filter(rng.random((n,n)),7./S); noise=(noise-noise.min())/(noise.max()-noise.min())
f=np.where(nd.maximum_filter(M,5)>.3,0,f); Z=Z+f*(5+22*noise)
k=np.clip((nd.gaussian_filter(M,1.1)-.3)/.4,0,1); k=k*k*(3-2*k); Z=Z*(1-k)-6*k
C=json.load(open(G+'seg2.json'))
wid={'primary':11,'secondary':9,'tertiary':8,'residential':6,'unclassified':6,'living_street':5,'pedestrian':5}
roads=[P(shape(q['g'])).buffer(wid[q['c']]/2*1.25) for q in C if q['s']=='road' and q['c'] in wid]
hz=lambda x,y:nd.map_coordinates(Z,[np.atleast_1d((R0-np.asarray(y))/S),np.atleast_1d((np.asarray(x)+R0)/S)],order=1)
objs={}
def mat(c,r): return {'type':'twosided','bsdf':{'type':'principled','base_color':{'type':'rgb','value':c},'roughness':r,'specular':.5}}
def vmat(r,sp=.4): return {'type':'twosided','bsdf':{'type':'principled','base_color':{'type':'mesh_attribute','name':'vertex_color'},'roughness':r,'specular':sp}}
def add(V,Fc,b,smooth,col=None):
    p=mi.Properties(); p['bsdf']=mi.load_dict(b); m=mi.Mesh('m',len(V),len(Fc),has_vertex_normals=smooth,props=p)
    if col is not None: m.add_attribute('vertex_color',3,np.asarray(col,'f').ravel())
    t=mi.traverse(m)
    t['vertex_positions']=np.asarray(V,'f').ravel(); t['faces']=np.asarray(Fc,'u4').ravel()
    if smooth:
        fn=np.cross(V[Fc[:,1]]-V[Fc[:,0]],V[Fc[:,2]]-V[Fc[:,0]]); vn=np.zeros_like(V)
        for k in range(3): np.add.at(vn,Fc[:,k],fn)
        vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-9; t['vertex_normals']=vn.astype('f').ravel()
    t.update(); objs[f'o{len(objs)}']=m
idx=np.arange(n*n).reshape(n,n); a,b,c,d=idx[:-1,:-1].ravel(),idx[:-1,1:].ravel(),idx[1:,:-1].ravel(),idx[1:,1:].ravel()
# Farben: Wiese, Feld, Wald, Ufer
def lerp(a,b,t): return np.asarray(a)+(np.asarray(b)-np.asarray(a))*t[...,None]
gross=nd.gaussian_filter(rng.random((n,n)),260./S); gross=(gross-gross.min())/(gross.max()-gross.min())
G1=lerp([.36,.41,.44],[.44,.48,.50],np.clip((gross-.3)/.4,0,1))
G1=lerp(G1,lerp([.15,.20,.23],[.25,.31,.34],noise),np.clip(f*1.4,0,1))
G1=lerp(G1,[.50,.54,.56],np.exp(-dist/9)*.75)
add(np.stack([XX.ravel(),YY.ravel(),Z.ravel()],1),np.concatenate([np.c_[a,c,b],np.c_[b,c,d]]),vmat(.8),True,G1.reshape(-1,3))
st=max(1,int(14/S)); wx,wy=XX[::st,::st],YY[::st,::st]; wn=wx.shape[0]; tief=nd.distance_transform_edt(M>.5)*S; tief=nd.gaussian_filter(tief,2)[::st,::st]
wc=lerp([.035,.115,.155],[.006,.028,.046],np.clip(tief/75,0,1)**.6); wi=np.arange(wn*wn).reshape(wn,wn); a,b,c,d=wi[:-1,:-1].ravel(),wi[:-1,1:].ravel(),wi[1:,:-1].ravel(),wi[1:,1:].ravel()
add(np.stack([wx.ravel(),wy.ravel(),0*wx.ravel()],1),np.concatenate([np.c_[a,c,b],np.c_[b,c,d]]),vmat(.5,.12),False,wc.reshape(-1,3))
def solids(items,b):
    Vs=[];Fs=[];o=0
    for poly,z0,z1 in items:
        rings=[np.array(poly.exterior.coords)[:-1]]+[np.array(i.coords)[:-1] for i in poly.interiors]; A=np.concatenate(rings)[:,:2]
        T=ec.triangulate_float64(A.copy(),np.cumsum([len(r) for r in rings]).astype(np.uint32)).reshape(-1,3); 
        Vs.append(np.c_[A,np.full(len(A),z1)]);Fs.append(T+o);o+=len(A)
        for r in rings:
            k=len(r);i=np.arange(k);j=(i+1)%k;Vs.append(np.concatenate([np.c_[r[:,:2],np.full(k,z0)],np.c_[r[:,:2],np.full(k,z1)]]));Fs.append(np.concatenate([np.c_[i,j,j+k],np.c_[i,j+k,i+k]])+o);o+=2*k
    add(np.concatenate(Vs),np.concatenate(Fs),b,False)
B=[]
for q in json.load(open(G+'bld2.json')):
    g=P(shape(q['g']))
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        if p.area<35: continue
        p=p.simplify(.4); c=p.representative_point(); z=float(hz(c.x,c.y)[0]); h=q.get('h') or (q.get('f') or 0)*3.2 or (4 if p.area<70 else 7.5 if p.area<400 else 9)
        B.append((p,z-6,z+h*1.7))
# Haeuser: helle Waende, Satteldach in Ziegelrot, grosse Bauten mit hellem Flachdach
dach=[[.80,.81,.81],[.70,.72,.73],[.86,.86,.86],[.58,.61,.63]]; RV=[[] for _ in dach]; RF=[[] for _ in dach]; ro=[0]*4
wand=[];flach=[]
for p,z0,z1 in B:
    q=p.minimum_rotated_rectangle
    if q.geom_type!='Polygon': continue
    if p.area<900 and p.area/q.area>.62:
        c4=np.array(q.exterior.coords)[:4]; e1=np.linalg.norm(c4[1]-c4[0]); e2=np.linalg.norm(c4[2]-c4[1])
        if e1<e2: c4=np.roll(c4,-1,0); e1,e2=e2,e1
        zt=z0+6+(z1-z0-6)*.72; rise=min(e2*.5,7)*1.45; m1=(c4[1]+c4[2])/2; m0=(c4[3]+c4[0])/2
        wand.append((Polygon(c4),z0,zt)); k=int(rng.integers(0,20)); k=0 if k<9 else 1 if k<15 else 2 if k<18 else 3
        cc=c4.mean(0); o4=cc+(c4-cc)*1.07; m0,m1=cc+(m0-cc)*1.05,cc+(m1-cc)*1.05
        V6=np.array([*[(x,y,zt) for x,y in o4],(*m0,zt+rise),(*m1,zt+rise)]); F6=np.array([[0,1,5],[0,5,4],[2,3,4],[2,4,5],[3,0,4],[1,2,5]])+ro[k]
        RV[k].append(V6); RF[k].append(F6); ro[k]+=6
    else: flach.append((p,z0,z1))
solids(wand,mat([.86,.87,.87],.7)); solids(flach,mat([.80,.78,.74],.7))
for k in range(4):
    if RV[k]: add(np.concatenate(RV[k]),np.concatenate(RF[k]),mat(dach[k],.6),False)
# Strassen folgen dem Gelaende
Vs=[];Fs=[];o=0
def ribbon(L,w,lift,acc):
    L=LineString([L.interpolate(i).coords[0] for i in np.arange(0,L.length,8)]+[L.coords[-1]]) if L.length>8 else L
    q=np.array(L.coords)[:,:2]; 
    if len(q)<2: return
    t=np.gradient(q,axis=0); t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-9; m=np.stack([-t[:,1],t[:,0]],1)*w/2
    l,r=q+m,q-m; z=np.maximum(np.maximum(hz(l[:,0],l[:,1]),hz(r[:,0],r[:,1])),1.2)+lift
    k=len(q);i=np.arange(k-1); acc[0].append(np.concatenate([np.c_[l,z],np.c_[r,z]])); acc[1].append(np.concatenate([np.c_[i,i+k,i+1],np.c_[i+1,i+k,i+k+1]])+acc[2][0]); acc[2][0]+=2*k
acc=([],[],[0])
for q in C:
    if q['s']=='road' and q['c'] in wid: 
        g=P(shape(q['g'])); 
        if g.length>3: ribbon(g,wid[q['c']]*1.1,.9,acc)
add(np.concatenate(acc[0]),np.concatenate(acc[1]),mat([.74,.76,.77],.8),False)
az=math.radians(float(os.environ.get('AZ',0))); el=math.radians(float(os.environ.get('EL',48))); dist=float(os.environ.get('DIST',9000)); fov=float(os.environ.get('FOV',24))
ox,oy=[float(v) for v in os.environ.get('OFF','0,0').split(',')]; tx=ox*math.cos(az)+oy*math.sin(az)+30; ty=-ox*math.sin(az)+oy*math.cos(az)+20; tgt=np.array([tx,ty,0.])
org=tgt+dist*np.array([-math.sin(az)*math.cos(el),-math.cos(az)*math.cos(el),math.sin(el)])
RW,RH=[int(v) for v in os.environ.get('RES','1200x700').split('x')]
def project(Q):
    p=np.asarray(Q,float)-org; fw=(tgt-org)/np.linalg.norm(tgt-org); r=np.cross(fw,[0,0,1]); r/=np.linalg.norm(r); u=np.cross(r,fw); s=1/math.tan(math.radians(fov/2)); dd=p@fw
    return np.stack([.5+.5*(p@r)/dd*s*RH/RW,.5-.5*(p@u)/dd*s],-1)
if __name__=='__main__':
    T=mi.ScalarTransform4f; K=float(os.environ.get('K',1))
    # Licht relativ zur Kamera: flach von rechts hinten
    def rel(rx,ry,z): return [float(tgt[0]+rx*math.cos(az)+ry*math.sin(az)),float(tgt[1]-rx*math.sin(az)+ry*math.cos(az)),z]
    def rel2(rx,ry,z): return [30+rx*math.cos(az)+ry*math.sin(az),20-rx*math.sin(az)+ry*math.cos(az),z]
    def light(pos,size,rad,to): return {'type':'rectangle','to_world':T().look_at(origin=pos,target=to,up=[0,0,1])@T().scale([size[0],size[1],1]),'emitter':{'type':'area','radiance':{'type':'rgb','value':[v*K for v in rad]}}}
    a_=math.radians(float(os.environ.get('SAZ',-60)))+az; h_=math.radians(float(os.environ.get('SEL',32)))
    sun=[-math.sin(a_)*math.cos(h_),-math.cos(a_)*math.cos(h_),-math.sin(h_)]
    sc={'type':'scene','integrator':{'type':'path','max_depth':5,'hide_emitters':True},'sensor':{'type':'perspective','fov':fov,'fov_axis':'y','to_world':T().look_at(origin=org.tolist(),target=tgt.tolist(),up=[0,0,1]),'film':{'type':'hdrfilm','width':RW,'height':RH,'pixel_format':'rgb','rfilter':{'type':'gaussian'}},'sampler':{'type':'independent','sample_count':int(os.environ.get('SPP',48))}},
    'sonne':{'type':'directional','direction':sun,'irradiance':{'type':'rgb','value':[v*K for v in (3.4,3.2,2.9)]}},'himmel':{'type':'constant','radiance':{'type':'rgb','value':[.46*K,.50*K,.55*K]}},**objs}
    t=time.time(); im=np.maximum(np.array(mi.render(mi.load_dict(sc)))[...,:3],0); im=np.where(im>.7,.7+.3*(1-np.exp(-(im-.7)/.3)),im)
    im=np.where(im<.0031308,12.92*im,1.055*np.clip(im,1e-9,None)**(1/2.4)-.055)
    Image.fromarray((np.clip(im,0,1)*255).astype('uint8')).save(sys.argv[1]); print(round(time.time()-t))
