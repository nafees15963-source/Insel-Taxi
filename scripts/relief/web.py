import sys,os
from PIL import Image, ImageFilter
P=sys.argv[1].rstrip('/')+'/' # Pfad zu public/
def s(a,b,w,q=80):
    if not os.path.exists(a): return
    i=Image.open(a); h=round(i.height*w/i.width); i=i.resize((w,h),Image.LANCZOS)
    i.save(P+b,quality=q,method=6); print(b,os.path.getsize(P+b)//1024,'KB',i.getpixel((60,h//2)))
s('hell-breit.png','ratzeburg/breit-1600.webp',1600,74); s('hell-breit.png','ratzeburg/breit-2400.webp',2400,66); s('hell-hoch.png','ratzeburg/hoch-1032.webp',1032,72)
s('hell-de.png','relief/deutschland-1740.webp',1740,72); s('hell-de.png','relief/deutschland-1000.webp',1000,76)
s('hell-bus.png','fahrzeuge/grossraumtaxi.webp',1500,84); s('hell-suv.png','fahrzeuge/suv.webp',1500,84)
