"""Kat planlarını yukarıdan bakılan, mobilyalı 3B görsel olarak çizer (Blender, ücretsiz).
Kullanım: pip install bpy ; python3 araclar/kat_plani.py planlar.json cikti/ Fidan [ornek] [px_metre]
Ölçüler kaynak/veri.mjs içindeki planlardan gelir. Konumlar metre, plan yönünde: x sağa, y aşağı.
Dönüş 0: eşyanın sırtı yukarı duvarda; 90: sağda; 180: aşağıda; 270: solda."""
import bpy, bmesh, json, math, random, sys
from mathutils import Matrix
P = json.load(open(sys.argv[1])); CIKTI = sys.argv[2]; TIP = sys.argv[3]
ORNEK = int(sys.argv[4]) if len(sys.argv) > 4 else 64; PX = int(sys.argv[5]) if len(sys.argv) > 5 else 110
plan = P[TIP]; EN, BOY = plan['en'], plan['boy']; random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; M = Matrix.Identity(4)

# ---------- malzemeler ----------
def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]
_m = {}
def mal(ad, renk, puruz=.6, doku=None, olcek=1., metal=0., renk2=None):
    if ad in _m: return _m[ad]
    m = bpy.data.materials.new(ad); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links
    b = next(x for x in n if x.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = lin(renk); b.inputs['Roughness'].default_value = puruz; b.inputs['Metallic'].default_value = metal
    if doku:
        k = n.new('ShaderNodeTexCoord'); h = n.new('ShaderNodeMapping'); l.new(k.outputs['Object'], h.inputs[0])
        r2 = lin(renk2 or renk)
        if doku in ('parke', 'karo', 'deste'):
            g = n.new('ShaderNodeNewGeometry'); l.new(g.outputs['Position'], h.inputs[0])
            t = n.new('ShaderNodeTexBrick'); l.new(h.outputs[0], t.inputs['Vector'])
            t.inputs['Color1'].default_value = lin(renk); t.inputs['Color2'].default_value = r2; t.inputs['Scale'].default_value = 1
            if doku == 'parke': t.offset = .37; w, y, d = 1.5, .16, .004
            elif doku == 'deste': h.inputs['Rotation'].default_value[2] = math.pi / 2; w, y, d = 3, .13, .012
            else: t.offset = 0; w, y, d = .6, .6, .006
            t.inputs['Brick Width'].default_value = w; t.inputs['Row Height'].default_value = y; t.inputs['Mortar Size'].default_value = d; t.inputs['Mortar Smooth'].default_value = .3
            t.inputs['Mortar'].default_value = [x * (.45 if doku != 'karo' else .72) for x in lin(renk)[:3]] + [1]
            no = n.new('ShaderNodeTexNoise'); h2 = n.new('ShaderNodeMapping'); l.new(g.outputs['Position'], h2.inputs[0])
            h2.inputs['Scale'].default_value = (1.6, 26, 1) if doku == 'parke' else (26, 1.6, 1) if doku == 'deste' else (2.2, 2.2, 1)
            l.new(h2.outputs[0], no.inputs['Vector']); no.inputs['Detail'].default_value = 6
            v = n.new('ShaderNodeHueSaturation'); l.new(t.outputs['Color'], v.inputs['Color'])
            a = n.new('ShaderNodeMapRange'); l.new(no.outputs[0], a.inputs[0]); a.inputs['From Min'].default_value = .3; a.inputs['From Max'].default_value = .7
            f = .24 if doku != 'karo' else .1; a.inputs['To Min'].default_value = 1 - f; a.inputs['To Max'].default_value = 1 + f * .6
            l.new(a.outputs[0], v.inputs['Value']); l.new(v.outputs[0], b.inputs['Base Color'])
        else:
            no = n.new('ShaderNodeTexNoise'); l.new(h.outputs[0], no.inputs['Vector']); no.inputs['Detail'].default_value = 5
            if doku == 'ahsap': h.inputs['Scale'].default_value = (3 * olcek, 40 * olcek, 40 * olcek)
            elif doku == 'kumas': no.inputs['Scale'].default_value = 90 * olcek
            elif doku == 'hali': no.inputs['Scale'].default_value = 38 * olcek
            elif doku == 'tas': no.inputs['Scale'].default_value = 5 * olcek; no.inputs['Distortion'].default_value = 1.2
            x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'
            a = n.new('ShaderNodeMapRange'); l.new(no.outputs[0], a.inputs[0]); a.inputs['From Min'].default_value = .35; a.inputs['From Max'].default_value = .65
            l.new(a.outputs[0], x.inputs[0]); x.inputs[6].default_value = lin(renk); x.inputs[7].default_value = r2; l.new(x.outputs[2], b.inputs['Base Color'])
            if doku in ('kumas', 'hali'):
                bu = n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .35 if doku == 'kumas' else .7; bu.inputs['Distance'].default_value = .01; l.new(no.outputs[0], bu.inputs['Height']); l.new(bu.outputs[0], b.inputs['Normal'])
    _m[ad] = m; return m
PARKE = mal('parke', '#C6A67E', .5, 'parke', renk2='#B6936A'); KARO = mal('karo', '#CFC5B4', .45, 'karo', renk2='#C6BBA8'); DESTE = mal('deste', '#A9825A', .6, 'deste', renk2='#97714B')
KESIT = mal('kesit', '#22382F', .8); SIVA = mal('siva', '#EFECE4', .9); BEYAZ = mal('beyaz', '#F4F2EC', .3); SERAMIK = mal('seramik', '#FAFAF8', .12)
MESE = mal('mese', '#C39763', .5, 'ahsap', renk2='#A97C4B'); KOYUM = mal('koyumese', '#8F6840', .5, 'ahsap', renk2='#7A5734')
YOSUN = mal('yosun', '#5F7361', .55); YOSUNK = mal('yosunkumas', '#55694F', .9, 'kumas', renk2='#475A43'); GRI = mal('gri', '#B9B5AC', .95, 'kumas', renk2='#A6A299'); GRIA = mal('griacik', '#CBC7BE', .95, 'kumas', renk2='#BDB9AF')
KETEN = mal('keten', '#F1EDE4', .95, 'kumas', renk2='#E6E1D6'); YASTIK = mal('yastik', '#FBF9F4', .95); HARDAL = mal('hardal', '#C99230', .95, 'kumas', renk2='#B27F24')
HALI = mal('hali', '#D6CBB8', 1, 'hali', renk2='#BFB29C'); JUT = mal('jut', '#BFA680', 1, 'hali', renk2='#A68C66'); TAS = mal('tas', '#D9CFBF', .35, 'tas', renk2='#CABEAB')
SIYAH = mal('siyah', '#1E2120', .35); CAM = mal('cam', '#BFD4D6', .08); METAL = mal('metal', '#8E9391', .3, metal=.8); SU = mal('su', '#DCE8E8', .1)
SAKSI = mal('saksi', '#B4714C', .8); SAKSIB = mal('saksib', '#E3DED3', .8); TOPRAK = mal('toprak', '#3B2E22', 1); YAP = [mal(f'yap{i}', c, .6) for i, c in enumerate(('#4C6B3C', '#5F8048', '#3C5A33'))]
KITAP = [mal(f'kitap{i}', c, .8) for i, c in enumerate(('#C9B897', '#6F7F72', '#A86B45', '#E7E1D4', '#3F4C49', '#C99230'))]

# ---------- temel parçalar (yerel: x sağ, y ileri/sırt, z yukarı) ----------
def ekle(me, m, duz=True):
    o = bpy.data.objects.new('p', me); me.materials.append(m); S.collection.objects.link(o); o.matrix_world = M.copy(); o.visible_shadow = m.name != 'cam'
    if duz:
        for p in me.polygons: p.use_smooth = True
    return o
def kutu(x, y, z, w, d, h, m, r=.015, seg=3):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=(w, d, h), verts=bm.verts); bmesh.ops.translate(bm, vec=(x, y, z + h / 2), verts=bm.verts)
    r = min(r, w * .49, d * .49, h * .49)
    if r > .001: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=r, segments=seg, profile=.5, affect='EDGES')
    me = bpy.data.meshes.new('k'); bm.to_mesh(me); bm.free(); return ekle(me, m, r > .02)
