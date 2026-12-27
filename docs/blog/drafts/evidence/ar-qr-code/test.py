# usage: python3 test.py OUT  (codes.json from gen.cjs next to it). Draws each case, reads it with OpenCV;
# vision.swift reads the same files with Apple's Vision.
import json,os,sys,subprocess,glob
import numpy as np, cv2
from PIL import Image,ImageDraw,ImageFilter
here=os.path.dirname(os.path.abspath(__file__)); out=sys.argv[1]; os.makedirs(out,exist_ok=True)
codes=json.load(open(here+'/codes.json')); PX=8; CANVAS=900
def symbol(c,fg=(0,0,0),bg=(255,255,255),margin=0):
    n=c['n']; m=margin; im=Image.new('RGB',((n+2*m)*PX,)*2,bg); d=ImageDraw.Draw(im)
    for i,b in enumerate(c['bits']):
        if b: x,y=(i%n+m)*PX,(i//n+m)*PX; d.rectangle([x,y,x+PX-1,y+PX-1],fill=fg)
    return im
def back(kind):
    im=Image.new('RGB',(CANVAS,)*2,{'white':(255,)*3,'black':(0,)*3,'check':(255,)*3,'kraft':(176,134,88)}[kind]); d=ImageDraw.Draw(im)
    if kind=='check':
        for y in range(0,CANVAS,20):
            for x in range(0,CANVAS,20):
                if (x//20+y//20)%2: d.rectangle([x,y,x+19,y+19],fill=(0,0,0))
    return im
def place(s,kind='white'):
    b=back(kind); b.paste(s,((CANVAS-s.width)//2,(CANVAS-s.height)//2)); return b
def curve(im,deg):
    """The code wrapped round an upright cylinder and seen straight from the front, far away. deg is the arc
    the whole label covers. A point at angle t shows at sin(t), so the label gets narrower and its sides squeeze."""
    a=np.array(im); h,w=a.shape[:2]; half=np.radians(deg/2); W=int(round(w*np.sin(half)/half)); xs=np.linspace(-1,1,W)
    src=(np.arcsin(xs*np.sin(half))/half+1)/2*(w-1)
    mx=np.tile(src.astype('float32'),(h,1)); my=np.tile(np.arange(h,dtype='float32')[:,None],(1,W))
    return Image.fromarray(cv2.remap(a,mx,my,cv2.INTER_LINEAR))
def side(im,deg,off=20):
    a=np.array(im); h,w=a.shape[:2]; half=np.radians(deg/2); o=np.radians(off); lo,hi=np.sin(max(-np.pi/2,-half+o)),np.sin(min(np.pi/2,half+o))
    R=w/(2*half); W=int(R*(hi-lo)); t=np.arcsin(np.linspace(lo,hi,W))-o; src=(t/half+1)/2*(w-1)
    mx=np.tile(src.astype('float32'),(h,1)); my=np.tile(np.arange(h,dtype='float32')[:,None],(1,W))
    return Image.fromarray(cv2.remap(a,mx,my,cv2.INTER_LINEAR))
cases={}
for k in codes:
    c=codes[k]
    for bg in ['white','black','check','kraft']:
        for m in range(0,5): cases[f'margin{m}__{bg}__{k}']=place(symbol(c,margin=m),bg)
for k in codes:
    c=codes[k]
    cases[f'inverted__4__{k}']=place(symbol(c,(255,)*3,(0,)*3,4),'black')
    for name,fg,bg in [('yellow',(245,200,60),(255,)*3),('pastel',(190,205,225),(255,)*3),('grey',(120,)*3,(255,)*3),('kraftbg',(0,)*3,(176,134,88))]:
        cases[f'colour-{name}__4__{k}']=place(symbol(c,fg,bg,4),'white' if name!='kraftbg' else 'kraft')
    for pc in [15,25,35]:
        s=symbol(c,margin=4); w=int(c['n']*PX*pc/100); d=ImageDraw.Draw(s); o=(s.width-w)//2; d.rectangle([o,o,o+w,o+w],fill=(255,)*3); d.ellipse([o+w*.1,o+w*.1,o+w*.9,o+w*.9],fill=(60,60,60))
        cases[f'logo{pc}__4__{k}']=place(s)
    for deg in [15,30,45,60,75,90,120]: cases[f'curve{deg:03d}__4__{k}']=place(curve(symbol(c,margin=4),deg)); cases[f'side{deg:03d}__4__{k}']=place(side(symbol(c,margin=4),deg))
for n,im in cases.items(): im.filter(ImageFilter.GaussianBlur(1.2)).save(f'{out}/{n}.png')
det=cv2.QRCodeDetector(); files=sorted(glob.glob(out+'/*.png'))
ocv={os.path.basename(f):det.detectAndDecode(cv2.imread(f))[0] for f in files}
vis={}
for i in range(0,len(files),60):
    for l in subprocess.run([here+'/vision']+files[i:i+60],capture_output=True,text=True).stdout.splitlines(): a,b=l.split('\t'); vis[a]=b
control=[k for k in codes if ocv[f'margin4__white__{k}.png']==codes[k]['url'] and vis[f'margin4__white__{k}.png']==codes[k]['url']]
print('codes both readers read in the plain case:',len(control),'of',len(codes),'missing',[k for k in codes if k not in control])
from collections import defaultdict
agg=defaultdict(lambda:[0,0,0,[]])
for f in ocv:
    t,a,k=f[:-4].split('__')
    if k not in control: continue
    u=codes[k]['url']; g=agg[(t,a if 'margin' in t else '')]; g[0]+=1; g[1]+=vis.get(f)==u; g[2]+=ocv[f]==u
    if vis.get(f)!=u or ocv[f]!=u: g[3].append(k+('' if vis.get(f)==u else ':V')+('' if ocv[f]==u else ':O'))
print('case | total | Vision | OpenCV | misses')
for k,g in sorted(agg.items()): print(*k,'|',g[0],'|',g[1],'|',g[2],'|',len(g[3]))
