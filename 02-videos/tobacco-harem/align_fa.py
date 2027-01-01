#!/usr/bin/env python3
"""align_fa.py audio.wav out.json : forced alignment of the Persian script, sentence by sentence order, using
hand-romanised words mapped to the closest English phones. Romanisation is one token per script word."""
import sys, os, json, re, wave, subprocess
from pocketsphinx import Decoder, get_model_path
R = """shaahe iiraan qalyaan khaast ammaa hamsarash qalyaan raa az jeloye uu bardaasht va mohkam be zamiin kuubiid
hiichkas jorat nadaasht baa naasereddiin_shaah iin kaar raa bekonad pas cheraa iin zan natarsiid
baraaye javaab baayad kamii be aqab bargardiim
saale hezaar va hashtsad va navad shaah qaraardaadii raa emzaa miikonad tanbaakuye iiraan az khariid taa foruush va saaderaat panjaah saal dar ekhtiyaare yek engeliisii qaraar miigiirad mardii be naame taalbot
sahme shaah che buud saalii paanzdah hezaar pond va yekchahaarome suud
ammaa aan ruuzhaa qalyaan dar khaane va qahvekhaane va baazaar buud haalaa keshaavarze iiraanii baayad mahsulash raa be yek sherkate khaarejii miiforuukht
shiiraaz eteraaz kard tabriiz be paa khaast baazaarhaa baste shod valii shaah kuutaah nayaamad
taa iinke dar desaambre hezaar va hashtsad va navad va yek hokmii dast be dast charkhiid be naame miirzaaye shiiraazii az shahre saamerraa
hokm kuutaah buud emruuz masrafe tanbaaku dar hokme jang baa emaam zamaan ast
naagahaan dokkaanhaa baste shod qalyaanhaa khaamuush shod va tahriim az diivaarhaaye kaakh ham gozasht
dar haramsaraa zanii buud be naame aniisoddole dokhtare yek chuupaan ke mahbuubtariin hamsare shaah shode buud
revaayat miikonand vaqtii qalyaan raa shekast shaah baa tajjob porsiid che kasii gofte haraam ast
uu javaab daad hamaan kasii ke maraa be to halaal kard
shaah sarash raa paayiin andaakht va diigar chiizii nagoft
ammaa biiruun az kaakh maajeraa khuuniin shod dar tehraan be ruuye mardom aatash goshuudand va chand nafar koshte shodand
saranjaam dar zhaanviyeye hezaar va hashtsad va navad va do shaah aqab neshast qaraardaad laqv shod ammaa iiraan baayad paansad hezaar pond qaraamat miidaad
shaah miitavaanest be yek keshvar dastuur bedahad ammaa aan ruuz dar khaaneye khodash hattaa yek qalyaan ham be dastash nadaadand"""
G = [("aa","AA"),("ii","IY"),("uu","UW"),("kh","HH"),("sh","SH"),("ch","CH"),("zh","ZH"),("a","AE"),("e","EH"),("o","OW"),("u","UW"),("i","IY"),("b","B"),("p","P"),("t","T"),("j","JH"),("d","D"),("r","R"),("z","Z"),("s","S"),("f","F"),("q","G"),("k","K"),("g","G"),("l","L"),("m","M"),("n","N"),("v","V"),("h","HH"),("y","Y")]
def ph(w):
    o=[]; w=w.replace('_','')
    while w:
        for g,p in G:
            if w.startswith(g):
                if not(o and o[-1]==p): o.append(p)
                w=w[len(g):]; break
        else: raise SystemExit('bad '+w)
    return ' '.join(o)
here=os.path.dirname(os.path.abspath(__file__))
fa=[l.split() for l in open(here+'/script_spoken.txt',encoding='utf8') if l.strip()]
fl=[w for l in fa for w in l]; ro=R.split()
if len(fl)!=len(ro):
    print('COUNT',len(fl),len(ro)); 
    for i,(a,b) in enumerate(zip(fl,ro)): print(a,b,end=' | ')
    sys.exit(1)
mp=get_model_path()
d=Decoder(hmm=mp+'/en-us/en-us',lm=mp+'/en-us/en-us.lm.bin',dict=mp+'/en-us/cmudict-en-us.dict',samprate=16000,loglevel='FATAL',beam=1e-80,wbeam=1e-60,pbeam=1e-80)
ids={}
for w in ro:
    if w not in ids: ids[w]='fa'+str(len(ids))+'x'; d.add_word(ids[w],ph(w),False)
d.add_word('fazz','SIL',True)
tmp='/tmp/claude-0/s/661580899004/scratchpad/al16.wav'
subprocess.run(['ffmpeg','-y','-v','error','-i',sys.argv[1],'-ar','16000','-ac','1',tmp],check=True)
raw=wave.open(tmp).readframes(10**9)
d.set_align_text(' '.join(ids[w] for w in ro)); d.start_utt(); d.process_raw(raw,full_utt=True); d.end_utt()
segs=[s for s in d.seg() if s.word.startswith('fa') and s.word!='fazz']
print(len(segs),len(ro)); assert len(segs)==len(ro)
json.dump([{'word':a,'start':round(s.start_frame/100,2),'end':round((s.end_frame+1)/100,2)} for a,s in zip(fl,segs)],open(sys.argv[2],'w'),ensure_ascii=False,indent=0)
i=0
for l in fa:
    print(f'{segs[i].start_frame/100:7.2f}',' '.join(f"{w}@{segs[i+k].start_frame/100:.1f}" for k,w in enumerate(l))); i+=len(l)
