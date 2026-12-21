exec(open('szene.py').read())
import time; t0=time.time()
col=[float(v) for v in os.environ.get('COL','.05,.047,.04').split(',')]
mat={'type':'principled','base_color':{'type':'mesh_attribute','name':'vertex_color'},'roughness':float(os.environ.get('RO',.42)),'specular':.5}
side={'type':'principled','base_color':{'type':'rgb','value':[c*.6 for c in col]},'roughness':.5}
T=mi.ScalarTransform4f
def area(pos,size,rad,to=(0,0,0)):
    return {'type':'rectangle','to_world':T().look_at(origin=pos,target=to,up=[0,0,1])@T().scale([size[0],size[1],1]),'emitter':{'type':'area','radiance':{'type':'rgb','value':rad}}}
K=float(os.environ.get('K',1))
sc={'type':'scene','integrator':{'type':'path','max_depth':4,'hide_emitters':True},
'sensor':{'type':'perspective','fov':fov,'fov_axis':'y','to_world':T().look_at(origin=org.tolist(),target=tgt.tolist(),up=[0,1,0]),
 'film':{'type':'hdrfilm','width':RW,'height':RH,'pixel_format':'rgba','rfilter':{'type':'gaussian'}},'sampler':{'type':'independent','sample_count':int(os.environ.get('SPP',48))}},
'top':mesh('t',V,top,mat,True),'wall':mesh('w',WV,WF,side,False),
'key':area([float(v) for v in os.environ.get('KP','-2400,1300,620').split(',')],(420,260),[float(v)*K for v in os.environ.get('KC','70,50,20').split(',')]),
'rim':area([2600,2200,700],(500,250),[14*K,13*K,12*K]),
'fill':{'type':'constant','radiance':{'type':'rgb','value':[.12*K,.12*K,.13*K]}}}
s=mi.load_dict(sc); img=np.array(mi.render(s))
a=np.clip(img[...,3:4],0,1); rgb=img[...,:3]
rgb=np.maximum(rgb,0); rgb=rgb/(1+rgb*.35)
srgb=np.where(rgb<.0031308,12.92*rgb,1.055*np.clip(rgb,1e-9,None)**(1/2.4)-.055)
srgb=np.where(a>.01,srgb/np.maximum(a,.01)**.6,0)
out=np.dstack([np.clip(srgb,0,1),a]); im=Image.fromarray((out*255).astype('uint8')); im.save(sys.argv[1]+'.png')
bg=Image.new('RGBA',im.size,(23,52,70,255)); bg.alpha_composite(im); bg.convert('RGB').save(sys.argv[1]+'_v.png'); print(round(time.time()-t0),im.getbbox())
