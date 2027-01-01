#!/usr/bin/env python3
"""Prepare stills -> engine/public/tobacco-harem + aspects.json. Missing photos fall back so layout can be tested."""
import os, json, subprocess, re, tempfile
from PIL import Image
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..')); I=R+'/02-videos/tobacco-harem/in/img/'; P=R+'/00-setup/engine/public/tobacco-harem/'
CROP={'shah':(105,15,1485,2180),'shah_hall':(10,10,1405,1032),'shams':(195,15,1560,1365),'andarun':(10,10,1392,1080),'meidan':(130,15,1495,925),'peasants':(70,20,1430,940),'shiraz':(12,12,1158,740),'family':(20,10,1010,745),'anis':(60,330,2640,3180)}
need={'shah_qalyan':'woman_qalyan','anis':None,'anis_andarun':'anis','shah':None,'shah_hall':None,'shams':None,'andarun':None,'meidan':None,'peasants':None,'shiraz':None,'fatwa':None,'woman_qalyan':None,'family':None,'shirazi':'shirazi_pray'}
A={}
for n,fb in need.items():
    src=n if os.path.exists(I+n+'.jpg') else fb
    if src!=n: print('FALLBACK',n,'<-',src)
    im=Image.open(I+src+'.jpg').convert('RGB')
    if src in CROP: im=im.crop(CROP[src])
    t=tempfile.gettempdir()+'/_p.png'; im.save(t)
    o=subprocess.run(['python3',R+'/00-setup/tools/prep_prints.py',t,P+n+'.jpg']+(['--color'] if n in('anis','family','fatwa') else []),capture_output=True,text=True).stdout
    A[n]=float(re.search(r'aspect=([\d.]+)',o)[1]); print(n,im.size,A[n])
A['shirazi_file']='shirazi.jpg'; h=820/A['shah_qalyan']; A['x1']=f"M90,{h*.12:.0f} C300,{h*.35:.0f} 560,{h*.6:.0f} 800,{h*.9:.0f}"; A['x2']=f"M800,{h*.1:.0f} C600,{h*.35:.0f} 320,{h*.65:.0f} 80,{h*.9:.0f}"
json.dump(A,open(R+'/00-setup/engine/src/videos/tobacco-harem/aspects.json','w'),indent=1)