def silindir(x, y, z, rx, h, m, ry=None, r=.01, ust=1.):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=48, radius1=1, radius2=ust, depth=1); bmesh.ops.scale(bm, vec=(rx, ry or rx, h), verts=bm.verts); bmesh.ops.translate(bm, vec=(x, y, z + h / 2), verts=bm.verts)
    e = [e for e in bm.edges if abs(e.verts[0].co.z - e.verts[1].co.z) < 1e-5]
    if r: bmesh.ops.bevel(bm, geom=e, offset=min(r, h * .45), segments=3, profile=.5, affect='EDGES')
    me = bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free(); return ekle(me, m, r > .02)
def yumusak(x, y, z, w, d, h, m, us=.45, a=0):
    """Yastık: köşeleri ince, ortası dolgun iki yüz; us=1 ise küre"""
    bm = bmesh.new()
    if us == 1:
        bmesh.ops.create_uvsphere(bm, u_segments=40, v_segments=24, radius=.5); bmesh.ops.scale(bm, vec=(w, d, h), verts=bm.verts)
    else:
        N = 22; f = random.random() * 9
        for s in (1, -1):
            g = []
            for i in range(N + 1):
                g.append([])
                for j in range(N + 1):
                    u, v = 2 * i / N - 1, 2 * j / N - 1; k = ((1 - abs(u) ** 3) * (1 - abs(v) ** 3)) ** .5
                    g[-1].append(bm.verts.new((w / 2 * u * (1 - .07 * (1 - v * v)), d / 2 * v * (1 - .07 * (1 - u * u)), s * h / 2 * k * (1 + .05 * math.sin(5 * u + 3 * v + f)))))
            for i in range(N):
                for j in range(N): bm.faces.new((g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1])[::s])
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0005)
    bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(a, 3, 'Z'), verts=bm.verts); bmesh.ops.translate(bm, vec=(x, y, z + h / 2), verts=bm.verts)
    me = bpy.data.meshes.new('y'); bm.to_mesh(me); bm.free(); return ekle(me, m)
