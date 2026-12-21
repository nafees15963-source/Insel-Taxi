import numpy as np, mitsuba as mi, sys, os, math
mi.set_variant('llvm_ad_rgb')
from PIL import Image
from shapely.geometry import box, Polygon, Point
from shapely import affinity
import mapbox_earcut as ec
Y=[.82,.42,.004]; B=[.05,.046,.038]; D=[.018,.017,.015]
def mat(c,r=.45,m=0.): return {'type':'principled','base_color':{'type':'rgb','value':c},'roughness':r,'specular':.5,'metallic':m}
objs={}
def add(V,F,b,smooth):
    V=np.asarray(V,float);F=np.asarray(F)
    p=mi.Properties(); p['bsdf']=mi.load_dict(b); m=mi.Mesh('m',len(V),len(F),has_vertex_normals=smooth,props=p); t=mi.traverse(m)
    t['vertex_positions']=V.astype('f').ravel(); t['faces']=F.astype('u4').ravel()
    if smooth:
        fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); vn=np.zeros_like(V)
        for k in range(3): np.add.at(vn,F[:,k],fn)
        vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-12; t['vertex_normals']=vn.astype('f').ravel()
    t.update(); objs[f'o{len(objs)}']=m
def rbox(c,s,rad,b,rot=0):
    """Quader mit runden Kanten: Kugelpunkte nach aussen versetzt."""
    n=40; u=np.linspace(-math.pi/2,math.pi/2,n); v=np.linspace(0,2*math.pi,2*n,endpoint=False)
    def snap(a): return a
    U,W=np.meshgrid(u,v,indexing='ij'); P=np.stack([np.cos(U)*np.cos(W),np.cos(U)*np.sin(W),np.sin(U)],-1)
    core=np.array(s)/2-rad; sg=np.sign(np.round(P,6)); sg[sg==0]=1
    Q=P*rad+sg*core; Q=Q.reshape(-1,3)
    F=[]
    m=2*n
    for i in range(n-1):
        for j in range(m):
            a=i*m+j;b2=i*m+(j+1)%m;c2=a+m;d=b2+m; F+=[(a,b2,d),(a,d,c2)]
    ca,sa=math.cos(rot),math.sin(rot); R=np.array([[ca,0,sa],[0,1,0],[-sa,0,ca]])
    N=P.reshape(-1,3)@R.T; V=Q@R.T+np.array(c)
    p=mi.Properties(); p['bsdf']=mi.load_dict(b); me=mi.Mesh('m',len(V),len(F),has_vertex_normals=True,props=p); t=mi.traverse(me)
    t['vertex_positions']=V.astype('f').ravel(); t['faces']=np.array(F).astype('u4').ravel(); t['vertex_normals']=N.astype('f').ravel(); t.update(); objs[f'o{len(objs)}']=me
def extrude(poly,z0,z1,b):
    rings=[np.array(poly.exterior.coords)[:-1]]+[np.array(i.coords)[:-1] for i in poly.interiors]
    A=np.concatenate(rings); ends=np.cumsum([len(r) for r in rings]).astype(np.uint32)
    T=ec.triangulate_float64(A,ends).reshape(-1,3); n=len(A)
    V=np.concatenate([np.c_[A,np.full(n,z1)],np.c_[A,np.full(n,z0)]]); F=[*T,*(T[:,::-1]+n)]
    add(V,F,b,False)
    for r in rings:
        k=len(r); V=np.concatenate([np.c_[r,np.full(k,z0)],np.c_[r,np.full(k,z1)]]); i=np.arange(k); j=(i+1)%k
        add(V,np.concatenate([np.c_[i,j,j+k],np.c_[i,j+k,i+k]]),b,False)
def seat(x,y,w,b):   # Blick nach -x
    rbox((x,y,.42),(.52,w,.2),.085,b)
    rbox((x+.27,y,.78),(.17,w*.96,.66),.08,b,rot=.2)
    rbox((x+.37,y,1.2),(.12,w*.55,.2),.055,b,rot=.2)
