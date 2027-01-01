#!/usr/bin/env python3
"""Prepare stills -> engine/public/shah1949 + aspects.json. An optional photo that is missing gets aspect 0 and its scene uses a drawing."""
import os, json, subprocess, re, tempfile
from PIL import Image
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..')); I=R+'/02-videos/shah-1949/in/img/'; P=R+'/00-setup/engine/public/shah1949/'
# name: (source, crop)
N={'shah58':('shah58',(20,20,682,1000)),'shah43':('fdr',(190,70,500,470)),'shah62':('shah62',(65,40,697,985)),'hospital':('hospital',None),'fakhr':('fakhr',None),'card':('card',None)}; A={}
for n,(src,c) in N.items():
    if not os.path.exists(I+src+'.jpg'): A[n]=0; print('MISSING',n); continue
    im=Image.open(I+src+'.jpg').convert('RGB'); im=im.crop(c) if c else im; t=tempfile.gettempdir()+'/_p.png'; im.save(t)
    o=subprocess.run(['python3',R+'/00-setup/tools/prep_prints.py',t,P+n+'.jpg'],capture_output=True,text=True).stdout
    A[n]=float(re.search(r'aspect=([\d.]+)',o)[1]); print(n,im.size,A[n])
json.dump(A,open(R+'/00-setup/engine/src/videos/shah1949/aspects.json','w'),indent=1)
