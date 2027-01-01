#!/usr/bin/env python3
"""Turns beats.py + word timings into timeline.json (pictures and sound effects share the same times). Prints problems."""
import json, re, os, sys
from PIL import Image
import beats as BT
H = os.path.dirname(os.path.abspath(__file__)); R = H + '/../../../../..'; PUB = H + '/../../../public/iranisrael'
W = json.load(open(R + '/02-videos/iran-israel/vo/words.json')); DUR = 1530.0
N = lambda s: re.sub(r'[^\w]', '', s.replace('\u200c', '').replace('أ', 'ا').replace('ۀ', 'ه').replace('ٔ', '').replace('ّ', '').replace('ي', 'ی')).lower()
WN = [N(w['w']) for w in W]; prob = []
def find(ph, i0, i1=None):
    q = [x for x in (N(p) for p in ph.split()) if x]; i1 = i1 or len(WN)
    for i in range(i0, i1):
        if all(i + k < len(WN) and (WN[i + k] == x or (k == len(q) - 1 and WN[i + k].startswith(x))) for k, x in enumerate(q)): return i
    return None
BE, CH = [], []; cur = 0
def b(anchor, **kw):
    global cur
    i = find(anchor, cur); 
    if i is None: prob.append('ANCHOR ' + anchor); return
    if i - cur > 60: prob.append(f'far jump {i-cur} at {anchor}')
    BE.append(dict(wi=i, a=W[i]['s'], kw=kw, name=anchor)); cur = i + 1
def chapter(anchor, text):
    i = find(anchor, cur); CH.append(dict(t=W[i]['s'] + 0.3, text=text)) if i is not None else prob.append('CHAP ' + anchor)