def car(L,Wd,rows,hood,nose):
    # Grundriss: abgerundetes Rechteck, Bug schmaler
    pts=[]; 
    for t in np.linspace(0,2*math.pi,240,endpoint=False):
        c,s=math.cos(t),math.sin(t); e=.32
        x=abs(c)**e*np.sign(c)*L/2; y=abs(s)**e*np.sign(s)*Wd/2
        if x<0: y*=1-nose*(-x/(L/2))**3
        pts.append((x,y))
    P=Polygon(pts); inner=P.buffer(-.1); cab=inner.intersection(box(-L/2+hood,-5,L/2-.12,5)).buffer(-.12).buffer(.12)
    body=mat(B,.3); 
    extrude(P,.22,.34,mat(D,.6)); extrude(P.difference(cab),.3,.98,body)
    extrude(P.buffer(-.05).intersection(box(-L/2,-5,-L/2+hood-.28,5)).buffer(-.08).buffer(.08),.98,1.03,body)
    for sx in(-L/2+.88,L/2-.92):
        for sy in(-1,1):
            c=affinity.translate(box(-.36,-.12,.36,.12).buffer(.02),sx,sy*(Wd/2-.1)); 
            disc=Point(0,0).buffer(.36,24); r=np.array(disc.exterior.coords)[:-1]; k=len(r); y0=sy*(Wd/2-.22); y1=sy*(Wd/2+.035)
            V=np.concatenate([np.c_[r[:,0]+sx,np.full(k,y0),r[:,1]+.36],np.c_[r[:,0]+sx,np.full(k,y1),r[:,1]+.36],[[sx,y1,.36]]]); i=np.arange(k); j=(i+1)%k
            add(V,np.concatenate([np.c_[i,j,j+k],np.c_[i,j+k,i+k],np.c_[i+k,j+k,np.full(k,2*k)]]),mat(D,.7),False)
    # Lampen vorn, Taxischild nicht gezeigt, Lenkrad beim Fahrer
    for x,ys,w in rows:
        for y,f in ys: seat(x,y,w,mat(Y if f else [.09,.084,.07],.5))
    fx,fy=rows[0][0],rows[0][1][0][0]
    a=np.linspace(0,2*math.pi,48,endpoint=False); bq=np.linspace(0,2*math.pi,12,endpoint=False)
    A,Bq=np.meshgrid(a,bq,indexing='ij'); R=.19;r=.018
    X=np.stack([r*np.sin(Bq),(R+r*np.cos(Bq))*np.cos(A),(R+r*np.cos(Bq))*np.sin(A)],-1).reshape(-1,3); th=-.45
    M=np.array([[math.cos(th),0,math.sin(th)],[0,1,0],[-math.sin(th),0,math.cos(th)]]); X=X@M.T+[fx-.5,fy,.95]
    F=[]; 
    for i in range(48):
        for j in range(12): p=i*12+j;q=i*12+(j+1)%12;s=((i+1)%48)*12+j;t=((i+1)%48)*12+(j+1)%12;F+=[(p,s,t),(p,t,q)]
    add(X,F,mat([.09,.084,.07],.4),True)

