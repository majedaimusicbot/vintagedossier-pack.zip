import subprocess,json,sys,math
from concurrent.futures import ThreadPoolExecutor
R='/tmp/claude-0/s/661580899004/scratchpad/'; W=R+'f4/'; N=R+'nj/'; E='/home/user/vintagedossier-pack.zip/00-setup/engine/'; P=E+'public/iranisrael/'; p=W+'p/'; M=N+'v1034786.mp4'; G=W+'gif.mp4'
C='فیلم: سنتکام'; C1='۱ ژانویه ۲۰۲۷ | '+C; IS='تصویر جزیره پیش از انفجار | '+C; SK='عکس: Gage Skidmore، ۲۰۱۶'
# id, source, (start,length) for clips, t, kicker, headline, tag
S=[('a',M,(16.55,2.9),0,'بامداد ۱۲ دی ۱۴۰۵','بمب غول‌آسا روی یک جزیره','لحظهٔ انفجار | '+C),
('a2',M,(0,1.95),4.4,'یکی از بزرگ‌ترین‌ها','بمب غیرهسته‌ای آمریکا','بمب داخل هواپیما | '+C),
('b',p+'isl.png',0,8.5,'یک سؤال','چرا این جزیره؟',IS),
('c',p+'rcb.jpg',0,10.2,'جواب، شاید این‌جاست','یک شب در یازده سال پیش','قایق رودخانه‌ای آمریکا در خلیج فارس، ۲۰۱۴ | U.S. Navy'),
('d',N+'v1034789.mp4',(0,3),14.9,'بامداد ۱۲ دی ۱۴۰۵','ساعت اول حمله',C),
('e',M,(4.05,1.9),17.8,'در راه خلیج فارس','هواپیمای باری آمریکا',C1),
('e2',M,(6.05,1.5),21.2,'هدف','یک جزیره در خلیج فارس',C1),
('f',M,(8.0,2.6),23.8,'وزن بمب','نزدیک ۱۰ تُن','لحظهٔ رها شدن | '+C),
('g',p+'moabt.jpg',0,27.4,'اسمش را گذاشته‌اند','مادر بمب‌ها','نمونهٔ نمایشی در موزهٔ نیروی هوایی آمریکا، فلوریدا'),
('h',G,(0.3,3.4),30.95,'استفاده در جنگ','قبلاً فقط یک بار','افغانستان، آوریل ۲۰۱۷ | فیلم: وزارت دفاع آمریکا'),
('h2',G,(5,3.5),34.45,'سال ۲۰۱۷','افغانستان','فیلم: وزارت دفاع آمریکا'),
('i',p+'isl.png',0,37.95,'ارتش آمریکا فقط گفت: پایگاه سپاه','اسم جزیره را نگفت',IS),
('j',p+'mush.png',0,42.5,'رسانه‌های آمریکایی','به نقل از یک مقام آمریکایی',C1),
('k','map',0,47.05,'','',''),
('l',p+'tanker.jpg',0,52.9,'وسط خلیج فارس','کنار مسیر نفت‌کش‌ها','عکس آرشیوی: نفت‌کش در خلیج فارس، ۲۰۰۴ | U.S. Navy'),
('m',P+'khorram.jpg',0,56.7,'جنگ ایران و عراق','سپاه در جزیره پایگاه ساخت','عکس آرشیوی: خرمشهر'),
('n',p+'hawes.jpg',0,61.5,'تابستان ۱۳۶۶','اسکورت نفت‌کش‌ها با ناو','کاروان دیگری در خلیج فارس، اکتبر ۱۹۸۷ | U.S. Navy'),
('o',p+'bridgeton.jpg',0,64.3,'نفت‌کش بریجتون','ناگهان به مین خورد','خود بریجتون، اوت ۱۹۸۷ | U.S. Navy'),
('p','map2',0,69.05,'','',''),
('q',p+'rcb2.jpg',0,73.55,'نزدیک همین جزیره','دو قایق آمریکا وارد آب ایران شدند','عکس آرشیوی: همین نوع قایق | U.S. Navy'),
('r',p+'speed.jpg',0,78.1,'نیروی دریایی سپاه','هر ۱۰ نظامی را گرفت','عکس آرشیوی: شناور سپاه، بوشهر | تسنیم'),
('s',p+'sim.jpg',0,80.6,'تصویری که همه دیدند','روی زانو، دست‌ها پشت سر','نمایش همان صحنه در راهپیمایی ایران، ۲۰۱۶؛ عکس اصلی نیست | تسنیم'),
('t',P+'kerryzarif.jpg',0,86.3,'فردای آن روز','همه آزاد شدند','عکس آرشیوی: وزیران خارجهٔ آمریکا و ایران، ۲۰۱۵'),
('u','blur',0,88.95,'اما در آمریکا','یک نفر خیلی عصبانی بود',''),
('v',p+'tr1.jpg',0,92.55,'نامزد انتخابات','دونالد ترامپ',SK),
('w',R+'w3/p/mou2.jpg',0,96.05,'امروز','همان ترامپ، رئیس‌جمهور است','عکس آرشیوی: ژوئن ۲۰۲۶، کاخ سفید'),
('w2',M,(16.7,2.75),98.9,'و این بار','بمب روی همان جزیره',C1),
('x','vs',0,101.8,'','آیا این انتقام بود؟','ترامپ، ۲۰۱۶ | جزیره، ۲۰۲۷'),
('y',R+'w3/p/mou1.jpg',0,104.35,'تا امروز','هیچ سندی این را نمی‌گوید','عکس آرشیوی: ژوئن ۲۰۲۶، کاخ سفید'),
('z',R+'w3/v09.mp4',(0,3.4),106.6,'دلیل رسمی آمریکا','تهدید کشتی‌ها از جزیره','قایق بدون سرنشین ایران، ۲۸ دسامبر ۲۰۲۶'),
('z2',N+'v1034793.mp4',(8.3,3.5),110.3,'دلیل رسمی آمریکا','و تهدید همسایه‌ها',C),
('A',p+'close.png',0,113.95,'یک سؤال بی‌جواب','روی جزیره چه ماند؟','پس از انفجار | '+C),
('B',p+'isl.png',0,119.2,'و مهم‌تر','چند نفر آن‌جا بودند؟',IS),
('D',M,(19.6,2.5),122.1,'تا ۲ ژانویه ۲۰۲۷','آمار مستقلی منتشر نشده','پس از انفجار | '+C),
('F',p+'mush.png',0,127.0,'به نظر شما','فقط برای یک جزیره؟',C1),
('H','map3',0,131.3,'','یا پیامی برای تمام ایران؟','')]
END=135.4; fr=[round(s[3]*30) for s in S]+[round(END*30)]; ids=[s[0] for s in S]
V='v' in sys.argv[1:2]; only=sys.argv[2:]; B=W+('vb/' if V else 'b/'); OW,OH=(1080,1080) if V else (1920,1080)
base=open(N+'b/a.html').read().split('<div')[0]
if V: css=base.replace('width:1920px;height:1080px','width:1080px;height:1920px')+'<style>.h{position:absolute;left:60px;right:60px;top:130px;height:290px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:14px}.kk{font-size:50px;background:#111c;padding:2px 24px}.bb{font-size:84px;line-height:1.22;background:#c8202b;padding:4px 30px;max-width:900px;text-wrap:balance}.tt{position:absolute;left:50%;transform:translateX(-50%);width:max-content;max-width:960px;text-align:center;top:1536px;font-size:34px;color:#fff;background:#000b;padding:4px 20px}</style>'
else: css=base
pic=base.replace('width:1920px;height:1080px',f'width:{OW}px;height:{OH}px')
def gmap(c,k,lab):
    m=lambda a: math.degrees(math.log(math.tan(math.pi/4+math.radians(a)/2))); cx,cy=c
    xy=lambda lo,la:(OW/2+(lo-cx)*k, OH/2-(m(la)-m(cy))*k); o=''
    for f in json.load(open(R+'ii/world_2010.geojson'))['features']:
        n=f['properties'].get('NAME') or ''; g=f['geometry']
        if not g: continue
        for poly in ([g['coordinates']] if g['type']=='Polygon' else g['coordinates']):
            r=poly[0]
            if max(q[0] for q in r)<30 or min(q[0] for q in r)>76 or max(q[1] for q in r)<10 or min(q[1] for q in r)>52: continue
            o+='<path d="M%sZ" fill="%s" stroke="#0e1318" stroke-width="2"/>'%('L'.join('%.1f,%.1f'%xy(q[0],max(-60,min(75,q[1]))) for q in r),'#2f7d57' if n=='Iran' else '#4a535d')
    for t,lo,la,s,col in lab:
        x,y=xy(lo,la); o+=f'<text x="{x:.0f}" y="{y:.0f}" text-anchor="middle" font-size="{s}" fill="{col}" stroke="#000" stroke-width="7" paint-order="stroke">{t}</text>'
    x,y=xy(50.17,27.99); o+=''.join(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="none" stroke="#ff3b3b" stroke-width="{w}"/>' for r,w in((70,4),(42,6)))+f'<circle cx="{x:.0f}" cy="{y:.0f}" r="14" fill="#ff3b3b" stroke="#fff" stroke-width="4"/>'
    return pic+f'<svg width="{OW}" height="{OH}" style="background:#15364d">{o}</svg>'
L=[('ایران',52.6,30.0,70,'#fff'),('عربستان',47.6,26.2,58,'#cfd6dd'),('خلیج فارس',51.3,26.75,52,'#9fd4f5')]
LV=[('ایران',51.9,29.7,64,'#fff'),('عربستان',48.9,26.3,50,'#cfd6dd'),('خلیج فارس',51.4,27.05,46,'#9fd4f5')]
far=lambda t,s,la:(t,50.17,la,s,'#fff')
if V:
    IM={'map':gmap((50.4,27.8),165,LV+[far('جزیرهٔ فارسی',84,28.62)]),'map2':gmap((50.3,27.95),235,[far('جزیرهٔ فارسی',74,28.5),('خلیج فارس',50.9,27.2,50,'#9fd4f5')]),'map3':gmap((53.5,32.2),44,[('ایران',54,32.4,120,'#fff')])}
else:
    IM={'map':gmap((52.3,27.9),170,L+[far('جزیرهٔ فارسی',96,28.6)]),'map2':gmap((50.9,27.95),330,[far('جزیرهٔ فارسی',84,28.38),('خلیج فارس',51.5,27.2,60,'#9fd4f5')]),'map3':gmap((53.5,32.4),52,[('ایران',54,33.2,130,'#fff')])}
half=OW//2
IM['vs']=pic+f'<body style="background:#000"><div style="position:absolute;inset:0;clip-path:polygon(0 0,53% 0,47% 100%,0 100%);overflow:hidden"><img src="{p}tr1.jpg" style="position:absolute;height:{1500 if not V else 1400}px;left:{-560 if not V else -760}px;top:-40px"></div><div style="position:absolute;inset:0;clip-path:polygon(53% 0,100% 0,100% 100%,47% 100%);overflow:hidden"><img src="{p}mush.png" style="position:absolute;height:{OH}px;left:{half-380 if not V else half-640}px;top:0"></div><svg width={OW} height={OH} style="position:absolute;inset:0"><path d="M{OW*.53},-5 L{OW*.47},{OH+5}" stroke="#ffd21f" stroke-width=14 /></svg>'
IM['blur']=pic+f'<body style="background:#000"><div style="position:absolute;inset:0;overflow:hidden"><div style="position:absolute;inset:-60px;background:url({p}tr1.jpg) center/cover;filter:blur(38px) brightness(.55)"></div></div><div style="position:absolute;left:0;right:0;top:{150 if not V else 250}px;text-align:center;font-size:520px;line-height:1;color:#ffd21f">؟</div>'
LAB={'k':('جزیرهٔ کوچکی وسط خلیج فارس','فارسی کجاست؟'),'p':('دی ۱۳۹۴','ماجرای عجیب‌تر')}
def page(s):
    id=s[0]; k,b,t=s[4:]
    if id in LAB: k,b=LAB[id]
    if V and id=='q': b='دو قایق آمریکا<br>وارد آب ایران شدند'
    if V and id=='w': b='همان ترامپ،<br>رئیس‌جمهور است'
    if V: return css+f'<div class=h>{f"<div class=kk>{k}</div>" if k else ""}<div class=bb>{b}</div></div>'+(f'<div class=tt>{t}</div>' if t else '')
    return css+('' if s[1].startswith('map') else '<div class=g></div>')+(f'<div class=k>{k}</div>' if k else '')+f'<div class=b>{b}</div>'+(f'<div class=t>{t}</div>' if t else '')
def seg(i):
    id,src,a=S[i][:3]; n=fr[i+1]-fr[i]; d=n/30; png=['-loop','1','-framerate','30','-i',B+id+'.png']
    ov="[1]fade=in:st=0.1:d=0.25:alpha=1[o];"
    bg="scale=270:480:force_original_aspect_ratio=increase,crop=270:480,gblur=10,eq=brightness=-0.25:saturation=0.8,scale=1080:1920,setsar=1" if V else ""
    end="[bg][fg]overlay=0:440[v];[v][o]overlay[z]" if V else "[v][o]overlay[z]"
    if src.endswith('mp4'):
        st,ln=a; f=max(1,d/ln); pre=f"[0:v]setpts={f:.4f}*(PTS-STARTPTS),fps=30,tpad=stop=-1:stop_mode=clone"
        c=['-ss',str(st),'-t',str(ln),'-i',src]+png
        if V: g=pre+f",split[x][y];[x]{bg}[bg];[y]scale=-2:1080:flags=lanczos,crop=1080:1080,setsar=1[fg];"+ov+end
        else: g=pre+",scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080,setsar=1[v];"+ov+end
    else:
        im=B+src+'.png' if '/' not in src else src; w,h=map(int,subprocess.run(['ffprobe','-v','error','-show_entries','stream=width,height','-of','csv=p=0',im],capture_output=True,text=True).stdout.strip().split(',')[:2])
        z=f"1.08-0.07*on/{n}" if i%2 else f"1+0.07*on/{n}"; zz=f"zoompan=z='{z}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d={n}:s={OW}x{OH}:fps=30,setsar=1"
        y='(ih-oh)*0.05' if 'mou' in src else '(ih-oh)*0.3' if 'moabt' not in src else '(ih-oh)*0.7'
        x='0' if V and 'mou1' in src else '(iw-ow)*0.12' if V and 'bridgeton' in src else '(iw-ow)/2'
        if V: c=['-loop','1','-framerate','30','-i',im]+png; g=f"[0]trim=end_frame=1,split[x][y];[x]{bg},loop=-1:1:0,fps=30[bg];[y]scale=1080:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1080:x='{x}':y='{y}',scale=1620:1620,{zz}[fg];"+ov+end
        else:
            fit="[0]scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080:x='(iw-ow)/2':y='%s'"%y if w/h>1.3 else "[0]split[x][y];[x]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,gblur=28,eq=brightness=-0.18[bg];[y]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0"
            c=['-i',im]+png; g=fit+f",scale=2880:-2,{zz}[v];"+ov+end
    subprocess.run(['ffmpeg','-y','-v','error']+c+['-filter_complex',g,'-map','[z]','-frames:v',str(n),'-r','30','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-an',B+id+'.mp4'],check=True)
if __name__=='__main__':
    for k,h in IM.items(): open(B+k+'.html','w').write(h)
    for s in S: open(B+s[0]+'.html','w').write(page(s))
    open(B+'shot.cjs','w').write("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();for(const i of process.argv.slice(2)){const q=/^(map|vs|blur)/.test(i);const p=await b.newPage({viewport:{width:%d,height:q?1080:%d}});await p.goto('file://%s'+i+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(q?400:100);await p.screenshot({path:'%s'+i+'.png',omitBackground:true});await p.close()}await b.close()})()"%(OW,1920 if V else 1080,B,B))
    subprocess.run(['node',B+'shot.cjs']+list(IM)+ids,check=True)
    with ThreadPoolExecutor(4) as ex: list(ex.map(seg,[i for i in range(len(S)) if not only or ids[i] in only]))
    open(B+'l.txt','w').write(''.join(f"file '{i}.mp4'\n" for i in ids))
    sfx=[dict(name='whip',t=max(0,f/30-.03),gain=-26) for f in fr[1:-1]]+[dict(name='stamp',t=t,gain=-22) for t in (47.1,78.2,104.5)]+[dict(name='boom',t=t,gain=-20) for t in (.05,27.45,66.8,98.95)]
    json.dump(dict(duration=END,ev={},sfx=sfx),open(W+'t.json','w'))
    if not V:
        subprocess.run(['ffmpeg','-y','-v','error','-i',W+'vo.wav','-af','volume=-3dB','-ar','48000',W+'vo2.wav'],check=True)
        subprocess.run(['python3',E+'../tools/mix.py',W+'t.json',W+'vo2.wav',E+'public/sfx',W+'m0.wav'],check=True)
        subprocess.run(['ffmpeg','-y','-v','error','-i',W+'m0.wav','-af','volume=7dB,alimiter=limit=0.78:attack=3:release=60:level=false','-ar','48000','-c:a','aac','-b:a','192k',W+'a.m4a'],check=True)
    out=W+('farsi-short.mp4' if V else 'farsi.mp4')
    subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',B+'l.txt','-i',W+'a.m4a','-map','0:v','-map','1:a','-c','copy','-movflags','+faststart',out],check=True)
    sel='+'.join(f"eq(n,{(fr[i]+2*fr[i+1])//3})" for i in range(len(S)))
    subprocess.run(['ffmpeg','-y','-v','error','-i',out,'-vf',f"select='{sel}',scale={200 if V else 400}:-2,tile={'12x3' if V else '6x6'}",'-frames:v','1','-fps_mode','vfr',W+('sv.jpg' if V else 'sh.jpg')],check=True)
