# LeadNavora AI Residences: original low-poly 3D simulation (site -> towers -> inside -> amenities -> dusk).
import sys, math, random, numpy as np
from multiprocessing import Pool
from PIL import Image, ImageDraw
sys.path.insert(0, '/home/user/sim')
from engine import *

W, H, FPS, DUR = 1280, 720, 30, 32.0
GOLD = (201, 164, 92)
rnd = random.Random(7)
CITY = []
for i in range(70):
    a = rnd.uniform(0, 2 * math.pi); rr = rnd.uniform(140, 330)
    x, y = rr * math.cos(a), rr * math.sin(a)
    CITY.append((x, y, rnd.uniform(10, 26), rnd.uniform(10, 26), rnd.uniform(8, 48)))
TREES = []
for i in range(46):
    side = i % 4
    if side == 0: x, y = rnd.uniform(-58, 58), rnd.uniform(-46, -44)
    elif side == 1: x, y = rnd.uniform(-58, 58), rnd.uniform(40, 44)
    elif side == 2: x, y = rnd.uniform(-60, -56), rnd.uniform(-44, 44)
    else: x, y = rnd.uniform(56, 60), rnd.uniform(-44, 44)
    TREES.append((x, y, rnd.uniform(0.8, 1.25), i / 46))
TOWERS = [(-32, 18), (0, 24), (32, 18)]
FLOORS, FH = 18, 3.3
GLOW = {(ti, f, s): rnd.random() < 0.38 for ti in range(3) for f in range(FLOORS) for s in range(4)}
AMEN = [  # name, start time, anchor
    ('Clubhouse and gym', 17.6, (-27, -17, 10)),
    ('Infinity pool', 19.0, (6, -17, 4)),
    ('Kids play area', 20.4, (34, -19, 5)),
    ('Jogging track', 21.8, (-34, -31, 2)),
    ('EV charging', 23.2, (50, -2, 5)),
    ('24x7 secure entry', 24.6, (0, -44, 7)),
]
CHAPTERS = [(0.0, '01', 'The site'), (3.5, '02', 'Built floor by floor'), (13.0, '03', 'Inside every floor'),
            (17.4, '04', 'Amenities, all within the gates'), (27.0, '05', 'LeadNavora AI Residences')]

