# glow + dither. Reads the 16-bit render as floats, writes an 8-bit PNG.
import bpy,sys,numpy as np
a=sys.argv[sys.argv.index('--')+1:]
im=bpy.data.images.load(a[0]); w,h=im.size; im.colorspace_settings.name='Non-Color'
x=np.array(im.pixels[:],dtype=np.float32).reshape(h,w,4)[:,:,:3]
def blur(c,s):
    fy=np.fft.fftfreq(h)[:,None]; fx=np.fft.rfftfreq(w)[None]; g=np.exp(-2*(np.pi*s)**2*(fx**2+fy**2)); return np.fft.irfft2(np.fft.rfft2(c)*g,s=(h,w))
lum=x.mean(2); hi=np.clip(lum-.45,0,1); k=w/1280
glow=.55*blur(hi,7*k)+1.0*blur(hi,30*k)+.8*blur(hi,85*k)
y=1-(1-x)*(1-np.clip(glow*float(a[2]),0,1))[:,:,None]
rng=np.random.default_rng(1); y=y+(rng.random((h,w,1))-rng.random((h,w,1)))*1.1/255
o=bpy.data.images.new('o',w,h); o.colorspace_settings.name='Non-Color'
p=np.ones((h,w,4),np.float32); p[:,:,:3]=np.clip(y,0,1); o.pixels=p.ravel(); o.filepath_raw=a[1]; o.file_format='PNG'; o.save()
