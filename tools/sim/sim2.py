# How LeadNavora AI helps a real estate consultant: original low-poly 3D explainer.
import sys, math, random, numpy as np
from multiprocessing import Pool
from PIL import Image, ImageDraw
sys.path.insert(0, '/home/user/sim')
from engine import *

W, H, FPS, DUR = 1280, 720, 30, 34.0
GOLD = (201, 164, 92); RED = (224, 84, 70); GREEN = (60, 200, 120); AMBER = (232, 170, 60); BLUE = (80, 150, 220)
rnd = random.Random(11)
HOMES = [(-10, -32), (-34, -28), (-56, -36), (14, -30), (36, -38), (58, -28), (-24, -52), (24, -54), (48, -56), (-46, -56)]
PRIYA = HOMES[0]
OFFICE = (40, 30); HUB = (40, 30, 22)
TOWERS = [(-62, 32), (-40, 40), (-18, 32)]
CITY = [(rnd.uniform(-260, 260), rnd.uniform(70, 260), rnd.uniform(10, 24), rnd.uniform(10, 24), rnd.uniform(8, 40)) for _ in range(40)]
TREES = [(rnd.uniform(-90, 90), rnd.choice([rnd.uniform(-75, -62), rnd.uniform(-20, -12)]), rnd.uniform(0.8, 1.2)) for _ in range(28)]

def arc(a, b, k, hgt=18):
    k = ease(k)
    return tuple(lerp(a[i], b[i], k) for i in range(3))[:2] + (lerp(a[2], b[2], k) + 4 * hgt * k * (1 - k),)

def cube(s, p, col, size=2.2, em=0.9):
    x, y, z = p; h = size / 2
    s.box(x - h, y - h, z - h, x + h, y + h, z + h, col, emissive=em)

PILE = [(HOMES[i % len(HOMES)], 0.15 + i * 0.32) for i in range(14)]  # red enquiries before
SORT = [(HOMES[(i * 3 + 1) % len(HOMES)], 20.4 + i * 0.35, ['h', 'w', 'c', 'w', 'h', 'c', 'w', 'h', 'w', 'c'][i]) for i in range(10)]

