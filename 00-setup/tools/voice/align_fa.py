#!/usr/bin/env python3
"""align_fa.py <video dir> audio.wav out.json : forced alignment of the Persian script, sentence by sentence order, using
hand-romanised words mapped to the closest English phones. Romanisation is one token per script word."""
import tempfile, sys, os, json, re, wave, subprocess
from pocketsphinx import Decoder, get_model_path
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
here=sys.argv.pop(1)
fa=[l.split() for l in open(here+'/script_spoken.txt',encoding='utf8') if l.strip()]
fl=[w for l in fa for w in l]; ro=open(here+'/romanised.txt').read().split()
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
tmp=os.path.join(tempfile.gettempdir(),'al16.wav')
subprocess.run(['ffmpeg','-y','-v','error','-i',sys.argv[1],'-ar','16000','-ac','1',tmp],check=True)
raw=wave.open(tmp).readframes(10**9)
d.set_align_text(' '.join(ids[w] for w in ro)); d.start_utt(); d.process_raw(raw,full_utt=True); d.end_utt()
segs=[s for s in d.seg() if s.word.startswith('fa') and s.word!='fazz']
print(len(segs),len(ro)); assert len(segs)==len(ro)
json.dump([{'word':a,'start':round(s.start_frame/100,2),'end':round((s.end_frame+1)/100,2)} for a,s in zip(fl,segs)],open(sys.argv[2],'w'),ensure_ascii=False,indent=0)
i=0
for l in fa:
    print(f'{segs[i].start_frame/100:7.2f}',' '.join(f"{w}@{segs[i+k].start_frame/100:.1f}" for k,w in enumerate(l))); i+=len(l)
