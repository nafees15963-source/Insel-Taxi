import requests,io,math,numpy as np,concurrent.futures as cf
from PIL import Image
z=8
def t(lon,lat):
    n=2**z; return (lon+180)/360*n,(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n
x0,y0=map(int,t(5.2,55.6)); x1,y1=map(int,t(15.6,46.8))
def g(a):
    x,y=a; r=requests.get(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',timeout=30); r.raise_for_status()
    p=np.asarray(Image.open(io.BytesIO(r.content)).convert('RGB')).astype(float); return x,y,p[...,0]*256+p[...,1]+p[...,2]/256-32768
A=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256))
with cf.ThreadPoolExecutor(12) as e:
    for x,y,p in e.map(g,[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]): A[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=p
np.savez('dem.npz',A=A,x0=x0,y0=y0,z=z); print(A.shape,A.min(),A.max())
