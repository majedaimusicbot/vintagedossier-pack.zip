import json,math,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
S='/tmp/claude-0/s/661580899004/scratchpad/'; W=S+'nj/'; E='/home/user/vintagedossier-pack.zip/00-setup/engine/'; P=E+'public/iranisrael/'
# id, source, in, dur, kicker, big text, tag, ambience gain
CT=[0,4.7,13.9,19.5]; C2=[19.5,34.5,40.2,43.4,47.6,55.75,60.9,66.0,75.1,81.2]
q=lambda a,b: (round(b*30)-round(a*30))/30
G=[('a','v1034785.mp4',0,q(0,4.7),'بامداد شنبه ۱۲ دی ۱۴۰۵','جنگ دوباره شروع شد','ناوشکن‌های آمریکا، ۱ ژانویه ۲۰۲۷ | فیلم: سنتکام',-19),
('b','v1034784.mp4',16.5,q(4.7,13.9),'حدود ساعت ۲ بامداد به وقت تهران','حملهٔ هم‌زمان آمریکا و اسرائیل','جنگنده‌های ناو آمریکایی | فیلم: سنتکام',-16),
('x','v1034785.mp4',19.75,q(13.9,19.5),'کمی بعد از شروع حمله','نخست‌وزیر اسرائیل چه گفت؟','فیلم: سنتکام',-19),
('c','map',0,q(19.5,34.5),'','','',0),
('d','v1034788.mp4',0,q(34.5,40.2),'سنتکام: عملیات علیه سپاه پاسداران','«عملیات ادامه دارد»','فیلم رسمی ارتش آمریکا',0),
('e','v1034786.mp4',2.05,q(40.2,43.4),'هدف: جزیره‌ای در اختیار سپاه','بمب غول‌پیکر GBU-43','به گفتهٔ سنتکام | فیلم: سنتکام',-14),
('e2','v1034786.mp4',16.75,q(43.4,47.6),'هدف: جزیره‌ای در اختیار سپاه','بمب غول‌پیکر GBU-43','لحظهٔ انفجار | فیلم: سنتکام',-14),
('f','tehran.jpg',0,q(47.6,55.75),'آمار اولیه از گزارش‌های محلی ایران','دست‌کم ۳۷ کشته، بیش از ۱۶۰ زخمی','منبع: ایران‌وایر | عکس آرشیوی تهران',0),
('g','haifa26.jpg',0,q(55.75,60.9),'پاسخ ایران','شلیک ده‌ها موشک به اسرائیل','عکس آرشیوی: حیفا، ۲۰۲۶',0),
('h','mojtaba.jpg',0,q(60.9,66.0),'بزرگ‌ترین سؤال','مجتبی خامنه‌ای کجاست؟','عکس آرشیوی',0),
('h2','mojtaba.jpg',0,q(66.0,75.1),'اسرائیل: هدف حمله بود | ایران: زنده است','هنوز تأیید مستقل نشده','عکس آرشیوی',0),
('i','v1034793.mp4',8.1,q(75.1,81.2),'نظرتان را بنویسید','این جنگ تا کجا می‌رود؟','ناوشکن آمریکایی | فیلم: سنتکام',-17)]
cities=[('تهران',51.39,35.69,1),('مشهد',59.6,36.3,1),('تبریز',46.29,38.08,1),('اصفهان',51.67,32.65,1),('کرج',50.94,35.83,0),('قم',50.88,34.64,1),('سنندج',46.99,35.31,1),('اهواز',48.67,31.32,1),('بندرعباس',56.27,27.19,1),('همدان',48.52,34.8,0),('قزوین',50.0,36.27,0)]
def xy(lo,la):
    m=lambda a: math.degrees(math.log(math.tan(math.pi/4+math.radians(a)/2)))
    k=54; return 960+(lo-53)*k, 590-(m(la)-m(32.4))*k
def mapsvg():
    d=json.load(open(S+'ii/world_2010.geojson')); o=''
    for f in d['features']:
        n=(f['properties'].get('NAME') or ''); g=f['geometry']
        if not g: continue
        for poly in ([g['coordinates']] if g['type']=='Polygon' else g['coordinates']):
            r=poly[0]
            if max(p[0] for p in r)<30 or min(p[0] for p in r)>76 or max(p[1] for p in r)<15 or min(p[1] for p in r)>50: continue
            o+='<path d="M%sZ" fill="%s" stroke="#0e1318" stroke-width="2"/>'%('L'.join('%.1f,%.1f'%xy(p[0],max(-60,min(75,p[1]))) for p in r),'#2f7d57' if n=='Iran' else '#39424c')
    for n,lo,la,l in cities:
        x,y=xy(lo,la); o+=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="22" fill="#e0242f55"/><circle cx="{x:.0f}" cy="{y:.0f}" r="10" fill="#ff3b3b" stroke="#fff" stroke-width="3"/>'
        if l: o+=f'<text x="{x:.0f}" y="{y-28:.0f}" text-anchor="middle" font-size="40" fill="#fff" stroke="#000" stroke-width="8" paint-order="stroke">{n}</text>'
    return f'<svg width="1920" height="1080" style="background:#18242f">{o}</svg>'