def cukur(x, y, z, w, d, h, m, kenar=.07, derin=.35, oval=False, ic=None):
    """Küvet ve lavabo: içi oyuk gövde"""
    N = 64; us = 1. if oval else .28; p = lambda v, e: math.copysign(abs(v) ** e, v); bm = bmesh.new(); hal = []
    for (gw, gd, gz) in ((w, d, 0), (w, d, h - .015), (w - .02, d - .02, h), (w - 2 * kenar + .02, d - 2 * kenar + .02, h), (w - 2 * kenar, d - 2 * kenar, h - .02), (w - 2.7 * kenar, d - 2.7 * kenar, h - derin * .8), (w - 4.2 * kenar, d - 4.2 * kenar, h - derin)):
        hal.append([bm.verts.new((x + p(math.cos(2 * math.pi * i / N), us) * gw / 2, y + p(math.sin(2 * math.pi * i / N), us) * gd / 2, z + gz)) for i in range(N)])
    for a, b in zip(hal, hal[1:]):
        for i in range(N): bm.faces.new((a[i], a[(i + 1) % N], b[(i + 1) % N], b[i]))
    bm.faces.new(hal[-1]); me = bpy.data.meshes.new('c'); bm.to_mesh(me); bm.free(); ekle(me, m)
    silindir(x, y, z + h - derin, .022, .008, METAL, r=0)

# ---------- eşyalar: sırt +y, ön -y ----------
def kanepe(w=2., m=None, yas=(HARDAL, YOSUNK), L=0, d=.9):
    m = m or GRI; kutu(0, 0, .08, w, d, .28, m, .05); kutu(0, d / 2 - .11, .1, w, .22, .68, m, .08)
    for s in (-1, 1): kutu(s * (w / 2 - .09), -.01, .1, .18, d - .02, .5, m, .07)
    n = 3 if w > 2.3 else 2; ic = w - .36
    for i in range(n):
        cx = -ic / 2 + ic / n * (i + .5); kutu(cx, -.1, .33, ic / n - .012, d - .24, .16, GRIA if m is GRI else m, .055, 5); yumusak(cx, d / 2 - .27, .45, ic / n - .03, .2, .4, GRIA if m is GRI else m, .5)
    if L: kutu(L * (w / 2 - .45), -d / 2 - .4, .08, .9, .95, .28, m, .05); kutu(L * (w / 2 - .45), -d / 2 - .36, .33, .86, .98, .16, GRIA, .055, 5)
    for i, y in enumerate(yas): s = -1 if i == 0 else 1; yumusak(s * (ic / 2 - .22), d / 2 - .4, .5, .42, .17, .4, y, .5, s * -.35)
def koltuk(m=None, w=.78, yas=None):
    m = m or YOSUNK; kutu(0, 0, .1, w, .74, .26, m, .09, 5); kutu(0, .29, .15, w, .18, .62, m, .085, 5)
    for s in (-1, 1): kutu(s * (w / 2 - .07), .02, .15, .14, .66, .42, m, .065, 5)
    kutu(0, -.05, .34, w - .3, .56, .13, m, .06, 5)
    if yas: yumusak(0, .13, .46, .4, .16, .34, yas)
def sandalye(m=None, otur=None):
    m = m or MESE; kutu(0, 0, .42, .42, .42, .045, m, .02); kutu(0, -.01, .455, .37, .36, .03, otur or KETEN, .014)
    for i in range(7):
        t = (i - 3) / 3 * .75; kutu(math.sin(t) * .245, .02 + math.cos(t) * .2, .5, .085, .035, .3, m, .012)
def tabure(m=None): silindir(0, 0, .6, .17, .05, m or MESE, r=.015)
def masa(w, d, m=None, yuv=False, sus=True):
    m = m or MESE
    if yuv: silindir(0, 0, .7, w / 2, .04, m, r=.012); silindir(0, 0, .02, .2, .03, m)
    else: kutu(0, 0, .7, w, d, .04, m, .02)
    if sus: silindir(.02, 0, .74, .13, .05, SAKSIB, ust=1.2); silindir(.02, 0, .77, .1, .025, TOPRAK, r=0); yaprak(.02, 0, .8, .13, 26)
