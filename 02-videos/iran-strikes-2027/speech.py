
T=[(0.4,2.3,'شهروندان اسرائیل! کمی پیش،'),(2.3,9.7,'کشور اسرائیل همراه با ایالات متحده<br>عملیاتی مشترک، شدید و هدفمند را آغاز کرد'),(9.7,16.9,'تا به توانایی هسته‌ای و نظامی رژیم ایران<br>آسیبی جدی و بلندمدت بزند؛'),(16.9,22.3,'تلاش‌هایی که رژیم ایران<br>در ماه‌های اخیر دوباره سرعت داده است.'),(22.3,30.0,'در هفته‌های اخیر چند بار با رئیس‌جمهور آمریکا و<br>بزرگ‌ترین دوست اسرائیل، ترامپ، گفت‌وگو کردم.'),(30.0,36.1,'پس از ماه‌ها مذاکره، شریکان آمریکایی ما<br>به این نتیجه رسیدند'),(36.1,42.5,'که مسیر دیپلماسی با رژیم ایران،<br>در این مرحله، به پایان رسیده است.')]
def speech():
    D=42.5; x=css+'<style>.s{position:absolute;left:0;right:0;bottom:0;height:226px;background:#0a0d14;border-top:6px solid #c8202b;display:flex;align-items:center;justify-content:center;text-align:center;font-size:66px;line-height:1.35}</style>'
    for n,(a,b,t) in enumerate(T): open(W+f'b/s{n}.html','w').write(x+f'<div class=s><div>{t}</div></div>')
    open(W+'b/sn.html','w').write(css+'<div class=s style="position:absolute;right:0;top:48px;background:#c8202b;font-size:52px;padding:4px 30px">گادی آیزنکوت، نخست‌وزیر اسرائیل</div><div style="position:absolute;right:0;top:140px;background:#000b;font-size:34px;padding:4px 30px">بیانیهٔ بامداد ۲ ژانویه ۲۰۲۷ | منبع: دفتر نخست‌وزیر اسرائیل</div>')
    subprocess.run(['node',W+'shot.cjs']+[f's{n}' for n in range(len(T))]+['sn'],check=True)
    ins=[]; fc='[0:v]scale=1920:1080:flags=lanczos:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30,unsharp=5:5:0.5[v0]'
    for n,(a,b,t) in enumerate(T): ins+=['-i',W+f'b/s{n}.png']; fc+=f";[v{n}][{n+1}]overlay=enable='gte(t,{0 if n==0 else a})*lt(t,{b})'[v{n+1}]"
    m=len(T); ins+=['-i',W+'b/sn.png']; fc+=f";[v{m}][{m+1}]overlay[z];[0:a]aresample=48000,volume=-1dB,afade=t=in:d=0.03,afade=t=out:st={D-.3}:d=0.3[au]"
    subprocess.run(['ffmpeg','-y','-v','error','-t',str(D),'-i',W+'sp.mp4']+ins+['-filter_complex',fc,'-map','[z]','-map','[au]','-t',str(D),'-r','30','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-c:a','pcm_s16le','-ar','48000','-ac','2',W+'b/sp.mov'],check=True)
