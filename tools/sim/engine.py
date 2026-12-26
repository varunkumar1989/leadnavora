# Tiny flat-shaded low-poly renderer (painter's algorithm) for original LeadNavora AI simulation films.
import math, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

FONT = '/home/user/film/fonts/'
def font(name, size): return ImageFont.truetype(FONT + name, size)

def ease(x):
    x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def ease_out(x):
    x = max(0.0, min(1.0, x)); return 1 - (1 - x) ** 3
def seg(t, a, b): return max(0.0, min(1.0, (t - a) / (b - a)))
def lerp(a, b, k): return a + (b - a) * k
def mix(c1, c2, k): return tuple(lerp(c1[i], c2[i], k) for i in range(3))

class Scene:
    def __init__(self):
        self.faces = []  # (pts Nx3, color, emissive, layer)
    def quad(self, pts, color, layer=2, emissive=0.0, center=None):
        self.faces.append((np.array(pts, float), color, emissive, layer, None if center is None else np.array(center, float)))
    def box(self, x0, y0, z0, x1, y1, z1, color, emissive=0.0, layer=2, top=None, sides=None, bottom=False):
        if x1 < x0: x0, x1 = x1, x0
        if y1 < y0: y0, y1 = y1, y0
        if z1 - z0 < 1e-4: return
        c = ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)
        sc = sides or color
        F = [
            ([(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], top or color),
            ([(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)], sc),
            ([(x1, y0, z0), (x1, y1, z0), (x1, y1, z1), (x1, y0, z1)], sc),
            ([(x1, y1, z0), (x0, y1, z0), (x0, y1, z1), (x1, y1, z1)], sc),
            ([(x0, y1, z0), (x0, y0, z0), (x0, y0, z1), (x0, y1, z1)], sc),
        ]
        if bottom: F.append(([(x0, y0, z0), (x0, y1, z0), (x1, y1, z0), (x1, y0, z0)], color))
        for pts, col in F: self.quad(pts, col, layer, emissive, c)
    def prism(self, cx, cy, z0, r, h, color, n=8, apex=False, emissive=0.0):
        # octagonal cylinder or cone (apex=True)
        c = (cx, cy, z0 + h / 2)
        ring0 = [(cx + r * math.cos(2 * math.pi * i / n), cy + r * math.sin(2 * math.pi * i / n), z0) for i in range(n)]
        if apex:
            top = (cx, cy, z0 + h)
            for i in range(n):
                a, b = ring0[i], ring0[(i + 1) % n]
                self.quad([a, b, top], color, 2, emissive, c)
        else:
            ring1 = [(x, y, z0 + h) for x, y, _ in ring0]
            for i in range(n):
                self.quad([ring0[i], ring0[(i + 1) % n], ring1[(i + 1) % n], ring1[i]], color, 2, emissive, c)
            self.quad(ring1, color, 2, emissive, c)

def render(scene, eye, target, W, H, sky_top, sky_bot, light=(-0.45, -0.55, 0.7), amb=0.5, fog=(0, 0, 0), fogk=0.35, fov=40, ss=2):
    w, h = W * ss, H * ss
    img = Image.new('RGB', (w, h))
    # sky gradient
    g = np.linspace(0, 1, h)[:, None]
    top, bot = np.array(sky_top, float), np.array(sky_bot, float)
    sky = (top * (1 - g) + bot * g)[:, None, :].repeat(w, axis=1)
    img = Image.fromarray(sky.astype('uint8'))
    d = ImageDraw.Draw(img)
    E = np.array(eye, float); T = np.array(target, float)
    f = T - E; f /= np.linalg.norm(f)
    r = np.cross(f, [0, 0, 1.0]); r /= np.linalg.norm(r)
    u = np.cross(r, f)
    Fk = (h / 2) / math.tan(math.radians(fov) / 2)
    L = np.array(light, float); L /= np.linalg.norm(L)
    items = []
    for pts, col, em, layer, cen in scene.faces:
        dd = pts - E
        z = dd @ f
        if (z < 0.5).all(): continue
        if (z < 0.5).any():
            # clip against the near plane so big ground and road faces still draw
            out = []
            n_ = len(pts)
            for i_ in range(n_):
                a_, b_ = pts[i_], pts[(i_ + 1) % n_]; za, zb = z[i_], z[(i_ + 1) % n_]
                if za >= 0.5: out.append(a_)
                if (za >= 0.5) != (zb >= 0.5):
                    k_ = (0.5 - za) / (zb - za); out.append(a_ + (b_ - a_) * k_)
            if len(out) < 3: continue
            pts = np.array(out); dd = pts - E; z = dd @ f
        x = dd @ r; y = dd @ u
        sx = w / 2 + x / z * Fk; sy = h / 2 - y / z * Fk
        if sx.max() < -50 or sx.min() > w + 50 or sy.max() < -50 or sy.min() > h + 50: continue
        n = np.cross(pts[1] - pts[0], pts[2] - pts[0]); nn = np.linalg.norm(n)
        if nn < 1e-9: continue
        n /= nn
        cent = pts.mean(axis=0)
        if cen is not None and np.dot(n, cent - cen) < 0: n = -n
        if cen is None and n[2] < 0: n = -n
        if np.dot(n, E - cent) <= 0: continue  # back face
        lit = amb + (1 - amb) * max(0.0, float(n @ L))
        c = np.array(col, float) * lit + np.array(col, float) * em
        dist = float(np.linalg.norm(cent - E))
        k = min(1.0, max(0.0, (dist - 80) / 600)) * fogk * (0.25 if layer == 0 else 1)
        c = c * (1 - k) + np.array(fog, float) * k
        c = tuple(int(max(0, min(255, v))) for v in c)
        items.append((layer, -dist if layer >= 2 else 0, list(zip(sx.tolist(), sy.tolist())), c))
    items.sort(key=lambda it: (it[0] if it[0] < 2 else 2, it[1]))
    for _, _, poly, c in items:
        d.polygon(poly, fill=c)
    return img, (E, f, r, u, Fk, w, h)

def project(cam, P, ss=2):
    E, f, r, u, Fk, w, h = cam
    dd = np.array(P, float) - E
    z = dd @ f
    if z < 0.5: return None
    return ((w / 2 + (dd @ r) / z * Fk) / ss, (h / 2 - (dd @ u) / z * Fk) / ss)

def orbit(angle_deg, radius, height, target=(0, 0, 10)):
    a = math.radians(angle_deg)
    return (target[0] + radius * math.cos(a), target[1] + radius * math.sin(a), height), target
