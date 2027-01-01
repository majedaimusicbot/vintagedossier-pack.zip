#!/usr/bin/env python3
"""Prepare stills -> engine/public/khazal + aspects.json. Missing photos fall back so layout can be tested."""
import os, json, subprocess, re, tempfile
from PIL import Image
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..')); I=R+'/02-videos/khazal/in/img/'; P=R+'/00-setup/engine/public/khazal/'
CROP={}
if os.path.exists(R+'/02-videos/khazal/crop.json'): CROP=json.load(open(R+'/02-videos/khazal/crop.json'))
COLOR={'oiler'}; SRC={'khazal_full':'khazal_uniform'}
need='khazal_uniform khazal_full ahwaz_men palace_1909 khazal reza_pm zahedi coronation oiler drilling cox steamer mohammerah people'.split(); A={}
for n in need:
    src=SRC.get(n,n)
    if not os.path.exists(I+src+'.jpg'): src='ahwaz_men'
    if src!=SRC.get(n,n): print('FALLBACK',n)
    im=Image.open(I+src+'.jpg').convert('RGB')
    if n in CROP and src==SRC.get(n,n): im=im.crop(CROP[n])
    t=tempfile.gettempdir()+'/_p.png'; im.save(t)
    o=subprocess.run(['python3',R+'/00-setup/tools/prep_prints.py',t,P+n+'.jpg']+(['--color'] if n in COLOR else []),capture_output=True,text=True).stdout
    A[n]=float(re.search(r'aspect=([\d.]+)',o)[1]); print(n,im.size,A[n])
json.dump(A,open(R+'/00-setup/engine/src/videos/khazal/aspects.json','w'),indent=1)