def yemek(w, d, ns, uc=0, m=None):
    """Dikdörtgen masa: iki uzun kenarda ns sandalye, uçlarda uc"""
    masa(w, d, m)
    for i in range(ns):
        x = -w / 2 + w / ns * (i + .5)
        for s in (1, -1): alt(sandalye, x, s * (d / 2 + .13), 0 if s > 0 else 180)
        for s in (1, -1): silindir(x, s * (d / 2 - .17), .74, .11, .012, SERAMIK)
    if uc:
        for s in (1, -1): alt(sandalye, s * (w / 2 + .13), 0, 90 if s > 0 else 270)
def sehpa(w=.8, d=.5, yuv=True, m=None):
    m = m or MESE
    if yuv: silindir(0, 0, .32, w / 2, .035, m, ry=d / 2, r=.012)
    else: kutu(0, 0, .32, w, d, .035, m, .02)
    kutu(-w * .17, .02, .355, .24, .17, .025, KITAP[3], .004); kutu(-w * .17, .03, .38, .2, .14, .02, KITAP[1], .004); silindir(w * .18, -.02, .355, .075, .05, SAKSIB, ust=1.25)
def yatak(w=1.6, m=None, ortu=None, yas=2, basm=None):
    m = m or MESE; L = 2.02
    kutu(0, 0, .1, w + .06, L + .02, .2, m, .02); kutu(0, L / 2 + .02, .1, w + .08, .06, .85, basm or m, .02); kutu(0, 0, .28, w, L, .2, YASTIK, .05)
    # yorgan: hafif kırışık
    bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=70, y_segments=60, size=.5); yw, yl = w + .1, L * .69; f = random.random() * 9
    for v in bm.verts:
        u, k = v.co.x * 2, v.co.y * 2; e = max(0, (abs(u) - .86) / .14) ** 2 + max(0, (-k - .9) / .1) ** 2
        z = .555 - .2 * min(e, 1) + .009 * math.sin(u * 9 + k * 5 + f) + .007 * math.sin(k * 13 - u * 6 + f * 2) + .006 * math.sin(u * 21 + f)
        v.co = (u * yw / 2, k * yl / 2 - L * .16, z)
    me = bpy.data.meshes.new('yor'); bm.to_mesh(me); bm.free(); ekle(me, KETEN); kutu(0, L * .185, .5, w + .06, .24, .075, YASTIK, .035, 5)
    o = ortu or YOSUNK; bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=70, y_segments=24, size=.5)
    for v in bm.verts:
        u, k = v.co.x * 2, v.co.y * 2; z = .606 - .23 * max(0, (abs(u) - .86) / .14) ** 2 + .008 * math.sin(u * 9 + f) + .006 * math.sin(k * 7 + u * 3)
        v.co = (u * (w + .14) / 2, k * .27 - L * .3 + .02 * math.sin(u * 4), z)
    me = bpy.data.meshes.new('ort'); bm.to_mesh(me); bm.free(); ekle(me, o)
    g = w / yas
    for i in range(yas): yumusak(-w / 2 + g * (i + .5), L / 2 - .24, .46, min(g - .06, .72), .42, .2, YASTIK, .5)
    if yas > 1: yumusak(0, L / 2 - .47, .52, .5, .3, .17, o, .5)
def komodin():
    kutu(0, 0, .08, .44, .38, .42, MESE, .012); silindir(.05, .03, .5, .055, .12, SAKSIB); silindir(.05, .03, .6, .13, .17, YASTIK, ust=.8, r=.004); kutu(-.13, -.08, .5, .11, .15, .02, KITAP[1], .003)
def gardirop(w, d=.6, m=None):
    m = m or YOSUN; kutu(0, 0, 0, w, d, 1.02, m, .006); n = max(2, round(w / .55))
    for i in range(1, n): kutu(-w / 2 + w / n * i, -.01, 1.02, .008, d - .02, .003, SIYAH, 0)
    kutu(0, -d / 2 + .012, 1.02, w - .01, .012, .006, SIYAH, 0)
def kitaplik(w, d=.34, m=None):
    m = m or YOSUN; kutu(0, 0, 0, w, d, .82, m, .006); kutu(0, d / 2 - .015, .82, w, .03, .2, m, .004)
    for s in range(round(w / .75) + 1): kutu(-w / 2 + .012 + (w - .024) / round(w / .75) * s, 0, .82, .024, d, .2, m, .003)
    x = -w / 2 + .05
    while x < w / 2 - .06:
        if random.random() < .13: x += .16; continue
        g = random.uniform(.022, .05); kutu(x + g / 2, .02 + random.uniform(-.01, .01), .82, g - .003, random.uniform(.17, .23), random.uniform(.13, .18), random.choice(KITAP), .002); x += g
