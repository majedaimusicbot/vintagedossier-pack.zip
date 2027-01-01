#!/usr/bin/env python3
"""Fit the trimmed voice to the requested 45 s: cap pauses at 0.18 s, then a small pitch-preserving tempo change."""
import re,subprocess,os
V=os.path.dirname(os.path.abspath(__file__))+'/vo/'; TEMPO=1.06; KEEP=.18
src=V+'voiceover-trimmed.wav'
o=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',src,'-af','silencedetect=n=-38dB:d=0.2','-f','null','-'],capture_output=True,text=True).stderr
a=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)]; b=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
cut='+'.join(f'between(t,{s+KEEP/2:.3f},{e-KEEP/2:.3f})' for s,e in zip(a,b))
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af',f"asetnsamples=120,aselect='not({cut})',asetpts=N/SR/TB,atempo={TEMPO}",V+'voice45.wav'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',V+'voice45.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ar','48000',V+'voice-level.wav'],check=True)