css='<meta charset=utf8><style>@font-face{font-family:L;src:url(file://%snode_modules/@fontsource/lalezar/files/lalezar-arabic-400-normal.woff2)}@font-face{font-family:L2;src:url(file://%snode_modules/@fontsource/lalezar/files/lalezar-latin-400-normal.woff2)}*{margin:0}body{width:1920px;height:1080px;overflow:hidden;position:relative;font-family:L,L2;direction:rtl;color:#fff}.g{position:absolute;inset:0;background:linear-gradient(180deg,#0000 50%%,#000d)}.k{position:absolute;right:90px;bottom:232px;font-size:54px;background:#111c;padding:2px 26px}.b{position:absolute;right:90px;bottom:94px;font-size:98px;line-height:1.25;background:#c8202b;padding:0 34px;white-space:nowrap}.t{position:absolute;left:60px;top:48px;font-size:32px;background:#000a;padding:4px 18px}</style>'%(E,E)
def html():
    for i,src,_,_,k,b,t,_ in G:
        if src=='map': h=css+mapsvg()+'<div class=k style="top:48px;bottom:auto">گزارش انفجار در شهرهای ایران</div><div class=t style="top:auto;bottom:40px">به گزارش رسانه‌های ایران؛ هلال احمر: بیش از ۲۷ استان</div>'
        else: h=css+f'<div class=g></div><div class=k>{k}</div><div class=b>{b}</div><div class=t>{t}</div>'
        open(W+f'b/{i}.html','w').write(h)
    open(W+'shot.cjs','w').write("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all(process.argv.slice(2).map(async i=>{const p=await b.newPage({viewport:{width:1920,height:1080}});await p.goto('file://%sb/'+i+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:'%sb/'+i+'.png',omitBackground:true})}));await b.close()})()"%(W,W))
    subprocess.run(['node',W+'shot.cjs']+[g[0] for g in G],check=True)
def seg(g):
    i,src,a,d,k,b,t,gain=g; out=W+f'b/{i}.mp4'; fd=f'afade=t=in:d=0.08,afade=t=out:st={d-.15}:d=0.15'
    vo=['-t',str(d),'-r','30','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-c:a','pcm_s16le','-ar','48000','-ac','2',out.replace('.mp4','.mov')]
    sil=['-stream_loop','-1','-i',W+'amb.wav']; png=['-loop','1','-i',W+f'b/{i}.png']
    if src=='map': c=png+sil+['-af',fd,'-vf',f"scale=2880:-2,zoompan=z='1+0.05*on/{d*30}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=1:s=1920x1080:fps=30"]
    elif src.endswith('jpg'):
        c=['-loop','1','-framerate','30','-i',P+src]+png+sil+['-filter_complex',f"[0]split[x][y];[x]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,gblur=28,eq=brightness=-0.18[bg];[y]scale=-2:1080:force_original_aspect_ratio=decrease,scale='min(iw,1920)':-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,scale=2880:-2,zoompan=z='1+0.07*on/{d*30}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/3':d=1:s=1920x1080:fps=30[v];[1]fade=in:st=0.2:d=0.35:alpha=1[o];[v][o]overlay[z]",'-map','[z]','-map','2:a','-af',fd]
    else:
        mute=src=='v1034788.mp4'
        c=['-ss',str(a),'-t',str(d),'-i',W+src]+png+sil+['-filter_complex',f"[0:v]scale=1920:1080,setsar=1,fps=30[v];[1]fade=in:st=0.2:d=0.35:alpha=1[o];[v][o]overlay[z]"+('' if mute else f";[0:a]volume={gain}dB,{fd},aresample=48000,apad[au]"),'-map','[z]','-map','2:a' if mute else '[au]']+(['-af',fd] if mute else [])
    subprocess.run(['ffmpeg','-y','-v','error']+c+vo,check=True)
exec(open(W+'speech.py').read())
html()
subprocess.run(['ffmpeg','-y','-v','error','-i',W+'v1034784.mp4','-vn','-ss','26','-t','7','-af','lowpass=f=900,volume=-13dB,afade=t=in:d=0.5,afade=t=out:st=6.5:d=0.5','-ar','48000','-ac','2',W+'amb.wav'],check=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(seg,G)); speech()
open(W+'b/l.txt','w').write(''.join(f"file '{g[0]}.mov'\n" for g in G).replace("file 'c.mov'","file 'sp.mov'\nfile 'c.mov'"))
subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',W+'b/l.txt','-c','copy',W+'base3.mov'],check=True)

p1=round(19.5*30)/30; p2=p1+42.5; cut=19.45
subprocess.run(['ffmpeg','-y','-v','error','-i',W+'base3.mov','-i',W+'vo.wav','-filter_complex',f"[1:a]aresample=48000,volume=2dB,asplit[p][r];[p]atrim=0:{cut},afade=t=out:st={cut-.03}:d=0.03[p1];[r]atrim={cut},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,adelay={round((p2+cut-19.5)*1000)}:all=1[r1];[0:a][p1][r1]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.84:level=false:attack=3:release=60[a]",'-map','0:v','-map','[a]','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',W+'final3.mp4'],check=True)
