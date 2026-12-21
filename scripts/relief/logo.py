from PIL import Image; import numpy as np
im=np.asarray(Image.open('public/logo-original.png').convert('RGB')).astype(float)
b=im[...,2]; a=np.clip((250-b)/(250-15),0,1)
dark=im[...,0]<140
rgb=np.zeros_like(im); rgb[:]=[253,191,5]
t=np.clip((im[...,0]-30)/(250-30),0,1)[...,None]
inner=(a>.98)[...,None]
rgb=np.where(inner, np.array([21,19,14])*(1-t)+np.array([253,191,5])*t, rgb)
out=np.dstack([rgb,a*255]).astype('uint8')
o=Image.fromarray(out); bb=Image.fromarray(((a>.2)*255).astype('uint8')).getbbox(); print(bb)
o=o.crop(bb); h=480; o=o.resize((round(o.width*h/o.height),h),Image.LANCZOS); o.save('public/logo-zeichen.png',optimize=True); print(o.size)
