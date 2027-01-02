import subprocess,json,sys
from concurrent.futures import ThreadPoolExecutor
R='/tmp/claude-0/s/661580899004/scratchpad/'; W=R+'w3/'; N=R+'nj/'; E='/home/user/vintagedossier-pack.zip/00-setup/engine/'; P=E+'public/iranisrael/'; B=W+'b/'
C='فیلم: سنتکام'
S=[('a',W+'v94.mp4',0,0,'ادعای آمریکا','ایران کلاهک شیمیایی می‌ساخت؟','حملهٔ ۱ ژانویه ۲۰۲۷ | '+C),
('b',W+'p/baghaei.jpg',0,4.0,'پاسخ ایران','این ادعا دروغ است','سخنگوی وزارت خارجهٔ ایران | عکس: مهر، آوریل ۲۰۲۶'),
('c','vs1',0,9.1,'','کدام راست می‌گوید؟','رئیس سیا و سخنگوی وزارت خارجهٔ ایران'),
('d',N+'v1034789.mp4',0,11.5,'بامداد ۱۲ دی ۱۴۰۵','حملهٔ دوباره به ایران',C),
('e',W+'p/mou2.jpg',0,17.1,'ترامپ توضیح داد','چهار دلیل برای حمله','عکس آرشیوی: ژوئن ۲۰۲۶، کاخ سفید'),
('f1',N+'v1034788.mp4',13.7,20.45,'دلیل اول','سلاح شیمیایی',C),
('f2',W+'p/mou1.jpg',0,22.7,'دلیل دوم','نقشهٔ ترور مقام‌های آمریکا','عکس آرشیوی: ژوئن ۲۰۲۶، کاخ سفید'),
('f3',P+'hormuz.jpg',0,26.9,'دلیل سوم','حمله به کشتی‌ها در هرمز','عکس آرشیوی: تنگهٔ هرمز، ۲۰۱۱'),
('f4',P+'natanz.jpg',0,30.3,'دلیل چهارم','برنامهٔ هسته‌ای','عکس آرشیوی: نطنز'),
('g','doc1',0,32.85,'همان شب','کاخ سفید سندها را منتشر کرد','بازسازی گرافیکی'),
('h1',W+'p/ratcliffe.jpg',0,36.9,'جان رتکلیف، رئیس سیا','ساخت کلاهک سرعت گرفته','بیانیهٔ مشترک با مدیر اطلاعات ملی | عکس رسمی سیا'),
('h2',W+'p/cia.jpg',0,40.4,'سیا و اطلاعات ملی آمریکا','ساخت کلاهک سرعت گرفته','مقر سیا | عکس: Carol M. Highsmith'),
('i','doc1',0,44.0,'ماجرا تمام است؟','نه!','بازسازی گرافیکی'),
('j','doc2',0,47.0,'در متن سندها','بخش‌های زیادی سیاه شده','بازسازی گرافیکی'),
('k',W+'v94.mp4',13,52.2,'گزارش رسانه‌ها','هنوز تأیید مستقل نشده',C),
('l',N+'v1034784.mp4',0.2,57.0,'منابع آگاه به CNN','ایران روی این سلاح کار می‌کند',C),
('m',N+'v1034784.mp4',7.2,63.2,'اما همان منابع گفتند','خطر فوری دیده نشده',C),
('n',W+'p/baghaei.jpg',0,68.95,'سخنگوی وزارت خارجه، نوامبر ۲۰۲۶','ایران اتهام را رد کرد','اسماعیل بقایی | عکس: مهر، آوریل ۲۰۲۶'),
('n2',P+'saddam.jpg',0,74.8,'ایران یادآوری کرد','یک خاطرهٔ قدیمی','عکس آرشیوی: صدام حسین'),
('o',W+'p/powell.jpg',0,79.0,'سازمان ملل، ۵ فوریه ۲۰۰۳','عراق، سال ۲۰۰۳','کالین پاول، وزیر خارجهٔ آمریکا | عکس: کاخ سفید'),
('p',W+'p/saddamtrial.jpg',0,82.9,'ادعای آن روز آمریکا','صدام سلاح کشتار جمعی دارد','صدام حسین در دادگاه، ۲۰۰۴'),
('q',W+'p/tanks.jpg',0,85.65,'عراق، ۲۰۰۳','جنگ شد','تانک‌های آمریکا در بغداد، ۲۰۰۳'),
('r',W+'p/statue.jpg',0,88.3,'انبار آن سلاح‌ها','هیچ‌وقت پیدا نشد','سقوط مجسمهٔ صدام، بغداد، ۲۰۰۳'),
('s','tl',0,92.15,'','',''),
('t',W+'p/mou1.jpg',0,98.3,'خرداد ۱۴۰۵','توافق روی کاغذ','امضای یادداشت تفاهم، ۱۷ ژوئن ۲۰۲۶ | عکس: کاخ سفید'),
('u',N+'v1034785.mp4',13.7,101.85,'تیر ۱۴۰۵','توافق فرو ریخت','تصویر: شلیک ۱ ژانویه ۲۰۲۷ | '+C),
('v',W+'v09.mp4',0,104.3,'آذر و دی ۱۴۰۵','حمله به کشتی‌ها در هرمز','قایق بدون سرنشین ایران، ۲۸ دسامبر'),
('w',N+'v1034793.mp4',0.3,110.0,'۱۲ دی ۱۴۰۵','بمب‌ها دوباره افتادند',C),
('x','vs2',0,113.8,'','جلوگیری از فاجعه، یا تکرار عراق؟','ترامپ، ۲۰۲۶ | کالین پاول، ۲۰۰۳'),
('y','doc2',0,121.0,'جواب شاید این‌جاست','سندهایی که هنوز سیاه‌اند','بازسازی گرافیکی'),
('z','vs1',0,125.6,'نظرتان را بنویسید','حرف کدام را باور می‌کنید؟','رئیس سیا و سخنگوی وزارت خارجهٔ ایران')]
END=129.4
fr=[round(s[3]*30) for s in S]+[round(END*30)]
css=open(N+'b/a.html').read().split('<div')[0]
def doc(n):
    import random; r=random.Random(4); o=''
    for i in range(26 if n==1 else 15):
        o+='<div style="display:flex;gap:12px;margin:0 0 %dpx">'%(13 if n==1 else 20); x=0
        while x<1180:
            w=r.randint(60,300); blk=r.random()<(.3 if n==1 else .6); o+=f'<div style="height:{18 if n==1 else 30}px;width:{w}px;flex:none;background:{"#0a0a0a" if blk else "#8d8677"};{"" if blk else "height:"+("8px" if n==1 else "12px")+";margin-top:"+("5px" if n==1 else "9px")}"></div>'; x+=w+12
        o+='</div>'
    return css+f'<body style="background:#20262c"><div style="position:absolute;left:300px;top:{60 if n==1 else -120}px;width:1180px;height:1400px;background:#e9e2d0;padding:70px;box-shadow:0 20px 70px #000;transform:rotate({-2 if n==1 else 1.5}deg);overflow:hidden;direction:ltr"><div style="font-size:64px;color:#b3202a;border:7px solid #b3202a;display:inline-block;padding:0 24px;margin-bottom:34px">DECLASSIFIED</div>{o}</div>'