def tezgah(w, d=.6, evye=None, ocak=None, boy=None):
    """boy: sol uçta (x eksi) boy dolabı / buzdolabı genişliği; eksi değer sağda"""
    a, b = -w / 2, w / 2
    if boy:
        g = abs(boy); cx = a + g / 2 if boy > 0 else b - g / 2; kutu(cx, 0, 0, g, d, 1.05, YOSUN, .006); kutu(cx, -d / 2 + .012, 1.05, g - .02, .012, .004, SIYAH, 0)
        if g > .9: kutu(cx, 0, 1.05, .008, d - .02, .003, SIYAH, 0)
        if boy > 0: a += g
        else: b -= g
    kutu((a + b) / 2, .01, 0, b - a, d - .04, .86, YOSUN, .004); kutu((a + b) / 2, 0, .86, b - a, d, .035, TAS, .006)
    if evye is not None: cukur(evye, -.01, .86, .56, .42, .045, METAL, .025, .17); kutu(evye, .22, .9, .03, .03, .22, SIYAH, .01); kutu(evye, .14, 1.1, .025, .2, .025, SIYAH, .01)
    if ocak is not None:
        kutu(ocak, 0, .893, .58, .5, .01, SIYAH, .004)
        for sx in (-.14, .14):
            for sy in (-.12, .12): silindir(ocak + sx, sy, .903, .085 if sx * sy > 0 else .065, .003, METAL, r=0); silindir(ocak + sx, sy, .9045, .075 if sx * sy > 0 else .055, .003, SIYAH, r=0)
def dolapdizi(w): tezgah(w)
def banyodolabi(w=1.2, n=1, d=.5):
    kutu(0, .01, .25, w, d - .03, .55, YOSUN, .006); kutu(0, 0, .8, w, d, .04, TAS, .006)
    for i in range(n):
        x = -w / 2 + w / n * (i + .5); cukur(x, -.02, .84, .5, .34, .1, SERAMIK, .02, .09, True); kutu(x, .19, .84, .03, .03, .24, SIYAH, .01); kutu(x, .12, 1.06, .022, .15, .022, SIYAH, .008)
    silindir(w / 2 - .1, .1, .84, .03, .14, HARDAL); kutu(0, d / 2 - .01, .9, w * .7, .015, .5, CAM, .003)
def klozet():
    kutu(0, .24, 0, .42, .14, 1., TAS, .006); kutu(0, .24, 1., .2, .05, .008, SIYAH, .003)
    bm = bmesh.new(); N = 48
    def halka(k, z): return [bm.verts.new((math.cos(2 * math.pi * i / N) * .185 * k, -.07 + (math.sin(2 * math.pi * i / N) * (.27 if math.sin(2 * math.pi * i / N) < 0 else .22)) * k, z)) for i in range(N)]
    h = [halka(.8, .1), halka(1, .36), halka(1, .43), halka(.95, .45)]
    for a, b in zip(h, h[1:]):
        for i in range(N): bm.faces.new((a[i], a[(i + 1) % N], b[(i + 1) % N], b[i]))
    bm.faces.new(h[-1]); me = bpy.data.meshes.new('kl'); bm.to_mesh(me); bm.free(); ekle(me, SERAMIK, False); kutu(0, .12, .43, .3, .06, .035, SERAMIK, .012)
def dus(w=1.1, d=1.05, cam='sol'):
    """Köşe duşu: sırtı +y ve +x (ya da -x) duvarda"""
    kutu(0, 0, .0, w, d, .025, TAS, .005); kutu(0, d / 2 - .12, .025, w * .6, .05, .006, SIYAH, .002); c = -1 if cam == 'sol' else 1
    kutu(0, -d / 2, .02, w, .02, 1.05, CAM, .003); kutu(c * w / 2, .0, .02, .02, d, 1.05, CAM, .003)
    kutu(0, -d / 2, 1.07, w, .026, .015, SIYAH, 0); kutu(c * w / 2, 0, 1.07, .026, d, .015, SIYAH, 0); silindir(-c * (w / 2 - .32), .05, .98, .13, .015, SIYAH); kutu(-c * (w / 2 - .15), .05, 1., .32, .022, .022, SIYAH, 0)
def kuvet(w=1.7, d=.72, oval=False):
    cukur(0, 0, 0, w, d, .56, SERAMIK, .06 if not oval else .05, .4, oval)
    if oval: kutu(0, d / 2 + .07, 0, .03, .03, .85, SIYAH, .01); kutu(0, d / 2 - .02, .84, .025, .2, .025, SIYAH, .01)
    else: kutu(w / 2 - .1, d / 2 - .05, .56, .16, .03, .05, SIYAH, .01); silindir(w / 2 - .32, 0, 1., .12, .015, SIYAH); kutu(w / 2 - .14, 0, 1.02, .34, .02, .02, SIYAH, 0)
