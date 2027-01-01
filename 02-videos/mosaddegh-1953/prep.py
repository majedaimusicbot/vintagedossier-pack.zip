#!/usr/bin/env python3
"""Prepare stills -> engine/public/mosaddegh1953 + aspects.json. A missing photo gets aspect 0 and its scene uses a drawing."""
import os, json, subprocess, re, tempfile
from PIL import Image
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..')); I=R+'/02-videos/mosaddegh-1953/in/img/'; P=R+'/00-setup/engine/public/mosaddegh1953/'
N={'mos51':(0,0,434,520),'tanks':None,'nas':None,'trial':(6,6,494,549),'mos67':None,'coupmen':None,'shah58':(20,20,682,1000)}; A={}
for n,c in N.items():
    if not os.path.exists(I+n+'.jpg'): A[n]=0; print('MISSING',n); continue
    im=Image.open(I+n+'.jpg').convert('RGB'); im=im.crop(c) if c else im; t=tempfile.gettempdir()+'/_p.png'; im.save(t)
    o=subprocess.run(['python3',R+'/00-setup/tools/prep_prints.py',t,P+n+'.jpg'],capture_output=True,text=True).stdout
    A[n]=float(re.search(r'aspect=([\d.]+)',o)[1]); print(n,im.size,A[n])
json.dump(A,open(R+'/00-setup/engine/src/videos/mosaddegh1953/aspects.json','w'),indent=1)