def build(t):
    s = Scene()
    s.box(-700, -700, -0.2, 700, 700, 0, (118, 152, 98), layer=0)
    for x, y, w, d, hgt in CITY: s.box(x, y, 0, x + w, y + d, hgt, (196, 190, 182))
    s.box(-120, -6, 0, 120, 6, 0.06, (70, 72, 78), layer=1)
    s.box(-4, -70, 0, 4, 60, 0.07, (70, 72, 78), layer=1)
    for x in range(-116, 120, 10): s.box(x, -0.3, 0.07, x + 4, 0.3, 0.09, (230, 230, 220), layer=1)
    s.box(-76, 18, 0, -6, 56, 0.08, (214, 208, 196), layer=1)
    # project towers
    for cx, cy in TOWERS:
        for fl in range(14):
            z0 = fl * 3.2
            s.box(cx - 6.6, cy - 6.6, z0, cx + 6.6, cy + 6.6, z0 + 0.5, (236, 233, 226))
            s.box(cx - 6, cy - 6, z0 + 0.5, cx + 6, cy + 6, z0 + 3.2, (112, 146, 168))
        s.box(cx - 5, cy - 5, 44.8, cx + 5, cy + 5, 47.4, GOLD)
    # consultant office
    ox, oy = OFFICE
    s.box(ox - 10, oy - 7, 0, ox + 10, oy + 7, 0.6, (236, 233, 226))
    s.box(ox - 9, oy - 6, 0.6, ox + 9, oy + 6, 14, (120, 150, 170))
    s.box(ox - 10, oy - 7, 14, ox + 10, oy + 7, 15, (236, 233, 226))
    s.box(ox - 4, oy - 7.4, 10, ox + 4, oy - 7.0, 12.5, (30, 30, 36))
    # homes
    for i, (hx, hy) in enumerate(HOMES):
        col = (238, 228, 212) if i else (246, 236, 214)
        s.box(hx - 4, hy - 3.5, 0, hx + 4, hy + 3.5, 4.5, col, top=(170, 90, 70))
        s.box(hx - 1, hy - 3.7, 0, hx + 1, hy - 3.5, 2.6, (110, 80, 60))
    hl = ease(seg(t, 9.0, 9.6)) * (1 - ease(seg(t, 30.0, 31.0)))
    if hl > 0:
        px, py = PRIYA
        for (a, b) in ((-6, -5.5), ):
            s.box(px - 6, py - 5.5, 0.07, px + 6, py - 5, 0.2, GOLD, layer=1); s.box(px - 6, py + 5, 0.07, px + 6, py + 5.5, 0.2, GOLD, layer=1)
            s.box(px - 6, py - 5.5, 0.07, px - 5.5, py + 5.5, 0.2, GOLD, layer=1); s.box(px + 5.5, py - 5.5, 0.07, px + 6, py + 5.5, 0.2, GOLD, layer=1)
    for x, y, sc in TREES:
        s.box(x - 0.3, y - 0.3, 0, x + 0.3, y + 0.3, 1.5 * sc, (110, 80, 55))
        s.prism(x, y, 1.2 * sc, 2.2 * sc, 5.2 * sc, (72, 128, 72), n=7, apex=True)
    # before: red enquiries pile on the office roof
    absorb = ease(seg(t, 6.2, 8.2))
    for j, (home, t0) in enumerate(PILE):
        k = seg(t, t0, t0 + 1.4)
        if k <= 0: continue
        start = (home[0], home[1], 5.5)
        rest = (ox - 7 + (j % 6) * 2.6, oy - 3 + (j // 6) * 2.6, 16.2 + (j % 2) * 0.2)
        p = arc(start, rest, k)
        if absorb > 0: p = arc(rest, HUB, absorb, 4)
        if absorb < 1: cube(s, p, mix(RED, GOLD, absorb), 2.0, 0.5)
    # hub
    on = ease_out(seg(t, 5.6, 6.8))
    if on > 0:
        rot = t * 40
        for i in range(8):
            a = math.radians(rot + i * 45)
            x = ox + 5 * on * math.cos(a); y = oy + 5 * on * math.sin(a)
            s.box(x - 0.9, y - 0.9, 15 + 4 * on, x + 0.9, y + 0.9, 16.4 + 4 * on, GOLD, emissive=0.6)
        flash = 1.0 if 11.8 < t < 12.6 else 0.0
        s.prism(ox, oy, 15, 1.6 * on, 9 * on, mix(GOLD, (255, 240, 200), flash), n=8, emissive=0.7 + 0.8 * flash)
    # Priya's enquiry
    k = seg(t, 9.4, 11.6)
    if 0 < k < 1: cube(s, arc((PRIYA[0], PRIYA[1], 5.5), HUB, k, 26), GOLD)
    k = seg(t, 15.0, 17.0)
    if 0 < k < 1: cube(s, arc(HUB, (PRIYA[0], PRIYA[1], 5.5), k, 26), GREEN)
    k = seg(t, 15.6, 16.8)
    if 0 < k < 1: cube(s, arc(HUB, (ox, oy - 7, 11), k, 6), RED)
    # sorting into the call list board
    bx, by = 66, 18
    s.box(bx - 1, by - 8, 0, bx + 1, by + 8, 0.4, (60, 62, 70))
    counts = {'h': 0, 'w': 0, 'c': 0}
    col = {'h': RED, 'w': AMBER, 'c': BLUE}; lane = {'h': -5, 'w': 0, 'c': 5}
    board = ease_out(seg(t, 19.8, 20.6))
    if board > 0:
        s.box(bx - 0.6, by - 8, 0.4, bx + 0.6, by + 8, 0.4 + 12 * board, (28, 30, 36))
    for home, t0, kind in SORT:
        k = seg(t, t0, t0 + 1.6)
        if k <= 0: continue
        n = counts[kind]; counts[kind] += 1
        mid = HUB
        dest = (bx - 2.2, by + lane[kind], 2 + n * 2.4)
        if k < 0.5: p = arc((home[0], home[1], 5.5), mid, k * 2, 20)
        else: p = arc(mid, dest, (k - 0.5) * 2, 8)
        cube(s, p, col[kind] if k > 0.5 else GOLD, 2.0, 0.7)
    # car to the site visit
    k = seg(t, 26.2, 30.0)
    if k > 0:
        path = [(PRIYA[0], PRIYA[1] + 5), (PRIYA[0], -3), (-40, -3), (-40, 22)]
        segs = [math.dist(path[i], path[i + 1]) for i in range(3)]; tot = sum(segs)
        dd = ease(k) * tot; i = 0
        while i < 2 and dd > segs[i]: dd -= segs[i]; i += 1
        a, b = path[i], path[i + 1]; f = min(1, dd / segs[i])
        cx, cy = lerp(a[0], b[0], f), lerp(a[1], b[1], f)
        horiz = abs(b[0] - a[0]) > abs(b[1] - a[1])
        lx, ly = (2.6, 1.3) if horiz else (1.3, 2.6)
        s.box(cx - lx, cy - ly, 0.4, cx + lx, cy + ly, 1.6, (24, 26, 32))
        s.box(cx - lx * 0.6, cy - ly * 0.6, 1.6, cx + lx * 0.6, cy + ly * 0.6, 2.5, (60, 70, 86))
    return s

def camera(t):
    keys = [(0, -104, 170, 92, 6, 0, 0), (5.5, -96, 160, 88, 8, 10, 6), (9.0, -100, 128, 74, 6, 10, 2),
            (20.0, -82, 128, 70, 8, 22, 6), (26.0, -90, 150, 80, -20, 4, 4), (31, -108, 150, 80, -20, 8, 8), (34, -100, 175, 92, 0, 0, 10)]
    for i in range(len(keys) - 1):
        a, b = keys[i], keys[i + 1]
        if a[0] <= t <= b[0]:
            k = ease((t - a[0]) / (b[0] - a[0]))
            ang, rad, hh, tx, ty, tz = (lerp(a[j], b[j], k) for j in range(1, 7))
            return orbit(ang, rad, hh, (tx, ty, tz))
    a = keys[-1]; return orbit(a[1], a[2], a[3], (a[4], a[5], a[6]))

CH = [(0.0, 'Before', 'Enquiries pile up'), (5.6, 'The switch', 'LeadNavora AI turns on'), (9.2, 'Step 1', 'A new enquiry, scored in a second'),
      (15.0, 'Step 2', 'Answered in under a minute'), (20.2, 'Step 3', 'Who to call first, every morning'), (26.1, 'Step 4', 'Site visit booked'),
      (30.6, '', 'Every lead answered. No deal missed.')]

def card(d, x, y, w, lines, k, accent=GOLD):
    if k <= 0: return
    y = y + (1 - k) * 14
    hgt = 22 + 26 * len(lines)
    d.rounded_rectangle([x, y, x + w, y + hgt], 8, fill=(14, 15, 19, int(225 * k)), outline=(accent[0], accent[1], accent[2], int(255 * k)), width=2)
    for i, (txt, style) in enumerate(lines):
        f = font('sansb.ttf', 17) if style == 'b' else font('sans.ttf', 16)
        c = (240, 222, 180) if style == 'b' else (225, 225, 225)
        if style == 'g': c = (120, 230, 160)
        if style == 'r': c = (255, 140, 120)
        d.text((x + 16, y + 14 + i * 26), txt, font=f, fill=(c[0], c[1], c[2], int(255 * k)))

def overlay(img, t, cam):
    d = ImageDraw.Draw(img, 'RGBA')
    for i in range(140): d.line([(0, H - i), (W, H - i)], fill=(8, 9, 12, int(150 * (1 - i / 140) ** 2)))
    for i in range(70): d.line([(0, i), (W, i)], fill=(8, 9, 12, int(110 * (1 - i / 70) ** 2)))
    d.text((40, 30), 'LEADNAVORA AI  ·  HOW THE AUTOMATION WORKS', font=font('sansb.ttf', 15), fill=(235, 215, 170, 235))
    d.text((W - 40, H - 34), 'Simulation with fictional people · sample figures', font=font('sans.ttf', 14), fill=(230, 230, 230, 170), anchor='rs')
    cur = max(c for c in CH if c[0] <= t); nxt = [c[0] for c in CH if c[0] > t]
    a = ease(seg(t, cur[0], cur[0] + 0.5)) * (1 - ease(seg(t, (nxt[0] if nxt else 99) - 0.4, nxt[0] if nxt else 99)))
    if cur[1]: d.text((40, H - 92), cur[1].upper(), font=font('sansb.ttf', 14), fill=(GOLD[0], GOLD[1], GOLD[2], int(255 * a)))
    if t < 30.6: d.text((40, H - 48), cur[2], font=font('serifi.ttf', 42), fill=(245, 240, 230, int(255 * a)), anchor='ls')
    # cards, right side
    X, Wc = W - 400, 360
    pile = sum(1 for _, t0 in PILE if t > t0 + 1.4)
    k = ease(seg(t, 1.0, 1.6)) * (1 - ease(seg(t, 5.4, 6.0)))
    card(d, X, 90, Wc, [('This week', 'b'), (f'{pile * 3 + 5} enquiries received', ''), (f'{pile * 2 + 3} not called back yet', 'r')], k, RED)
    k = ease(seg(t, 6.4, 7.0)) * (1 - ease(seg(t, 8.8, 9.3)))
    card(d, X, 90, Wc, [('LeadNavora AI is on', 'b'), ('Website form, portals and old Excel', ''), ('sheet connected', '')], k)
    k = ease(seg(t, 10.0, 10.6)) * (1 - ease(seg(t, 19.6, 20.2)))
    card(d, X, 90, Wc, [('New enquiry  ·  Priya S.', 'b'), ('3 BHK  ·  1.25 crore  ·  1-3 months', ''), ('New Gurugram  ·  from the website', '')], k)
    k = ease(seg(t, 12.0, 12.5)) * (1 - ease(seg(t, 19.6, 20.2)))
    card(d, X, 196, Wc, [('Scored HOT in 1 second', 'r'), ('Budget fits and buying soon', '')], k, RED)
    k = ease(seg(t, 16.4, 17.0)) * (1 - ease(seg(t, 19.6, 20.2)))
    card(d, X, 278, Wc, [('WhatsApp reply sent  ·  38 sec', 'g'), ('"Hi Priya, here are 2 homes that fit..."', '')], k, GREEN)
    k = ease(seg(t, 17.0, 17.6)) * (1 - ease(seg(t, 19.6, 20.2)))
    card(d, X, 360, Wc, [('Alert to Rohan: call Priya now', 'b')], k)
    k = ease(seg(t, 21.5, 22.1)) * (1 - ease(seg(t, 25.8, 26.3)))
    card(d, X, 90, Wc, [('9 AM call list  ·  for Rohan', 'b'), ('3 Hot  ·  call first', 'r'), ('4 Warm  ·  follow up today', ''), ('3 Cold  ·  monthly update', '')], k)
    k = ease(seg(t, 27.0, 27.6)) * (1 - ease(seg(t, 30.3, 30.8)))
    card(d, X, 90, Wc, [('Site visit booked', 'b'), ('Saturday, 11 AM  ·  Priya S.', ''), ('Reminder sent the evening before', 'g')], k)
    if t > 30.8:
        k = ease(seg(t, 30.8, 31.8))
        d.rectangle([0, H / 2 - 90, W, H / 2 + 70], fill=(8, 9, 12, int(130 * k)))
        d.text((W / 2, H / 2 - 20), 'LeadNavora AI', font=font('serif.ttf', 68), fill=(248, 242, 228, int(255 * k)), anchor='mm')
        d.text((W / 2, H / 2 + 34), 'Every lead answered. No deal missed.', font=font('serifi.ttf', 30), fill=(240, 214, 160, int(255 * k)), anchor='mm')
    return img

def frame(i):
    t = i / FPS
    eye, tgt = camera(t)
    img, cam = render(build(t), eye, tgt, W, H, (150, 190, 225), (236, 226, 210), light=(-0.45, -0.6, 0.65), amb=0.52, fog=(220, 222, 226), fogk=0.5)
    img = overlay(img.resize((W, H), Image.LANCZOS), t, cam)
    img.save(f'/tmp/sim2/f{i:04d}.jpg', quality=92)
    return i

if __name__ == '__main__':
    import os; os.makedirs('/tmp/sim2', exist_ok=True)
    frames = [int(x) for x in sys.argv[1:]] if len(sys.argv) > 1 else range(int(DUR * FPS))
    with Pool(4) as p:
        for _ in p.imap_unordered(frame, frames, chunksize=4): pass
