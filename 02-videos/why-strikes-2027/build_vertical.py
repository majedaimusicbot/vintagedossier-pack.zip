import sys,subprocess; sys.path.insert(0,'/tmp/claude-0/s/661580899004/scratchpad/w3')
import build as Q
from build import *
V=W+'vb/'; css=Q.css.replace('width:1920px;height:1080px','width:1080px;height:1920px')+'<style>.h{position:absolute;left:60px;right:60px;top:130px;height:290px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:14px}.kk{font-size:50px;background:#111c;padding:2px 24px}.bb{font-size:84px;line-height:1.22;background:#c8202b;padding:4px 30px;max-width:900px}.tt{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;top:1536px;font-size:34px;color:#fff;background:#000b;padding:4px 20px}</style>'
sq='<style>body{width:1080px!important;height:1080px!important}</style>'
IM={}
for n in (1,2): IM[f'doc{n}']=Q.doc(n)+sq+'<style>body>div{left:-60px!important;width:1060px!important}</style>'
def vs(a,b,pa,pb): return Q.css+sq+f'<body style="background:#000"><div style="position:absolute;inset:0;clip-path:polygon(0 0,53% 0,47% 100%,0 100%);background:url(file://{a}) {pa} no-repeat"></div><div style="position:absolute;inset:0;clip-path:polygon(53% 0,100% 0,100% 100%,47% 100%);background:url(file://{b}) {pb} no-repeat"></div><svg width=1080 height=1080 style="position:absolute;inset:0"><path d="M572,-5 L508,1085" stroke="#ffd21f" stroke-width=14 /></svg>'
IM['vs1']=vs(W+'p/ratcliffe.jpg',W+'p/baghaei.jpg','-165px 0/870px auto','400px -40px/850px auto')
IM['vs2']=vs(W+'p/mou2.jpg',W+'p/powell.jpg','-830px -950px/1950px auto','-190px -40px/1900px auto')
IM['tl']=Q.css+sq+'<body style="background:#151b21"><div style="position:absolute;right:226px;top:110px;width:12px;height:860px;background:#c8202b"></div>'+''.join(f'<div style="position:absolute;right:205px;top:{100+i*255}px;width:40px;height:40px;border-radius:50%;background:{c};border:7px solid #fff"></div><div style="position:absolute;right:320px;top:{58+i*255}px;font-size:80px;line-height:1.1;white-space:nowrap">{a}<div style="font-size:54px;color:#ffd21f">{b}</div></div>' for i,(a,b,c) in enumerate([('خرداد','توافق روی کاغذ','#2f9d63'),('تیر','فروپاشی توافق','#e0a11b'),('آذر و دی','حمله به کشتی‌ها','#e0701b'),('۱۲ دی','بمباران دوباره','#ff3030')]))
for k,h in IM.items(): open(V+k+'.html','w').write(h)
for s in S:
    k,b,t=s[4:]
    if s[0]=='a': b='ایران کلاهک شیمیایی<br>می‌ساخت؟'
    if s[0]=='s': b='این جنگ یک‌شبه برنگشت'
    open(V+s[0]+'.html','w').write(css+f'<div class=h>{f"<div class=kk>{k}</div>" if k else ""}<div class=bb>{b}</div></div>'+(f'<div class=tt>{t}</div>' if t else ''))
open(V+'shot.cjs','w').write("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();for(const i of process.argv.slice(2)){const q=/^(doc|vs|tl)/.test(i);const p=await b.newPage({viewport:{width:1080,height:q?1080:1920}});await p.goto('file://%s'+i+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(q?400:120);await p.screenshot({path:'%s'+i+'.png',omitBackground:true});await p.close()}await b.close()})()"%(V,V))
X={'mou1':'0','statue':'(iw-1080)*0.55'}
def seg(i):
    id,src,a=S[i][:3]; n=fr[i+1]-fr[i]; mp=src.endswith('mp4'); im=V+src+'.png' if '/' not in src else src
    bg="scale=270:480:force_original_aspect_ratio=increase,crop=270:480,gblur=10,eq=brightness=-0.25:saturation=0.8,scale=1080:1920,setsar=1"
    ov="[1]fade=in:st=0.1:d=0.25:alpha=1[o];[bg][fg]overlay=0:440[v];[v][o]overlay[z]"
    png=['-loop','1','-framerate','30','-i',V+id+'.png']
    if mp: c=['-ss',str(a),'-i',src]+png; f=f"[0:v]fps=30,tpad=stop=-1:stop_mode=clone,split[x][y];[x]{bg}[bg];[y]scale=-2:1080:flags=lanczos,crop=1080:1080:{'(iw-1080)*0.12' if id=='a' else '(iw-1080)/2'}:0,setsar=1[fg];"+ov
    else:
        k=src.split('/')[-1][:-4]; x=X.get(k,'(iw-1080)/2'); y='(ih-1080)*0.05' if k in('mou2','baghaei','ratcliffe','saddamtrial') else '(ih-1080)/2'
        z='1' if src=='tl' else (f"1.08-0.07*on/{n}" if i%2 else f"1+0.07*on/{n}")
        c=['-loop','1','-framerate','30','-i',im]+png
        f=f"[0]trim=end_frame=1,split[x][y];[x]{bg},loop=-1:1:0,fps=30[bg];[y]scale=1080:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1080:{x}:{y},scale=1620:1620,zoompan=z='{z}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/3':d={n}:s=1080x1080:fps=30,setsar=1[fg];"+ov
    subprocess.run(['ffmpeg','-y','-v','error']+c+['-filter_complex',f,'-map','[z]','-frames:v',str(n),'-r','30','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-an',V+id+'.mp4'],check=True)
ids=[s[0] for s in S]; only=sys.argv[1:]
subprocess.run(['node',V+'shot.cjs']+list(IM)+ids,check=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(seg,[i for i in range(len(S)) if not only or ids[i] in only]))
open(V+'l.txt','w').write(''.join(f"file '{i}.mp4'\n" for i in ids))
subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',V+'l.txt','-i',W+'why.mp4','-map','0:v','-map','1:a','-c','copy','-movflags','+faststart',W+'why-short.mp4'],check=True)
sel='+'.join(f"eq(n,{(fr[i]+fr[i+1])//2})" for i in range(len(S)))
subprocess.run(['ffmpeg','-y','-v','error','-i',W+'why-short.mp4','-vf',f"select='{sel}',scale=220:-2,tile=11x3",'-frames:v','1','-fps_mode','vfr',W+'vw.jpg'],check=True)
