#!/usr/bin/env python3
"""Single source of timing (seconds, from words.json). Writes timeline.json for both the video and mix.py."""
import json, os
ev={}; sfx=[]
def ty(i,t,text,cps=20): ev[i]=dict(kind='type',t=t,text=text,cps=cps)
def ro(i,t,t2,a,b): ev[i]=dict(kind='roll',t=t,t2=t2,**{'from':0,'to':12},a=a,b=b)
def x(t,n,g,**k): sfx.append(dict(t=round(t,2),name=n,gain=g,**k))
ty('mid',0.1,'نیمه‌شب',16); ty('far',2.0,'با فرمان شاه',18); ty('pm',3.5,'نخست‌وزیر',18); ty('off',4.7,'برکنار؟',18)
ty('mor',7.95,'مرداد',14); ro('y',8.4,9.75,1310,1332); ty('teh',9.8,'تهران',14); ty('fir',10.7,'فرمان شاه',18); ty('fired',12.8,'برکنار است',20)
ty('night',16.4,'همان شب',18); ty('arr',17.1,'بازداشت شد',20); ty('morn',18.75,'صبح',12); ty('coup',20.3,'کودتا شکست خورد!',18)
ty('bag',23.3,'بغداد',14); ty('rom',25.1,'رم',10); ty('over',26.6,'همه‌چیز تمام شد؟',18); ty('three',28.45,'سه روز بعد',16); ty('turn',29.5,'ورق برگشت!',18)
ty('d28',30.65,'۲۸ مرداد',16); ty('us',32.4,'آمریکا',16); ty('uk',33.0,'بریتانیا',16); ty('fall',34.4,'سقوط دولت مصدق',22); ty('back',36.0,'شاه برگشت',16)
ty('who',37.4,'آن سرهنگ؟',16); ty('name',39.25,'نعمت‌الله نصیری',16); ty('later',41.5,'سال‌ها بعد',18)
x(0,'projector',-29,loop=True); x(0.02,'paper',-17); [x(.35+i*.35,'tick',-22) for i in range(8)]; x(3.1,'whip',-16); x(3.35,'paper',-14); x(5.55,'whip',-16); x(6.6,'carriage',-16); x(6.95,'boom',-9); x(7.2,'stamp',-7)
x(7.6,'whip',-16); x(9.75,'stamp',-13); x(9.9,'paper',-15); x(10.35,'whip',-16); x(10.55,'paper',-13); x(13.5,'whip',-16); x(13.65,'paper',-14); x(14.85,'stamp',-7)
x(15.4,'whip',-16); x(15.6,'paper',-15); x(17.1,'boom',-9); x(17.15,'pin',-9); x(18.35,'whip',-16); x(18.9,'beep',-24); x(20.9,'boom',-15)
x(21.75,'whip',-16); x(22.3,'plane',-17); x(23.3,'pin',-13); x(25.1,'pin',-13); x(25.6,'whip',-16); x(25.8,'paper',-14); x(28.0,'whip',-16); x(28.5,'boom',-15); x(29.5,'paper',-10); x(29.55,'whip',-14)
x(30.3,'whip',-16); x(30.5,'paper',-14); x(30.7,'tank',-18); x(31.75,'whip',-16); x(31.95,'paper',-14); x(34.45,'paper',-16); x(32.4,'string',-16); x(33.0,'string',-16); x(33.55,'whip',-16); x(33.75,'paper',-14); x(34.9,'boom',-11); x(35.6,'whip',-16); x(35.8,'paper',-14)
x(36.95,'whip',-16); x(37.2,'paper',-15); x(38.85,'whip',-16); x(39.05,'paper',-13); x(39.25,'boom',-12); x(42.7,'stamp',-6); x(42.75,'boom',-9)
json.dump(dict(fps=30,duration=45.0,ev=ev,sfx=sfx),open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'timeline.json'),'w'),ensure_ascii=False,indent=1)