def build(t):
    s = Scene()
    dusk = ease(seg(t, 26.5, 29.5))
    s.box(-700, -700, -0.2, 700, 700, 0, (118, 152, 98), layer=0)
    for x, y, w, d, hgt in CITY:
        s.box(x, y, 0, x + w, y + d, hgt, (196, 190, 182), emissive=0.2 * dusk)
    # roads + plot
    s.box(-80, -58, 0, 80, -50, 0.05, (68, 70, 76), layer=1)
    s.box(-80, 50, 0, 80, 56, 0.05, (68, 70, 76), layer=1)
    s.box(-66, -50, 0, 66, 48, 0.08, (214, 208, 196), layer=1)
    s.box(-4, -50, 0.08, 4, -36, 0.11, (150, 150, 152), layer=1)
    lawn = ease(seg(t, 16.8, 18.0))
    if lawn > 0:
        gc = mix((214, 208, 196), (128, 164, 104), lawn)
        s.box(-62, 2, 0.08, 62, 44, 0.1, gc, layer=1)
        s.box(-62, -46, 0.08, -54, 0, 0.1, gc, layer=1); s.box(54, -46, 0.08, 62, 0, 0.1, gc, layer=1)
        s.box(-3, -36, 0.1, 3, 6, 0.12, (196, 186, 170), layer=1)
    # towers
    rise = seg(t, 3.5, 12.5)
    for ti, (cx, cy) in enumerate(TOWERS):
        start = ti * 0.12
        prog = ease(seg(rise, start, start + 0.76)) * FLOORS
        explode = ease(seg(t, 13.2, 15.0)) * (1 - ease(seg(t, 16.6, 17.6))) if ti == 1 else 0
        for fl in range(FLOORS):
            k = prog - fl
            if k <= 0: break
            drop = (1 - ease(min(1, k))) * 8
            gap = max(0, fl - 11) * 3.2 * explode
            z0 = fl * FH + drop + gap
            hw = 8
            s.box(cx - hw - 0.6, cy - hw - 0.6, z0, cx + hw + 0.6, cy + hw + 0.6, z0 + 0.55, (236, 233, 226))
            # glass, four sides as separate quads so lit windows can glow
            g0, g1 = z0 + 0.55, z0 + FH
            gl = (112, 146, 168)
            sides = [[(cx - hw, cy - hw, g0), (cx + hw, cy - hw, g0), (cx + hw, cy - hw, g1), (cx - hw, cy - hw, g1)],
                     [(cx + hw, cy - hw, g0), (cx + hw, cy + hw, g0), (cx + hw, cy + hw, g1), (cx + hw, cy - hw, g1)],
                     [(cx + hw, cy + hw, g0), (cx - hw, cy + hw, g0), (cx - hw, cy + hw, g1), (cx + hw, cy + hw, g1)],
                     [(cx - hw, cy + hw, g0), (cx - hw, cy - hw, g0), (cx - hw, cy - hw, g1), (cx - hw, cy + hw, g1)]]
            for si, pts in enumerate(sides):
                lit = GLOW[(ti, fl, si)] and dusk > 0
                col = mix(gl, (255, 196, 110), dusk) if lit else mix(gl, (60, 70, 90), dusk * 0.6)
                s.quad(pts, col, 2, 0.9 * dusk if lit else 0, (cx, cy, (g0 + g1) / 2))
            # fins
            for fx in (-hw / 2, 0, hw / 2):
                s.box(cx + fx - 0.25, cy - hw - 0.35, g0, cx + fx + 0.25, cy - hw, g1, (226, 222, 214))
            if gap > 0.3 and fl >= 12:
                # rooms on the exposed floor plate
                for rx, ry, rw, rd in ((-6, -6, 5, 6), (0, -6, 6, 5), (-6, 1, 7, 5), (2, 2, 4, 4)):
                    s.box(cx + rx, cy + ry, z0 + 0.55, cx + rx + rw, cy + ry + 0.25, z0 + 2.6, (245, 242, 236))
                    s.box(cx + rx, cy + ry, z0 + 0.55, cx + rx + 0.25, cy + ry + rd, z0 + 2.6, (245, 242, 236))
                s.box(cx - 4, cy - 3, z0 + 0.55, cx - 1, cy - 1.5, z0 + 1.3, (150, 110, 80))
                s.box(cx + 2, cy + 3, z0 + 0.55, cx + 5, cy + 5, z0 + 1.0, (90, 110, 130))
        if prog >= FLOORS - 0.01:
            top = FLOORS * FH + (max(0, FLOORS - 1 - 11) * 3.2 * explode)
            s.box(cx - 6, cy - 6, top, cx + 6, cy + 6, top + 3, GOLD, emissive=0.3 * dusk)
        # crane while building
        if 0 < prog < FLOORS - 0.01:
            ch = prog * FH + 10
            s.box(cx + 10, cy - 1, 0, cx + 11.4, cy + 0.4, ch, (232, 182, 48))
            s.box(cx - 8, cy - 0.6, ch, cx + 22, cy + 0.6, ch + 1.2, (232, 182, 48))
            s.box(cx + 18, cy - 1.2, ch - 2, cx + 21, cy + 1.2, ch, (90, 90, 96))
    # amenities
    def pop(t0):
        return ease_out(seg(t, t0, t0 + 0.9))
    k = pop(AMEN[0][1])
    if k > 0:
        s.box(-40, -24, 0, -14, -10, 0.6, (236, 233, 226))
        s.box(-39, -23, 0.6, -15, -11, 0.6 + 5.4 * k, mix((112, 146, 168), (255, 196, 110), dusk), emissive=0.8 * dusk)
        s.box(-41, -25, 0.6 + 5.4 * k, -13, -9, 1.3 + 5.4 * k, (236, 233, 226))
    k = pop(AMEN[1][1])
    if k > 0:
        s.box(-8, -24, 0, 20, -10, 0.9 * k, (238, 236, 230))
        s.box(-7, -23, 0.9 * k, 19, -11, 0.9 * k + 0.05, (60, 170, 214), emissive=0.25 + 0.6 * dusk)
        for lx in range(-6, 19, 4):
            s.box(lx, -9.5, 0.9, lx + 2.4, -8.5, 0.9 + 0.5 * k, (250, 250, 248))
    k = pop(AMEN[2][1])
    if k > 0:
        s.box(26, -27, 0.08, 42, -13, 0.25, (226, 118, 88), layer=1)
        for i, (px, py, pc, ph) in enumerate(((28, -25, (70, 150, 220), 3), (33, -24, (250, 200, 60), 2), (37, -20, (90, 190, 120), 4), (30, -18, (240, 110, 120), 2.5))):
            s.box(px, py, 0.25, px + 2.5, py + 2.5, 0.25 + ph * k, pc)
        s.box(35, -26, 0.25, 41, -25, 0.25 + 2.2 * k, (250, 200, 60))
    k = pop(AMEN[3][1])
    if k > 0:
        c = (196, 106, 84); e = 50 * k
        s.box(-50, -32, 0.08, -50 + 2 * 50 * k, -30, 0.2, c, layer=1)
        s.box(-50, -32, 0.08, -48, -32 + 72 * k, 0.2, c, layer=1)
        s.box(48, -32, 0.08, 50, -32 + 72 * k, 0.2, c, layer=1)
    k = pop(AMEN[4][1])
    if k > 0:
        s.box(44, -12, 0.08, 60, 8, 0.15, (90, 92, 98), layer=1)
        for py in (-9, -4, 1, 6):
            s.box(45, py, 0.15, 46, py + 1, 0.15 + 2.2 * k, (240, 240, 240))
            s.box(45.1, py + 0.1, 1.8 * k, 45.9, py + 0.9, 2.2 * k, (60, 220, 130), emissive=0.8)
            s.box(49, py - 1.5, 0.15, 57, py + 2, 0.15 + 1.6 * k, (40, 44, 52) if py % 2 else (200, 200, 205))
    k = pop(AMEN[5][1])
    if k > 0:
        s.box(-12, -48, 0, -6, -42, 3.4 * k, (236, 233, 226), top=GOLD)
        s.box(-6, -45.5, 2.6 * k, 6, -45, 3.0 * k, (220, 60, 50))
        s.box(-14, -49, 0, -13, -48, 5 * k, GOLD); s.box(13, -49, 0, 14, -48, 5 * k, GOLD)
    # trees grow with landscaping
    for x, y, sc, ph in TREES:
        g = ease_out(seg(t, 17.0 + ph * 2.0, 18.0 + ph * 2.0))
        if g <= 0: continue
        s.box(x - 0.3, y - 0.3, 0, x + 0.3, y + 0.3, 1.6 * sc * g, (110, 80, 55))
        s.prism(x, y, 1.2 * sc * g, 2.2 * sc * g, 5.5 * sc * g, mix((70, 130, 70), (40, 70, 50), dusk), n=7, apex=True)
    return s