def makine(): kutu(0, 0, 0, .6, .6, .85, BEYAZ, .02); kutu(0, -.26, .85, .56, .07, .006, METAL, .002); kutu(0, .02, .85, .5, .42, .004, SERAMIK, .002)
def yaprak(x, y, z, r, n=70):
    bm = [bmesh.new() for _ in YAP]
    for i in range(n):
        a = random.uniform(0, 2 * math.pi); e = random.random() ** .6; b = bm[i % 3]; L = r * random.uniform(.5, .8); g = L * .3; q = r * e * .55; c, s = math.cos(a), math.sin(a); z0 = z + (1 - e) * r * 1.1; al = -.35 * e
        v = [b.verts.new((x + c * (q + u) - s * t, y + s * (q + u) + c * t, z0 + u * al + h)) for u, t, h in ((0, 0, 0), (L * .45, g, .012), (L, 0, -.02), (L * .45, -g, .012))]; b.faces.new(v)
    for b, m in zip(bm, YAP): me = bpy.data.meshes.new('yp'); b.to_mesh(me); b.free(); ekle(me, m, False)
def bitki(r=.3, m=None): silindir(0, 0, 0, .15, .3, m or SAKSIB, ust=1.2); silindir(0, 0, .285, .155, .02, TOPRAK, r=0); yaprak(0, 0, .45, r)
def hali(w, d, m=None, yuv=False):
    if yuv: silindir(0, 0, .002, w / 2, .014, m or HALI, r=.004)
    else: kutu(0, 0, .002, w, d, .014, m or HALI, .004)
    if not yuv:
        for s in (-1, 1): kutu(0, s * (d / 2 - .07), .016, w - .1, .02, .002, JUT if m is not JUT else KETEN, 0)
def konsol(w=1.4, d=.4, tv=False):
    kutu(0, 0, .12, w, d, .42, MESE, .01); kutu(-w * .3, 0, .54, .2, .15, .04, KITAP[3], .003); silindir(w * .33, 0, .54, .07, .16, SAKSIB)
    if tv: kutu(0, .06, .56, min(w - .2, 1.2), .04, .5, SIYAH, .006)
def sifonyer(): kutu(0, 0, 0, 1., .45, .85, MESE, .01); silindir(-.3, 0, .85, .07, .14, SAKSIB); kutu(.2, 0, .85, .28, .18, .03, KITAP[1], .003); silindir(.32, .05, .85, .05, .1, HARDAL)
def calisma(w=1.3, d=.62, san=True):
    kutu(0, 0, .7, w, d, .035, MESE, .012); kutu(-.02, -.04, .735, .34, .23, .012, METAL, .005); kutu(-.02, .1, .735, .34, .012, .2, SIYAH, .003); silindir(w / 2 - .17, .12, .735, .07, .02, SIYAH); silindir(w / 2 - .17, .12, .9, .09, .07, HARDAL, ust=.6); kutu(-w / 2 + .18, .06, .735, .18, .24, .04, KITAP[2], .003)
    if san: alt(sandalye, 0, -d / 2 - .1, 180)
def portmanto(w):
    kutu(0, 0, 0, w * .34, .42, 1.04, YOSUN, .006); kutu(w * .34, 0, 0, w * .32, .42, 1.04, YOSUN, .006); kutu(-w * .34, 0, 0, w * .32, .42, .46, MESE, .008); kutu(-w * .34, .19, .46, w * .32, .03, .58, MESE, .003)
    kutu(-w * .34, -.02, .46, w * .29, .34, .05, GRIA, .02); kutu(w * .17, 0, 1.04, .008, .4, .003, SIYAH, 0); kutu(0, -.2, 1.04, w * .33, .01, .004, SIYAH, 0); kutu(w * .34, -.2, 1.04, w * .31, .01, .004, SIYAH, 0)
    for i in range(3): kutu(-w * .34 + (i - 1) * .13, .11, .62, .07, .16, .38, (GRI, HARDAL, YOSUNK)[i], .03)
def ada(w, d): kutu(0, 0, 0, w - .1, d - .2, .86, MESE, .006); kutu(0, 0, .86, w, d, .04, TAS, .01); silindir(-.3, .05, .9, .15, .06, SAKSIB, ust=1.3); [yumusak(-.3 + a, .05 + b, .92, .08, .08, .08, HARDAL, 1) for a, b in ((-.05, 0), (.05, .03), (0, -.05))]; kutu(.4, 0, .9, .36, .24, .02, KOYUM, .008)
def bistro(n=2, w=.65): masa(w, w, yuv=True); [alt(sandalye, math.sin(a) * (w / 2 + .17), math.cos(a) * (w / 2 + .17), math.degrees(a)) for a in ([math.pi / 2, -math.pi / 2] if n == 2 else [math.pi / 4 + i * math.pi / 2 for i in range(n)])]
def puf(): yumusak(0, 0, 0, .78, .78, .5, GRIA, 1)
def oyuncak(): kutu(0, 0, 0, .95, .32, .5, MESE, .01); [kutu(-.35 + i * .17, 0, .5, .1, .14, .1, KITAP[i], .01) for i in range(5)]
def tabureahsap(): kutu(0, 0, 0, .34, .26, .42, MESE, .012); kutu(0, 0, .42, .28, .2, .05, YASTIK, .02)
def ahsapkoltuk(): kutu(0, 0, .25, .68, .7, .06, MESE, .02); kutu(0, -.03, .31, .56, .58, .12, KETEN, .05, 5); kutu(0, .3, .3, .58, .14, .45, KETEN, .06, 5); [kutu(s * .32, 0, .3, .07, .7, .26, MESE, .02) for s in (-1, 1)]; yumusak(0, .15, .44, .38, .15, .3, HARDAL)