BT.beats(b, chapter); BE[0]['a'] = 0.0
LEAD = 0.12
for k, q in enumerate(BE): q['a'] = max(0, q['a'] - LEAD) if k else 0
for k, q in enumerate(BE): q['b'] = BE[k + 1]['a'] if k + 1 < len(BE) else DUR; q['wj'] = BE[k + 1]['wi'] if k + 1 < len(BE) else len(W)
SFX, EV, OUT, MISS, FL, SH = [], {}, [], [], [], []
sfx = lambda n, t, g, **k: SFX.append(dict(name=n, t=round(max(0, t), 3), gain=g, **k))
def key(name, t, cps, text): EV[f'{name}{len(EV)}'] = dict(kind='type', text=text, t=round(t, 3), cps=cps)
CLIPS = json.load(open(PUB + '/clips.json')) if os.path.exists(PUB + '/clips.json') else {}
# dim real footage/photos behind shots that are text only: beat anchor -> (media, small label)
BG = {
 'در یک روز دوست رفت': ('armed79', 'تهران، بهمن ۱۳۵۷'), 'اما یک لحظه صبر': ('c:shah59', 'تهران، ۱۹۵۹'), 'چه شد که به اینجا': ('batyam', 'بت‌یام، ۲۰۲۵'), 'برای جواب باید': ('unga47', 'سازمان ملل، ۱۹۴۷'),
 'سال هزار و نهصد و چهل و هفت': ('c:jaffa33', 'بیت‌المقدس، ۱۹۳۳'), 'پس آیا دشمنی': ('kashpray', 'تهران، ۱۳۲۷'), 'چون دو سال بعد': ('c:teh44', 'تهران، دههٔ ۱۹۴۰'), 'و دولت آرام': ('c:teh44', 'تهران، دههٔ ۱۹۴۰'), 'و قدرت شاه بیشتر': ('c:shah59', 'تهران، ۱۹۵۹'),
 'ایران سال‌هاست اسرائیل': ('shah73', 'محمدرضا شاه'), 'یک جمله یک سفارت': ('c:nascrowd', 'مصر، ۱۹۵۶'), 'اما سؤال مهم‌تر': ('c:crowd', 'ایران، حدود ۱۹۶۰'), 'ایران هم نگرانی‌های': ('iraq58', 'بغداد، ۱۹۵۸'),
 'باورش سخت است': ('dimona', 'دیمونا، ۱۹۶۰'), 'نوزدهم مه': ('c:shah59', 'تهران، ۱۹۵۹'), 'برای خیلی‌ها این فقط': ('c:shah59', 'تهران، ۱۹۵۹'), 'ساواک هم آن‌ها': ('kh15', 'خرداد ۱۳۴۲'), 'این همان پانزده خرداد': ('kh15', 'خرداد ۱۳۴۲'), 'سال بعد دوباره': ('khom64', 'قم، ۱۹۶۴'),
 'اینجا ریشهٔ اول': ('khomturk', 'خمینی در تبعید'), 'دوستان شاه هم': ('massdemo', 'تظاهرات پیش از انقلاب'), 'کشوری که اجدادشان': ('c:perse', 'تخت جمشید، حدود ۱۹۶۰'), 'جامعه‌ای کوچک‌تر': ('c:fount', 'ایران، حدود ۱۹۶۰'), 'پس جواب سؤال ما': ('rev79', 'انقلاب ۱۳۵۷'), 'چون حالا می‌رسیم': ('f14', 'اف-۱۴‌های ایران'),
 'هواپیما بدون قطعه': ('f5iran', 'اف-۵ ایران'), 'چه کسی قطعهٔ': ('f14', 'اف-۱۴‌های ایران'), 'چرا حساب اسرائیل': ('saddam', 'صدام حسین'), 'بعضی هم در اسرائیل': ('begin82', 'مناخم بگین، نخست‌وزیر اسرائیل، ۱۹۸۲'), 'آن‌ها به گروه‌های': ('leb82', 'صور، لبنان، ۱۹۸۲'),
 'بیست و نه نفر': ('baemb', 'بوئنوس آیرس'), 'حالا برسیم به': ('hwytank', 'کویت، ۱۹۹۱'), 'سال هزار و نهصد و نود و یک': ('hwy', 'کویت، ۱۹۹۱'), 'و خود رابین را': ('rabinlast', 'تل‌آویو، ۴ نوامبر ۱۹۹۵'), 'واقعیت احتمالاً': ('natanz', 'نطنز، ۲۰۰۶'), 'برنامهٔ اتمی ایران را': ('shah73', 'محمدرضا شاه'),
 'ایران گفت برنامهٔ': ('natanz', 'نطنز، ۲۰۰۶'), 'اسرائیل گفت باور': ('dimona', 'دیمونا، ۱۹۶۰'), 'بر سر ترجمه‌اش': ('ahmad07', 'احمدی‌نژاد، ۲۰۰۷'), 'از اینجا جنگ در': ('tehran', 'تهران'), 'یک سلاح بدون': ('natanz', 'نطنز، ۲۰۰۶'), 'بعد در خیابان‌های': ('tehran', 'تهران'),
 'هنوز هم هیچ‌کدام': ('missdeath', 'موشک ایرانی، اصفهان، ۲۰۲۳'), 'اما دیوار ترس': ('missdeath', 'موشک ایرانی، اصفهان، ۲۰۲۳'), 'دهه‌ها این جنگ': ('tehran', 'تهران'), 'خیلی‌ها گفتند': ('t2025b', 'تهران، ۲۰۲۵'), 'قیمت سوخت در': ('hormuz', 'کنار تنگهٔ هرمز، عمان'), 'یک گروه حقوق بشری': ('minab', 'میناب، ۲۰۲۶'),
 'برگردیم به سؤال': ('c:jaffa33', 'بیت‌المقدس، ۱۹۳۳'), 'اما تاریخ هیچ‌وقت': ('c:arab33', 'فلسطین، ۱۹۳۳'), 'هر کدام ترس': ('t2025a', 'تهران، ۲۰۲۵'), 'اما یک چیز را': ('c:shah59', 'تهران، ۱۹۵۹'), 'دیوارها همان': ('ashura78', 'تهران، ۱۳۵۷'), 'و شاید همین': ('c:perse', 'تخت جمشید، حدود ۱۹۶۰'),
}
x = y = 0; seq = [(1, 0), (0, 1), (1, 0), (0, -1)]
COL = {'r': 1}
for k, q in enumerate(BE):
    kw = q['kw']; A, Bd = q['a'], q['b']; nm = q['name']
    def T(p, default=None):
        if p is None: return (A if default is None else default)
        if p.startswith('@'): return A + float(p[1:])
        m = re.search(r'\+(-?[\d.]+)$', p); o = float(m[1]) if m else 0; p2 = p[:m.start()] if m else p
        i = find(p2, q['wi'], q['wj'])
        if i is None: prob.append(f'PHRASE "{p2}" in beat "{nm}"'); return A
        return max(A, W[i]['s'] - 0.05) + o
    dx, dy = seq[k % 4]; x += dx * 2900 if k else 0; y += dy * 1900 if k else 0
    o = dict(i=k, a=round(A, 3), b=round(Bd, 3), x=x, y=y, type='b')
    its = [it for it in kw.get('it', []) ]; P = []
    for (kk, cap, ph) in its:
        t = T(ph)
        if kk.startswith('c:'):
            c = CLIPS.get(kk[2:]); 
            if not c: MISS.append(kk); continue
            P.append(dict(clip=kk[2:], n=c['n'], a=c['a'], t=t, cap=cap))
        else:
            f = f'{PUB}/{kk}.jpg'
            if not os.path.exists(f): MISS.append(kk); continue
            w, h = Image.open(f).size; P.append(dict(src=kk + '.jpg', a=round(w / h, 4), t=t, cap=cap, px=w))
    side = kw.get('side') or []; tx = kw.get('tx') or []; topband = any(l[2].get('y', 0) <= -400 for l in tx)
    first = min([p['t'] for p in P], default=A)
    if P: 
        j = min(range(len(P)), key=lambda i: P[i]['t']); P[j]['t'] = max(0, A - 0.28) if P[j]['t'] - A < 1.3 or not (side or tx or kw.get('pp')) else P[j]['t']
    n = len(P); cy = 70 if topband else 0
    for i, p in enumerate(P):
        if side or kw.get('left'): mw, mh, px, py = 830, 760, (440 if not kw.get('left') else -460), 0
        elif n == 1: mw, mh, px, py = 1480, (735 if topband else 850), 0, cy
        elif n == 2: mw, mh, px, py = 840, 660 if topband else 690, (450, -450)[i], cy + (-22, 22)[i]
        else: mw, mh, px, py = 560, 560, (610, 0, -610)[i], cy
        w = min(mw, mh * p['a']); p.pop('px', 0)
        fr = [(0, -170, 9), (260, -40, -8), (-260, 30, 10), (0, 190, -9)][(k + i) % 4]
        p.update(w=round(w), x=px, y=py - 12, r=[-1.6, 1.3, -0.9, 1.8][(k * 3 + i) % 4], t=round(p['t'], 3)); p['from'] = list(fr)
        sfx('paper', p['t'] + 0.02, -17); sfx('pin', p['t'] + 0.3, -20)
        if 'clip' in p: sfx('projector', p['t'] + 0.3, -36)
    if P: o['items'] = P
    elif nm in BG and not any(z in kw for z in ('dr', 'mp', 'pp')):
        kk, cap = BG[nm]; c = CLIPS.get(kk[2:]) if kk.startswith('c:') else None
        if c: o['bg'] = dict(clip=kk[2:], n=c['n'], cap=cap)
        elif os.path.exists(f'{PUB}/{kk}.jpg'): w, h = Image.open(f'{PUB}/{kk}.jpg').size; o['bg'] = dict(src=kk + '.jpg', cap=cap, tall=h > w * 1.02)
        else: MISS.append(kk)
    L = []
    if side:
        cx = -450 if P else 0; m = len(side); wid = 900 if P else 1650; gap = 200 if m <= 3 else 165
        for i, (txt, ph) in enumerate(side):
            txt = txt.replace('…', '')
            big = i == (1 if m == 3 and len(side[0][0]) < 16 and False else 0); sz = min(150 if i == 0 else 92, wid / (0.47 * len(txt)))
            t = T(ph); red = i > 0
            L.append(dict(text=txt, t=round(t, 3), cps=24, x=cx, y=round((i - (m - 1) / 2) * gap), size=round(sz), **({'red': True} if red else {}))); key('s', t, 24, txt)
    for txt, ph, op in tx:
        t = T(ph); sz = op.get('size', 90)
        if txt == '': continue
        txt = txt.replace('…', ''); lim = 1720 / (0.46 * len(txt)); sz = min(sz, lim); d = dict(text=txt, t=round(t, 3), cps=op.get('cps', 26), x=op.get('x', 0), y=op['y'], size=round(sz))
        if op.get('red') or op.get('color') == 'r': d['red'] = True
        if op.get('tape'): d['tape'] = True
        if op.get('big') is False: d['big'] = False
        L.append(d); key('x', t, 26, txt)
        if op.get('color') == 'r': sfx('boom', t, -19)
    if kw.get('tag'): L.append(dict(text=kw['tag'], t=round(A + 0.3, 3), cps=60, x={'building': -760, 'cargo': -740, 'pitch': 0}.get(kw.get('dr', [''])[0], 730), y=475, size=34, tape=True, big=False))
    if L: o['lines'] = L
    if 'yr' in kw:
        fr, to, ph, sub, sp = kw['yr']; t = T(ph) if k else 0; span = Bd - t; t2 = t + min(1.5, max(0.8, span * 0.4)); steps = abs(to - fr)
        o['year'] = {'from': fr, 'to': to, 't': round(t, 3), 't2': round(t2, 3), 'sub': sub, 'ts': round(max(t2, T(sp)), 3), 'ss': round(min(84, 1650 / (0.5 * len(sub))))}
        EV[f'y{k}'] = dict(kind='roll', **{'from': 0, 'to': min(steps, 40)}, t=round(t, 3), t2=round(t2, 3)); sfx('boom', t2, -17)
    if 'dr' in kw:
        d, ts, te = kw['dr']; ts = [round(T(v), 3) for v in ts]; o.update(draw=d, t=ts, text=te)
        if not te: o.pop('text')
        if d == 'duo': o['t'] = ts + [round(A + 0.25, 3)]
        for i, v in enumerate(ts):
            if v > Bd: continue
            g = {'building': ['whip', 'string', 'carriage'], 'vote': ['paper', 'stamp', 'stamp', 'stamp'], 'trident': ['boom', 'stamp', 'stamp', 'stamp'], 'rocket': ['pen', 'pin'], 'cargo': ['carriage'] * 3, 'centrifuge': ['tick', 'burst'], 'archive': ['whip'], 'line': ['stamp'] * 5, 'duo': ['whip', 'whip'], 'jet': ['plane'], 'code': ['beep'], 'night': ['boom'], 'pitch': ['boom'] * 4}[d]
            if i < len(g): sfx(g[i], v, -22 if g[i] in ('plane', 'burst') else -18)
        if d == 'code': [sfx('beep', ts[0] + j * 0.22, -24) for j in range(1, 7)]
        if d == 'night': [sfx('burst', ts[0] + 1 + j * 0.47, -21) for j in range(8)]
        if d == 'archive': [sfx('paper', ts[0] + j * 0.3, -19) for j in range(1, 8)]
    if 'pp' in kw:
        ti, ph, rows = kw['pp']; t = min(T(ph), A + 0.25); hh = 300 + 165 * len(rows); wid = 1180 if not kw.get('px') else 860
        o['paper'] = dict(x=kw.get('px', 0), y=10, w=wid, h=min(860, hh), t=round(t, 3), title=ti, rows=[dict(text=r[0], t=round(T(r[1]), 3), **({'red': True} if len(r) > 2 else {})) for r in rows])
        sfx('paper', t, -15); [sfx('pen', r['t'], -19) for r in o['paper']['rows']]
    if 'mp' in kw:
        m = kw['mp']; M = dict(base=m['base'], views=[dict(t=A, lon=m['views'][0][0], lat=m['views'][0][1], z=m['views'][0][2])] + [dict(t=round(T(v[0]), 3), lon=v[1], lat=v[2], z=v[3]) for v in m['views'][1:]])
        M['focus'] = [dict(names=f[0], rgb=f[1], t=round(T(f[2]), 3), **({'t2': round(T(f[3]), 3)} if len(f) > 3 else {})) for f in m.get('focus', [])]
        M['routes'] = [dict(pts=r[0], t=round(T(r[1]), 3), dur=r[2], **r[3]) for r in m.get('routes', [])]; [sfx('string', r['t'], -18) for r in M['routes']]
        M['missiles'] = [dict(a=r[0], b=r[1], t=round(T(r[2]), 3), t2=round(T(r[2]) + r[3], 3), **r[4]) for r in m.get('missiles', [])]; [(sfx('whip', r['t'], -22), sfx('burst', r['t2'], -19)) for r in M['missiles']]
        M['planes'] = [dict(a=r[0], b=r[1], t=round(T(r[2]), 3), t2=round(T(r[2]) + r[3], 3)) for r in m.get('planes', [])]; [sfx('plane', r['t'], -24) for r in M['planes'][:1]]
        M['bursts'] = [dict(p=r[0], t=round(T(r[1]), 3), **r[2]) for r in m.get('bursts', [])]; [sfx('burst', r['t'], -15) for r in M['bursts']]; SH += [r['t'] for r in M['bursts'][:1]]
        M['marks'] = [dict(p=r[0], text=r[1], t=round(T(r[2]), 3), **{kk: (round(T(v), 3) if kk == 't2' else v) for kk, v in r[3].items()}) for r in m.get('marks', [])]; [sfx('pin', r['t'], -17) for r in M['marks']]
        sh = json.load(open(f'{PUB}/{m["base"]}.json'))['shapes']; [prob.append(f'no shape {n} in {m["base"]}') for f in M['focus'] for n in f['names'] if n not in sh]
        o['map'] = M
    if 'stamp' in kw:
        o['stamps'] = [dict(text=s[0], t=round(T(s[1]), 3), **s[2]) for s in kw['stamp']]; [sfx('stamp', s['t'], -14) for s in o['stamps']]; SH += [s['t'] for s in o['stamps'][:1]]
    if k: sfx('whip', A - 0.3, -25)
    if not any(z in o for z in ('items', 'lines', 'year', 'draw', 'paper', 'map')): prob.append('EMPTY ' + nm)
    OUT.append(o)
