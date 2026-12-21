import requests,json
S={'muenchen':('München',11.5755,48.1374),'koeln':('Köln',6.9583,50.9413),'frankfurt':('Frankfurt',8.6821,50.1109),'stuttgart':('Stuttgart',9.1829,48.7758),'dresden':('Dresden',13.7373,51.0504),'berlin':('Berlin',13.3777,52.5163),'hamburg':('Hamburg',9.9937,53.5503),'freiburg':('Freiburg',7.8494,47.9960),'sylt':('Niebüll',8.8287,54.7877),'nuernberg':('Nürnberg',11.0767,49.4521),'hannover':('Hannover',9.7385,52.3745),'luebeck':('Lübeck',10.6866,53.8655)}
o={}
for k,(n,x,y) in S.items():
    r=requests.get(f'https://router.project-osrm.org/route/v1/driving/10.7751,53.6999;{x},{y}?overview=full&geometries=geojson',timeout=60).json()['routes'][0]
    o[k]=dict(name=n,km=r['distance']/1000,min=r['duration']/60,g=r['geometry']['coordinates']); print(n,round(o[k]['km']),round(o[k]['min']),len(o[k]['g']))
json.dump(o,open('routes.json','w'))
