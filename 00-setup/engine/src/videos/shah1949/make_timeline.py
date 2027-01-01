#!/usr/bin/env python3
"""Single source of timing (seconds, from words.json). Writes timeline.json for both the video and mix.py."""
import json, os
ev={}; sfx=[]
def ty(i,t,text,cps=20): ev[i]=dict(kind='type',t=t,text=text,cps=cps)
def ro(i,t,t2,a,b): ev[i]=dict(kind='roll',t=t,t2=t2,**{'from':0,'to':12},a=a,b=b)
def x(t,n,g,**k): sfx.append(dict(t=round(t,2),name=n,gain=g,**k))
SHOTS=[22.75,25.7,28.45,28.95,30.65]; JAM=36.05; FIRE=[41.35,41.5,41.62,41.75,41.9]
ty('pho',0.15,'یک عکاس',14); ty('king',4.0,'شاه ایران',16); ty('five',6.6,'پنج گلوله',16); ty('near',7.9,'از چند قدمی',20); ty('how',9.3,'چطور زنده ماند؟',18)
ty('day',11.1,'۱۵ بهمن',14); ro('y',12.0,13.5,1310,1327); ty('greg',13.55,'۱۹۴۹ میلادی',30); ty('uni',15.2,'به‌سوی دانشگاه تهران',26)
ty('name',17.0,'ناصر فخرآرایی',16); ty('press',18.5,'کارت خبرنگاری',22); ty('wait',20.9,'منتظر شاه',16)
ty('cap',23.3,'کلاه',12); ty('face',25.05,'صورت',12); ty('sway',28.2,'چپ و راست',16); ty('sho',31.3,'شانه',12)
ty('six',33.3,'گلولهٔ ششم',16); ty('alive',38.8,'زنده بگیریدش!',18); ty('dead',41.0,'همان‌جا کشته شد',24)
ty('law',43.4,'حکومت نظامی',18); ty('tudeh',45.25,'حزب توده',16); ty('who',49.2,'چه کسی او را فرستاد؟',22); ty('unk',52.2,'هنوز روشن نیست',20)
x(0,'projector',-29,loop=True); x(0.02,'paper',-17); x(1.2,'flash',-16); x(3.6,'whip',-16); x(3.75,'paper',-14); x(4.8,'whip',-15); x(5.15,'boom',-6); x(5.15,'burst',-10); x(6.25,'whip',-16)
[x(6.55+i*.09,'pin',-14) for i in range(5)]; x(8.8,'whip',-16); x(9.0,'paper',-14); x(10.8,'whip',-16); x(13.5,'stamp',-13); x(13.75,'whip',-16); x(13.9,'paper',-14); x(14.5,'paper',-15)
x(16.6,'whip',-16); x(16.8,'paper',-14); x(18.3,'paper',-14); x(19.9,'whip',-16); x(20.4,'flash',-18); x(21.0,'boom',-15); x(22.1,'whip',-16)
for t in SHOTS: x(t,'boom',-8); x(t,'burst',-11)
x(23.05,'whip',-17); x(23.3,'pen',-14); x(25.1,'pen',-14); x(26.6,'whip',-16); x(31.0,'whip',-17); x(31.3,'pen',-14)
x(32.2,'whip',-16); x(32.45,'paper',-15); x(34.5,'pin',-9); x(JAM,'stamp',-7); x(JAM+.05,'pin',-9); x(36.8,'whip',-16)
for t in FIRE: x(t,'burst',-12)
x(41.35,'boom',-12); x(42.15,'whip',-16); x(42.35,'paper',-14); x(44.0,'stamp',-8); x(44.9,'whip',-16); x(45.1,'paper',-14); x(46.25,'stamp',-7); x(47.15,'whip',-16); x(47.4,'paper',-14)
[x(t,'string',-16) for t in (48.0,48.4,48.8)]; x(50.9,'whip',-16); x(51.1,'boom',-15); x(51.9,'beep',-26)
json.dump(dict(fps=30,duration=54.6,shots=SHOTS,jam=JAM,fire=FIRE,ev=ev,sfx=sfx),open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'timeline.json'),'w'),ensure_ascii=False,indent=1)
