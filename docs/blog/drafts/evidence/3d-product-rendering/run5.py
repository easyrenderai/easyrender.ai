sc.render.resolution_percentage=50
setup('soft'); go('warm5',16,True)
for vt in ('AgX','Khronos PBR Neutral','Standard'):
    sc.view_settings.view_transform=vt; go('vt-'+vt.split()[0].lower(),64,True)
sc.view_settings.view_transform='AgX'
sc.render.film_transparent=True; sw.hide_render=True
sc.render.image_settings.color_mode='RGBA'; go('cutout-agx',64,True)
import numpy as np
def L(n):
    i=bpy.data.images.load(OUT+n+'.png'); a=np.empty(len(i.pixels),dtype=np.float32); i.pixels.foreach_get(a); return a.reshape(i.size[1],i.size[0],4)[::-1]*255
m=L('cutout-agx')[:,:,3]>250
for n in('vt-agx','vt-khronos','vt-standard'):
    a=L(n); print('VT',n,'chair mean',a[m][:,:3].mean(0).round(1),'top-left',a[5:15,5:15,:3].mean((0,1)).round(1),'bottom-right',a[-15:-5,-15:-5,:3].mean((0,1)).round(1),'clipped% in chair',round(100*(a[m][:,:3].min(1)>=254.5).mean(),2))
c=L('cutout-agx'); print('CUT alpha corner',c[5,5,3],'px opaque share',round(100*m.mean(),1))