def camera(t):
    keys = [(0, -112, 175, 95, 8), (3.5, -106, 170, 86, 14), (12.5, -82, 165, 80, 26),
            (14.0, -74, 112, 64, 44), (16.6, -64, 108, 60, 44), (18.2, -96, 140, 100, -4),
            (26.5, -66, 128, 82, 2), (32, -54, 168, 78, 22)]
    for i in range(len(keys) - 1):
        a, b = keys[i], keys[i + 1]
        if a[0] <= t <= b[0]:
            k = ease((t - a[0]) / (b[0] - a[0]))
            ang, rad, hh, tz = (lerp(a[j], b[j], k) for j in range(1, 5))
            return orbit(ang, rad, hh, (0, -2, tz))
    a = keys[-1]; return orbit(a[1], a[2], a[3], (0, -2, a[4]))

def overlay(img, t, cam):
    d = ImageDraw.Draw(img, 'RGBA')
    # vignette bands
    for i in range(140):
        a = int(150 * (1 - i / 140) ** 2)
        d.line([(0, H - i), (W, H - i)], fill=(8, 9, 12, a))
    for i in range(70):
        a = int(110 * (1 - i / 70) ** 2)
        d.line([(0, i), (W, i)], fill=(8, 9, 12, a))
    d.text((40, 30), 'LEADNAVORA AI RESIDENCES  ·  3D SIMULATION', font=font('sansb.ttf', 15), fill=(235, 215, 170, 235))
    d.text((W - 40, H - 34), 'Simulation · not a real project', font=font('sans.ttf', 14), fill=(230, 230, 230, 170), anchor='rs')
    cur = max(c for c in CHAPTERS if c[0] <= t)
    nxt = [c[0] for c in CHAPTERS if c[0] > t]
    a = ease(seg(t, cur[0], cur[0] + 0.6)) * (1 - ease(seg(t, (nxt[0] if nxt else 99) - 0.5, nxt[0] if nxt else 99)))
    al = int(255 * a)
    d.text((40, H - 92), 'CHAPTER ' + cur[1], font=font('sansb.ttf', 14), fill=(GOLD[0], GOLD[1], GOLD[2], al))
    d.text((40, H - 48), cur[2], font=font('serifi.ttf', 44), fill=(245, 240, 230, al), anchor='ls')
    for name, t0, anchor in AMEN:
        k = ease(seg(t, t0 + 0.3, t0 + 0.9)) * (1 - ease(seg(t, 26.6, 27.4)))
        if k <= 0: continue
        p = project(cam, anchor)
        if not p: continue
        x, y = p; al = int(255 * k)
        d.line([(x, y), (x, y - 34)], fill=(GOLD[0], GOLD[1], GOLD[2], al), width=2)
        d.ellipse([x - 4, y - 4, x + 4, y + 4], fill=(GOLD[0], GOLD[1], GOLD[2], al))
        f = font('sansb.ttf', 15)
        tw = d.textlength(name, font=f)
        d.rounded_rectangle([x - tw / 2 - 12, y - 62, x + tw / 2 + 12, y - 34], 4, fill=(14, 15, 19, int(215 * k)), outline=(GOLD[0], GOLD[1], GOLD[2], al))
        d.text((x, y - 48), name, font=f, fill=(240, 222, 180, al), anchor='mm')
    if t > 27.6:
        k = ease(seg(t, 27.6, 28.8))
        d.rectangle([0, H / 2 - 90, W, H / 2 + 70], fill=(8, 9, 12, int(120 * k)))
        d.text((W / 2, H / 2 - 20), 'LeadNavora AI Residences', font=font('serif.ttf', 64), fill=(248, 242, 228, int(255 * k)), anchor='mm')
        d.text((W / 2, H / 2 + 32), 'Every enquiry answered in under a minute.', font=font('serifi.ttf', 28), fill=(240, 214, 160, int(255 * k)), anchor='mm')
    return img

def frame(i):
    t = i / FPS
    dusk = ease(seg(t, 26.5, 29.5))
    eye, tgt = camera(t)
    s = build(t)
    img, cam = render(s, eye, tgt, W, H, mix((150, 190, 225), (34, 40, 66), dusk), mix((236, 226, 210), (214, 140, 96), dusk),
                      light=(-0.45, -0.6, 0.65), amb=lerp(0.52, 0.34, dusk), fog=mix((220, 222, 226), (70, 60, 80), dusk), fogk=0.55)
    img = img.resize((W, H), Image.LANCZOS)
    img = overlay(img, t, cam)
    img.save(f'/tmp/sim1/f{i:04d}.jpg', quality=92)
    return i

if __name__ == '__main__':
    import os; os.makedirs('/tmp/sim1', exist_ok=True)
    frames = [int(x) for x in sys.argv[1:]] if len(sys.argv) > 1 else range(int(DUR * FPS))
    with Pool(4) as p:
        for _ in p.imap_unordered(frame, frames, chunksize=4): pass
