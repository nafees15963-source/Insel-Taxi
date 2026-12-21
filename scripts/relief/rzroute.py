exec(open('stadt.py').read().split("if __name__=='__main__':")[0])
R=json.load(open('routes.json')); out={}
A=RW/RH
for k in ('muenchen','koeln','berlin','hamburg'):
    L=P(LineString(R[k]['g'][:400])); L=LineString([L.interpolate(i).coords[0] for i in np.arange(0,min(L.length,9000),12)]); q=np.array(L.coords)
    q=q[(abs(q[:,0])<R0)&(abs(q[:,1])<R0)]; q[:,0]=nd.gaussian_filter1d(q[:,0],1.2,mode='nearest'); q[:,1]=nd.gaussian_filter1d(q[:,1],1.2,mode='nearest')
    p=project(np.c_[q,np.maximum(hz(q[:,0],q[:,1]),1)+3]); inn=(p[:,0]>-.03)&(p[:,0]<1.03)&(p[:,1]>-.03)&(p[:,1]<1.03); e=len(p) if inn.all() else int(np.argmin(inn))
    g=np.array(LineString(p[:e]*[RW,RH]).simplify(.6).coords).round(1); out[k]=dict(d='M'+'L'.join(f'{x:g} {y:g}' for x,y in g),ende=g[-1].tolist(),start=g[0].tolist(),n=len(g))
    print(k,out[k]['start'],out[k]['ende'],len(g))
json.dump(out,open(sys.argv[1]+'.json','w'))
im=Image.open(sys.argv[1]+'.png').resize((RW,RH)); d=ImageDraw.Draw(im)
for k,c in zip(out,('#fdbf05','#0af','#f55','#5f5')): d.line([tuple(map(float,t.split())) for t in out[k]['d'][1:].split('L')],fill=c,width=3)
im.save(sys.argv[1]+'_r.png')
