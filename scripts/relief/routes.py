exec(open('szene.py').read())
from shapely.geometry import LineString
R=json.load(open('routes.json')); VW=870;VH=1000
out={}
def pr(ll):
    X=np.array([px(*p)[0] for p in ll]);Y=np.array([px(*p)[1] for p in ll]); a,b=project(X,Y,height(X,Y)+1); return np.stack([a*VW,b*VH],1)
for k,r in R.items():
    L=LineString(pr(r['g'])); n=max(8,int(L.length/2)); q=np.array([L.interpolate(i/n,normalized=True).coords[0] for i in range(n+1)]); q2=np.stack([nd.gaussian_filter1d(q[:,j],1.8,mode='nearest') for j in (0,1)],1); q2[0]=q[0];q2[-1]=q[-1]; g=np.array(LineString(q2).simplify(.35).coords).round(1)
    d='M'+'L'.join(f'{x:g} {y:g}' for x,y in g)
    out[k]=dict(name=r['name'],km=round(r['km']),minuten=round(r['min']),d=d,ziel=[float(v) for v in g[-1]])
print({k:(v['km'],len(v['d']),v['ziel']) for k,v in out.items()}); start=pr([(10.7751,53.6999)])[0]; print(start)
json.dump(dict(start=[round(float(v),1) for v in start],r=out),open('proj.json','w'),ensure_ascii=False)
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 870 1000" fill="none" stroke="#fdbf05" stroke-width="4">'+''.join(f'<path d="{v["d"]}"/>' for v in out.values())+'</svg>'
open('o.svg','w').write(svg)