def alt(fn, x, y, don=0, *a, **k):
    global M; eski = M; M = M @ Matrix.Translation((x, y, 0)) @ Matrix.Rotation(-math.radians(don), 4, 'Z'); fn(*a, **k); M = eski
def koy(fn, x, y, don=0, *a, **k): alt(fn, x, -y, don, *a, **k)
def duvar(x0, y0, x1, y1, h=1.1, m=None): kutu((x0 + x1) / 2, -(y0 + y1) / 2, 0, abs(x1 - x0), abs(y1 - y0), h, SIVA, 0); kutu((x0 + x1) / 2, -(y0 + y1) / 2, h, abs(x1 - x0), abs(y1 - y0), .006, m or KESIT, 0)

# ---------- kabuk ----------
D, I, G = .24, .1, .9
def boslukla(a, b, kes):
    p = a
    for k0, k1 in sorted(kes): yield p, k0; p = k1
    yield p, b
od = plan['odalar']; bx, be = plan['balkon']
for o in od:
    ad, x, y, e, b = o[:5]; islak = any(t in ad for t in ('anyo', 'Çamaşır')); kutu(x + e / 2, -(y + b / 2), -.05, e, b, .05, KARO if islak else PARKE, 0)
# dış duvarlar ve pencereler
ust, altk = [], []
for o in od:
    ad, x, y, e, b = o[:5]
    if 'Antre' in ad or ad == 'Hol': continue
    s = 'Salon' in ad; oran = .72 if s else (.3 if 'anyo' in ad else .44); w = e * oran; c = x + e / 2
    if s: a0, a1 = max(x + .3, bx + .1), min(x + e - .3, bx + be - .1)
    else: a0, a1 = c - w / 2, c + w / 2
    if y == 0: ust.append((a0, a1, s))
    elif y + b > BOY - .01: altk.append((a0, a1, s))
gx = (1, 2) if TIP == 'Fidan' else None; gy = None if gx else (plan['giris'] - .5, plan['giris'] + .5)
for L, yy0, yy1 in ((ust, -D, 0), (altk, BOY, BOY + D)):
    kes = [(a, b) for a, b, _ in L] + ([gx] if gx and L is altk else [])
    for a, b in boslukla(-D, EN + D, kes): duvar(a, yy0, b, yy1)
    ym = (yy0 + yy1) / 2
    for a, b, s in L:
        if not s: duvar(a, yy0, b, yy1, .78, TAS)
        z = .05 if s else .78; n = 3 if s else 2; kutu((a + b) / 2, -ym, z, b - a, .07, .03, SIYAH, 0); kutu((a + b) / 2, -ym, 1.08, b - a, .07, .03, SIYAH, 0); kutu((a + b) / 2, -ym, z, b - a, .02, 1.08 - z, CAM, 0)
        for i in range(n + 1): kutu(a + (b - a) / n * i, -ym, z, .05, .08, 1.115 - z, SIYAH, 0)
        if s: kutu((a + b) / 2, -ym, -.04, b - a, D, .05, TAS, 0)
for a, b in boslukla(0, BOY, [gy] if gy else []): duvar(-D, a, 0, b)
duvar(EN, 0, EN + D, BOY)
# iç duvarlar: yatay olanlar kapı boşluğuyla, dikey olanlar tek parça
yat, dik = {}, {}
for o in od:
    ad, x, y, e, b = o[:5]
    if y > 0: yat.setdefault(round(y, 3), []).append((x, x + e))
    if x > 0: dik.setdefault(round(x, 3), []).append((y, y + b))
kapy, kapx = {}, {}
for o in od:
    if len(o) < 7: continue
    ad, x, y, e, b, ken, k = o
    if ken == 'sol': kapx.setdefault(round(x, 3), []).append((k, k + G))
    else: kapy.setdefault(round(y + b if ken == 'alt' else y, 3), []).append((k, k + G))
for y, L in yat.items():
    for a, b in boslukla(min(q[0] for q in L), max(q[1] for q in L), kapy.get(y, [])): duvar(a, y - I / 2, b, y + I / 2)