def vs(a,b,pa,pb): return css+f'<body style="background:#000"><div style="position:absolute;inset:0;clip-path:polygon(0 0,52% 0,48% 100%,0 100%);background:url(file://{a}) {pa} no-repeat"></div><div style="position:absolute;inset:0;clip-path:polygon(52% 0,100% 0,100% 100%,48% 100%);background:url(file://{b}) {pb} no-repeat"></div><svg width=1920 height=1080 style="position:absolute;inset:0"><path d="M998,-5 L922,1085" stroke="#ffd21f" stroke-width=16 /></svg>'
tl=css+'<body style="background:#151b21"><div style="position:absolute;top:120px;left:0;right:0;text-align:center;font-size:100px">این جنگ یک‌شبه برنگشت</div><div style="position:absolute;top:560px;left:200px;right:200px;height:12px;background:#c8202b"></div>'+''.join(f'<div style="position:absolute;right:{200+i*430}px;width:230px;top:400px;text-align:center"><div style="font-size:66px;height:130px">{a}</div><div style="width:44px;height:44px;border-radius:50%;background:{c};border:7px solid #fff;margin:6px auto 34px"></div><div style="font-size:48px;white-space:nowrap;position:absolute;left:50%;transform:translateX(-50%)">{b}</div></div>' for i,(a,b,c) in enumerate([('خرداد','توافق','#2f9d63'),('تیر','فروپاشی','#e0a11b'),('آذر و دی','حمله به کشتی‌ها','#e0701b'),('۱۲ دی','بمباران','#ff3030')]))
IMG={'doc1':doc(1),'doc2':doc(2),'vs1':vs(W+'p/ratcliffe.jpg',W+'p/baghaei.jpg','-90px -60px/1160px auto','870px -130px/1080px auto'),'vs2':vs(W+'p/mou2.jpg',W+'p/powell.jpg','-700px -900px/1900px auto','560px -60px/1750px auto'),'tl':tl}
for k,h in IMG.items(): open(B+k+'.html','w').write(h)
for s in S:
    k,b,t=s[4:]
    open(B+s[0]+'.html','w').write(css+('' if s[1]=='tl' else '<div class=g></div>')+(f'<div class=k>{k}</div>' if k else '')+(f'<div class=b>{b}</div>' if b else '')+(f'<div class=t>{t}</div>' if t else ''))