SH={}
def shell(prof,Wd,rad,b,belt,tumble,cut=None):
    G=Polygon(prof).buffer(-.16).buffer(.16,24)
    if cut is not None: G=G.difference(cut).buffer(-.03).buffer(.03)
    e=G.exterior; n=420; P=np.array([e.interpolate(i/n,normalized=True).coords[0] for i in range(n)])
    d=np.roll(P,-1,0)-np.roll(P,1,0); N=np.stack([-d[:,1],d[:,0]],1); N/=np.linalg.norm(N,axis=1,keepdims=True)
    if Polygon(P+N*.01).area>G.area: N=-N
    ys=[];off=[]
    for t in np.linspace(0,1,14): ys.append(-Wd/2+rad*(1-math.sin(t*math.pi/2))); off.append(rad*(1-math.cos((1-t)*0+ (math.pi/2)*(1-0)*0)) )
    ys=[-Wd/2+rad*(1-math.cos(t)) for t in np.linspace(0,math.pi/2,12)]; off=[rad*(1-math.sin(t)) for t in np.linspace(0,math.pi/2,12)]
    ys=ys+[-y for y in ys[::-1]]; off=off+off[::-1]
    V=[]
    for y,o in zip(ys,off):
        Q=P+N*o; k=1-tumble*np.clip(Q[:,1]-belt,0,None); V.append(np.c_[Q[:,0],y*k,Q[:,1]])
    V=np.concatenate(V); F=[]; i=np.arange(n); j=(i+1)%n
    for r in range(len(ys)-1): F+=[np.c_[r*n+i,r*n+j,(r+1)*n+j],np.c_[r*n+i,(r+1)*n+j,(r+1)*n+i]]
    add(V,np.concatenate(F),b,True)
    for r in (0,len(ys)-1):
        # Seitenwand am Fensterrand teilen: unten senkrecht, oben geneigt
        G2=Polygon(V[r*n:(r+1)*n][:,[0,2]]).buffer(0); sg=-1 if r==0 else 1; y0=abs(ys[r])
        for teil,up in((box(-9,-9,9,belt),0),(box(-9,belt,9,9),1)):
            g=G2.intersection(teil)
            for q in (g.geoms if hasattr(g,'geoms') else [g]):
                if q.geom_type!='Polygon' or q.area<1e-4: continue
                A=np.array(q.exterior.coords)[:-1]; T0=ec.triangulate_float64(A.copy(),np.array([len(A)],np.uint32)).reshape(-1,3)
                y=sg*y0*(1-tumble*np.clip(A[:,1]-belt,0,None)); add(np.c_[A[:,0],y,A[:,1]],T0,b,True)
                nn=np.array([0,sg,up*tumble*y0]); nn=nn/np.linalg.norm(nn); m=objs[f'o{len(objs)-1}']; t=mi.traverse(m); t['vertex_normals']=np.tile(nn,(len(A),1)).astype('f').ravel(); t.update()
def glas(o,c=[.75,.7,.6],r=.18): return {'type':'mask','opacity':o,'bsdf':{'type':'twosided','bsdf':{'type':'principled','base_color':{'type':'rgb','value':c},'roughness':r,'specular':.9,'metallic':.35}}}
def wheel(x,y0,y1):
    r=np.array(Point(0,0).buffer(.36,24).exterior.coords)[:-1]
    for R0,c,g in((1,D,0),(.6,[.62,.63,.65],.012)):
        q=r*R0;k=len(q);s=np.sign(y1-y0);V=np.concatenate([np.c_[q[:,0]+x,np.full(k,y0),q[:,1]+.36],np.c_[q[:,0]+x,np.full(k,y1+s*g),q[:,1]+.36],[[x,y1+s*g,.36]]]);i=np.arange(k);j=(i+1)%k
        add(V,np.concatenate([np.c_[i,j,j+k],np.c_[i,j+k,i+k],np.c_[i+k,j+k,np.full(k,2*k)]]),{'type':'twosided','bsdf':mat(c,.5)},False)
def auto(prof,L,Wd,rows,wx):
    global objs
    prof=[(x-L/2,z) for x,z in prof]; wx=[x-L/2 for x in wx]
    arch=Point(wx[0],.36).buffer(.44,24).union(Point(wx[1],.36).buffer(.44,24))
    from shapely.ops import unary_union
    g=Polygon(prof); lo=g.intersection(box(-9,0,9,.98)); 
    shell(prof,Wd,.2,mat([.5,.46,.38],.16),1.0,.17,arch)
    SH.update(objs); objs.clear()
    extrude(box(-L/2+.7,-Wd/2+.2,L/2-.45,Wd/2-.2).difference(unary_union([box(x-.46,-2,x+.46,2) for x in wx])).union(box(-L/2+.5,-Wd/2+.42,L/2-.35,Wd/2-.42)),.26,.32,mat(B,.5))
    for x in wx:
        for s in(-1,1): wheel(x,s*(Wd/2-.24),s*(Wd/2-.01))
    for x,ys,w in rows:
        for y,f in ys: seat(x-L/2,y,w,mat(Y if f else [.2,.19,.18],.5))