[prob.append('BG? ' + k) for k in BG if k not in [q['name'] for q in BE]]
for c in CH[1:] + [dict(t=CH[0]['t'])]: FL.append(round(c['t'] - 0.45, 3)); sfx('flash', c['t'] - 0.45, -18); sfx('boom', c['t'] - 0.3, -15)
json.dump(dict(duration=DUR, beats=OUT, chapters=[dict(t=round(c['t'], 3), text=c['text']) for c in CH], flashes=FL, shakes=sorted(SH), ev=EV, sfx=SFX), open(H + '/timeline.json', 'w'), ensure_ascii=False)
ln = [o['b'] - o['a'] for o in OUT]; print(len(OUT), 'beats, mean', round(sum(ln) / len(ln), 2), 's; over 13 s:', [(BE[i]['name'], round(v, 1)) for i, v in enumerate(ln) if v > 13], '; under 1.8 s:', [(BE[i]['name'], round(v, 1)) for i, v in enumerate(ln) if v < 1.8])
print('problems', len(prob)); print('\n'.join(prob)); print('missing media', len(set(MISS)), sorted(set(MISS)))
late = [(BE[o['i']]['name'], l['text']) for o in OUT for l in o.get('lines', []) + o.get('stamps', []) + o.get('items', []) if l['t'] > o['b'] - 0.7]; print('late', late)