open(W+'shot.cjs','w').write(open(N+'shot.cjs').read().replace(N+'b/',B).replace("await p.screenshot","if(i.match(/^(doc|vs|tl)/))await p.waitForTimeout(500);await p.screenshot"))
def seg(i):
    id,src,a,_,_,_,_=S[i]; n=fr[i+1]-fr[i]; d=n/30
    png=['-loop','1','-framerate','30','-i',B+id+'.png']; lay="[1]fade=in:st=0.1:d=0.25:alpha=1[o];[v][o]overlay[z]"
    out=['-frames:v',str(n),'-r','30','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-an',B+id+'.mp4']
    if src.endswith('mp4'): c=['-ss',str(a),'-i',src]+png+['-filter_complex',f"[0:v]scale=1920:1080,setsar=1,fps=30,tpad=stop=-1:stop_mode=clone[v];"+lay,'-map','[z]']
    else:
        im=B+src+'.png' if '/' not in src else src
        full='/' not in src or any(x in src for x in ('hormuz','cia','mou1','statue','tanks','natanz'))
        base=f"[0]scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080:(iw-1920)/2:(ih-1080)*{0.02 if 'mou1' in src else 0.35}" if full else "[0]split[x][y];[x]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,gblur=28,eq=brightness=-0.18[bg];[y]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0"
        z='1' if src=='tl' else (f"1.08-0.07*on/{n}" if i%2 else f"1+0.07*on/{n}")
        c=['-i',im]+png+['-filter_complex',base+f",scale=2880:-2,zoompan=z='{z}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/3':d={n}:s=1920x1080:fps=30,setsar=1[v];"+lay,'-map','[z]']
    subprocess.run(['ffmpeg','-y','-v','error']+c+out,check=True)
if __name__=='__main__':
    only=sys.argv[1:]; ids=[s[0] for s in S]
    subprocess.run(['node',W+'shot.cjs']+list(IMG)+ids,check=True)
    with ThreadPoolExecutor(4) as ex: list(ex.map(seg,[i for i in range(len(S)) if not only or ids[i] in only]))
    open(B+'l.txt','w').write(''.join(f"file '{i}.mp4'\n" for i in ids))
    sfx=[dict(name='whip',t=max(0,f/30-.03),gain=-26) for f in fr[1:-1]]+[dict(name='stamp',t=t,gain=-22) for t in (20.8,23.0,27.2,30.4,33.3)]+[dict(name='boom',t=t,gain=-20) for t in (.05,46.25,85.9,111.3)]
    json.dump(dict(duration=END,ev={},sfx=sfx),open(W+'t.json','w'))
    subprocess.run(['python3',E+'../tools/mix.py',W+'t.json',W+'vo.wav',E+'public/sfx',W+'m0.wav'],check=True)
    subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',B+'l.txt','-i',W+'m0.wav','-map','0:v','-map','1:a','-af','volume=4dB,alimiter=limit=0.84:attack=3:release=60:level=false','-ar','48000','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',W+'why.mp4'],check=True)