OP=[float(v) for v in os.environ.get('OP','.13,.5').split(',')]
which=sys.argv[1]
if which=='bus': auto([(0,.45),(.05,.85),(.25,1.02),(1.0,1.18),(1.8,1.88),(2.3,1.98),(5.0,1.94),(5.25,1.7),(5.3,.9),(5.28,.36),(.1,.34)],5.3,2.0,[(2.1,[(-.56,0),(0,1),(.52,1)],.5),(3.2,[(.56,1),(0,1),(-.56,1)],.52),(4.35,[(.56,1),(0,1),(-.56,1)],.52)],(.98,4.3))
else: auto([(0,.5),(.05,.92),(.3,1.06),(1.4,1.15),(2.15,1.68),(2.7,1.76),(4.05,1.68),(4.62,1.15),(4.75,1.0),(4.73,.42),(.1,.38)],4.75,1.92,[(2.15,[(-.42,0),(.42,1)],.56),(3.05,[(.54,1),(0,1),(-.54,1)],.5),(3.95,[(.38,1),(-.38,1)],.54)],(.95,3.8))
T=mi.ScalarTransform4f; RW,RH,SPP=[int(v) for v in sys.argv[3:6]]
def light(pos,size,rad): return {'type':'rectangle','to_world':T().look_at(origin=pos,target=[0,0,.4],up=[0,0,1])@T().scale([size[0],size[1],1]),'emitter':{'type':'area','radiance':{'type':'rgb','value':rad}}}

def sens(): return {'type':'perspective','fov':23.5,'fov_axis':'x','to_world':T().look_at(origin=[-7.2,-12.4,6.2],target=[0,.0,.86],up=[0,0,1]),'film':{'type':'hdrfilm','width':RW,'height':RH,'pixel_format':'rgba','rfilter':{'type':'box'}},'sampler':{'type':'independent','sample_count':SPP}}
L={'k':light([-7,5,9],(2.4,1.6),[24,23,22]),'k2':light([-6,-9,7],(2.2,1.2),[14,13.5,13]),'r':light([9,3,5],(2,1),[15,14.5,14]),'f':{'type':'constant','radiance':{'type':'rgb','value':[.5,.5,.5]}}}
def rend(o,lights):
    s=mi.load_dict({'type':'scene','integrator':{'type':'aov','aovs':'d:depth,n:sh_normal,p:position','img':{'type':'path','max_depth':6,'hide_emitters':True}},'sensor':sens(),**lights,**o}); return np.array(mi.render(s))
A=rend(objs,L); S=rend(SH,L)
org=np.array([-7.2,-12.4,6.2])
aA=np.clip(A[...,3:4],0,1); cA=np.maximum(A[...,:3],0); aS=np.clip(S[...,3:4],0,1); cS=np.maximum(S[...,:3],0)
N=S[...,5:8]; p=S[...,8:11]; v=org-p; v/=np.linalg.norm(v,axis=-1,keepdims=True); N=N/(np.linalg.norm(N,axis=-1,keepdims=True)+1e-9)
f=1-np.abs((N*v).sum(-1,keepdims=True)); op=(.18+.8*f**1.6)*aS
dA=np.where(aA[...,0]>.5,A[...,4],1e9)[...,None]; dS=np.where(aS[...,0]>.5,S[...,4],1e9)[...,None]; op=np.where(dA<dS-.03,0,op)
spec=np.clip(cS-.55,0,None)*.35*(op>0)
g=lambda c:np.where(c<.0031308,12.92*c,1.055*np.clip(c,1e-9,None)**(1/2.4)-.055)
tm=lambda c:c/(1+c*.25)
# vormultipliziert mischen
c=tm(cA)*(1-op)+tm(cS/np.maximum(aS,.02)*np.array([.24,.34,.46]))*op+spec; a=np.clip(aA*(1-op)+op+spec.max(-1,keepdims=True),0,1)
c=g(c/np.maximum(a,.02))
im=Image.fromarray((np.clip(np.dstack([c,a]),0,1)*255).astype('uint8')); im.save(sys.argv[2]+'.png'); print(im.getbbox())
bg=Image.new('RGBA',im.size,(251,250,247,255)); bg.alpha_composite(im); bg.convert('RGB').save(sys.argv[2]+'_v.png')