for x, L in dik.items():
    for q in set(L):
        for a, b in boslukla(q[0], q[1], [t for t in kapx.get(x, []) if q[0] <= t[0] < q[1]]): duvar(x - I / 2, a, x + I / 2, b, 1.104)
def kapi(hx, hy, ax, ay, bx_, by_, g=G):
    """Menteşe (hx,hy); açık kanat a yönünde, kapalı kanat b yönünde"""
    kutu(hx + ax * g / 2 + bx_ * .02, -(hy + ay * g / 2 + by_ * .02), 0, abs(ax) * g or .04, abs(ay) * g or .04, 1.08, MESE, .003); N = 40; bm = bmesh.new(); r = []
    for i in range(N + 1):
        t = math.pi / 2 * i / N; r.append([bm.verts.new((hx + (ax * math.cos(t) + bx_ * math.sin(t)) * q, -(hy + (ay * math.cos(t) + by_ * math.sin(t)) * q), .03)) for q in (g - .012, g + .006)])
    for p, q in zip(r, r[1:]): bm.faces.new((p[0], p[1], q[1], q[0]))
    me = bpy.data.meshes.new('yay'); bm.to_mesh(me); bm.free(); ekle(me, KESIT, False)
for o in od:
    if len(o) < 7: continue
    ad, x, y, e, b, ken, k = o
    if ken == 'sol': kapi(x, k, 1, 0, 0, 1); kutu(x, -(k + G / 2), -.045, I, G, .05, TAS, 0)
    else:
        yy = y + b if ken == 'alt' else y; kapi(k, yy, 0, -1 if ken == 'alt' else 1, 1, 0); kutu(k + G / 2, -yy, -.045, G, I, .05, MESE, 0)
if gx: kutu(1.5, -(BOY + D / 2), -.045, 1, D, .05, TAS, 0); kapi(gx[0], BOY, 0, -1, 1, 0, .98)
else: kutu(-D / 2, -plan['giris'], -.045, D, 1, .05, TAS, 0); kapi(0, gy[1], 1, 0, 0, -1, .98)
# balkon
kutu(bx + be / 2, .7 + D / 2 - .06, -.1, be, 1.4 - D + .12, .06, DESTE, 0)
for x0, y0, x1, y1 in ((bx, -1.46, bx + be, -1.4), (bx - .06, -1.46, bx, -D), (bx + be, -1.46, bx + be + .06, -D)):
    kutu((x0 + x1) / 2, -(y0 + y1) / 2, .95, x1 - x0, y1 - y0, .05, MESE, .004)
    u = max(x1 - x0, y1 - y0); n = int(u / .11)
    for i in range(n + 1): t = i / n; kutu(x0 + (x1 - x0) * t if x1 - x0 > .1 else (x0 + x1) / 2, -(y0 + (y1 - y0) * t if y1 - y0 > .1 else (y0 + y1) / 2), 0, .035, .035, .95, MESE, 0)

# ---------- döşeme ----------
def perde(x, w): [silindir(x - w / 2 + i * .055, -.09, .02, .035, 1.03, KETEN, r=0) for i in range(int(w / .055))]
def yataklik(x, y, don, w=1.6, **k):
    """Çift kişilik yatak ve iki komodin; x,y yatağın ortası"""
    koy(yatak, x, y, don, w, **k); a = math.radians(don)
    for s in (-1, 1):
        u, v = s * (w / 2 + .32), -.82; koy(komodin, x + u * math.cos(a) - v * math.sin(a), y + u * math.sin(a) + v * math.cos(a), don)
exec(open(__file__.replace('kat_plani.py', 'kat_plani_esya.py')).read())
DOSE[TIP]()

# ---------- ışık, kamera, çizim ----------
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (1, .985, .96, 1); bg.inputs[1].default_value = .92
g = bpy.data.lights.new('g', 'SUN'); g.energy = 2.1; g.angle = math.radians(9); g.color = (1, .95, .87); go = bpy.data.objects.new('g', g); go.rotation_euler = (math.radians(-21), math.radians(-19), 0); S.collection.objects.link(go)
VX, VY, VW, VH = -.3, -1.55, EN + .6, BOY + 1.55 + .3
c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = max(VW, VH); co = bpy.data.objects.new('c', c); co.location = (VX + VW / 2, -(VY + VH / 2), 20); S.collection.objects.link(co); S.camera = co
r = S.render; r.engine = 'CYCLES'; S.cycles.samples = ORNEK; S.cycles.use_denoising = True; S.cycles.denoiser = 'OPENIMAGEDENOISE'; S.cycles.max_bounces = 5; S.cycles.use_adaptive_sampling = True
r.film_transparent = True; r.resolution_x = round(VW * PX); r.resolution_y = round(VH * PX); r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'
S.view_settings.view_transform = 'Standard'; S.view_settings.exposure = -.12
r.filepath = f'{CIKTI}/{TIP}.png'; bpy.ops.render.render(write_still=True); print('viewBox', VX, VY, VW, VH)
