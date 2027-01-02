import re,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
src=open('/tmp/claude-0/s/661580899004/scratchpad/nj/build4.py').read()
exec(src[:src.index('def html():')]); sp=open(W+'speech.py').read(); exec(sp[:sp.index('def speech')])
V=W+'vb/'; css=css.replace('width:1920px;height:1080px','width:1080px;height:1920px')
css+='<style>.h{position:absolute;left:60px;right:60px;top:130px;height:290px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:14px}.kk{font-size:50px;background:#111c;padding:2px 24px}.bb{font-size:84px;line-height:1.22;background:#c8202b;padding:4px 30px;max-width:900px}.tt{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;top:1536px;font-size:34px;color:#fff;background:#000b;padding:4px 20px}.s{position:absolute;left:0;right:0;top:1296px;height:236px;background:#0a0d14;border-top:6px solid #c8202b;display:flex;align-items:center;justify-content:center;text-align:center;font-size:54px;line-height:1.35}</style>'
jobs=[]
def page(n,body): open(V+n+'.html','w').write(css+body); jobs.append(n)
for i,s,_,_,k,b,t,_ in G:
    if s=='map':
        page(i,'<div class=h><div class=kk>به گزارش رسانه‌های ایران</div><div class=bb>انفجار در شهرهای ایران</div></div><div style="position:absolute;left:0;top:440px;width:1080px;height:1080px;overflow:hidden">'+mapsvg().replace('<svg width="1920" height="1080" style="','<svg width="1080" height="1080" viewBox="440 10 1070 1070" style="')+'</div><div class=tt style="font-size:42px">هلال احمر: بیش از ۲۷ استان</div>')
    else: page(i,f'<div class=h><div class=kk>{k}</div><div class=bb>{b.replace('کشته، ','کشته<br>')}</div></div><div class=tt>{t}</div>')
for n,(a,b,t) in enumerate(T): page(f's{n}',f'<div class=s><div>{t}</div></div>')
page('sn','<div class=h><div class=bb style="font-size:72px">گادی آیزنکوت</div><div class=kk>نخست‌وزیر اسرائیل</div></div><div class=tt style="top:1552px">بیانیهٔ بامداد ۲ ژانویه ۲۰۲۷ | منبع: دفتر نخست‌وزیر اسرائیل</div>')
open(V+'shot.cjs','w').write("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all(process.argv.slice(2).map(async i=>{const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://%s'+i+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:'%s'+i+'.png',omitBackground:true});await p.close()}));await b.close()})()"%(V,V))
subprocess.run(['node',V+'shot.cjs']+jobs,check=True)
def frame(x): # square picture on its own blurred backdrop
    return f"{x},split[x][y];[x]scale=270:480:force_original_aspect_ratio=increase,crop=270:480,gblur=10,eq=brightness=-0.25:saturation=0.8,scale=1080:1920,setsar=1[bg];[y]scale=1080:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1080"
def seg(g):
    i,s,a,d=g[:4]; end=['-frames:v',str(round(d*30)),'-an','-r','30','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',V+i+'.mp4']
    if i=='sp':
        ins=['-i',W+'sp.mp4']; fc=frame('[0:v]fps=30')+',unsharp=5:5:0.5,setsar=1[fg];[bg][fg]overlay=0:440[v0]'
        for n,(x,y,_) in enumerate(T): ins+=['-i',V+f's{n}.png']; fc+=f";[v{n}][{n+1}]overlay=enable='gte(t,{0 if n==0 else x})*lt(t,{y})'[v{n+1}]"
        ins+=['-i',V+'sn.png']; fc+=f";[v{len(T)}][{len(T)+1}]overlay[z]"
    elif s=='map': ins=['-f','lavfi','-i','color=0x0b1016:s=1080x1920:r=30','-i',V+i+'.png']; fc='[0][1]overlay[z]'
    else:
        ins=(['-loop','1','-framerate','30','-i',P+s] if s.endswith('jpg') else ['-ss',str(a),'-i',W+s])+['-i',V+i+'.png']
        z=f":(iw-1080)/2:{'0' if s=='mojtaba.jpg' else '(ih-1080)/2'}" if s.endswith('jpg') else ''
        fc=frame('[0:v]fps=30')+z+(f",scale=1620:1620,zoompan=z='1+0.07*on/{d*30}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/3':d=1:s=1080x1080:fps=30" if z else '')+',setsar=1[fg];[bg][fg]overlay=0:440[v];[v][1]overlay[z]'
    subprocess.run(['ffmpeg','-y','-v','error']+ins+['-filter_complex',fc,'-map','[z]']+end,check=True)
L=[]
for g in G: L.append(g); L+= [('sp','sp',0,42.5)] if g[0]=='x' else []
with ThreadPoolExecutor(4) as ex: list(ex.map(seg,L))
open(V+'l.txt','w').write(''.join(f"file '{g[0]}.mp4'\n" for g in L))
subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',V+'l.txt','-i',W+'final3.mp4','-map','0:v','-map','1:a','-c','copy','-movflags','+faststart',W+'iran-strikes-short.mp4'],check=True)
