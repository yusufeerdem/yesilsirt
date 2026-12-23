"""Vaziyet planını yatık kuş bakışı 3B görsel olarak çizer (Blender). python3 araclar/vaziyet_3b.py olcu.json cikti.png [ornek] [px/birim]
1 plan birimi yaklaşık yarım metredir. Zemindeki (x, y) noktası görselde (x, y*cos(EGIM) + kayma) olur."""
import bpy, bmesh, json, math, random, sys
from mathutils import Matrix, Vector
D = json.load(open(sys.argv[1])); CIKTI = sys.argv[2]; ORNEK = int(sys.argv[3]) if len(sys.argv) > 3 else 64; PX = float(sys.argv[4]) if len(sys.argv) > 4 else 2
random.seed(5); K = .1; EGIM = math.radians(30); UST = 108.3  # görünen en kuzey nokta y = -UST
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; M = Matrix.Identity(4)
def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]; return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]
def mal(ad, a, b=None, olcek=1., puruz=.85, isik=0, kabart=0, uc=None):
    m = bpy.data.materials.new(ad); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; p = next(x for x in n if x.type == 'BSDF_PRINCIPLED')
    p.inputs['Base Color'].default_value = lin(a); p.inputs['Roughness'].default_value = puruz
    if isik: p.inputs['Emission Color'].default_value = lin(a); p.inputs['Emission Strength'].default_value = isik
    if b:
        g = n.new('ShaderNodeNewGeometry'); t = n.new('ShaderNodeTexNoise'); l.new(g.outputs['Position'], t.inputs['Vector']); t.inputs['Scale'].default_value = olcek; t.inputs['Detail'].default_value = 8; t.inputs['Roughness'].default_value = .65
        r = n.new('ShaderNodeValToRGB'); l.new(t.outputs[0], r.inputs[0]); e = r.color_ramp.elements; e[0].position = .36; e[1].position = .64; e[0].color = lin(a); e[1].color = lin(b)
        if uc: x = e.new(.5); x.color = lin(uc)
        l.new(r.outputs[0], p.inputs['Base Color'])
        if kabart: u = n.new('ShaderNodeBump'); u.inputs['Strength'].default_value = kabart; u.inputs['Distance'].default_value = .1; l.new(t.outputs[0], u.inputs['Height']); l.new(u.outputs[0], p.inputs['Normal'])
    return m
def yaprakmal(ad, a, b):
    """Her ağaca biraz ayrı ton"""
    m = bpy.data.materials.new(ad); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; p = next(x for x in n if x.type == 'BSDF_PRINCIPLED'); p.inputs['Roughness'].default_value = .8
    o = n.new('ShaderNodeObjectInfo'); r = n.new('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].color = lin(a); e[1].color = lin(b); l.new(o.outputs['Random'], r.inputs[0]); l.new(r.outputs[0], p.inputs['Base Color']); return m
ORTAN = mal('ortan', '#5A5A3C', '#6F744A', .9, kabart=.8); CAYIR = mal('cayir', '#718247', '#A39C68', .28, kabart=.7, uc='#858E52'); CIM = mal('cim', '#7B9149', '#93A458', .5, kabart=.4)
CAKIL = mal('cakil', '#CDBB9B', '#BCA986', 6); TAS = mal('tas', '#D9D1C0', '#CBC2AF', 3, .8); TASK = mal('taskoyu', '#A79F8E', '#8F8878', 4); ASFALT = mal('asfalt', '#5C5F5E', '#525554', 3); KALDIRIM = mal('kaldirim', '#B9B5AB', '#ABA79C', 5)
CIZGI = mal('cizgi', '#F2F0E8'); CATI = mal('cati', '#6E7375', '#646A6C', 1.5); CATIK = mal('catik', '#C9C8C2'); AHSAP = mal('ahsap', '#B98C60', '#A67A50', 5); CAM = mal('cam', '#26343A', '#34474D', 1.2, .15); SICAK = mal('sicak', '#F4C27A', isik=.5)
KUM = mal('kum', '#D9BE8B', '#CBAE79', 4); KOYU = mal('koyu', '#1B211F'); YCATI = mal('ycati', '#7D9150', '#93A05C', 2, kabart=.5); GOVDE = mal('govde', '#6A4E38'); METAL = mal('metal', '#3A4040', puruz=.4); SARI = mal('sari', '#E0A526')
IGNE = [yaprakmal('igne1', '#3A5A35', '#5F7F44'), yaprakmal('igne2', '#476638', '#718C4A')]; YAP = yaprakmal('yap', '#6B8A3E', '#9DB058'); CALI = yaprakmal('cali', '#5F7540', '#9A9C5C')
def nesne(me, m, mat=None, yumusak=False):
    if m: me.materials.append(m)
    if yumusak:
        for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new('n', me); S.collection.objects.link(o); o.matrix_world = Matrix.Scale(K, 4) @ (mat or M); return o
def kutu(x, y, z, w, d, h, m, r=0):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=(w, d, h), verts=bm.verts); bmesh.ops.translate(bm, vec=(x, y, z + h / 2), verts=bm.verts)
    if r: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=r, segments=2, profile=.5, affect='EDGES')
    me = bpy.data.meshes.new('k'); bm.to_mesh(me); bm.free(); return nesne(me, m)
def disk(x, y, z, r, h, m, ust=1., n=48):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=r * ust, depth=h); bmesh.ops.translate(bm, vec=(x, y, z + h / 2), verts=bm.verts); me = bpy.data.meshes.new('d'); bm.to_mesh(me); bm.free(); return nesne(me, m)
def alan(nk, z, m):
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x, -y, z)) for x, y in nk]); bmesh.ops.triangulate(bm, faces=[f]); bm.normal_update()
    for f in bm.faces:
        if f.normal.z < 0: f.normal_flip()
    me = bpy.data.meshes.new('a'); bm.to_mesh(me); bm.free(); return nesne(me, m)
def serit(nk, w, z, m, kapali=False, kay=0, a=0, b=None):
    """Yol: çok noktalı çizgi boyunca w genişliğinde şerit"""
    nk = [p for i, p in enumerate(nk) if i == 0 or math.dist(p, nk[i - 1]) > .05][a:b]; n = len(nk); bm = bmesh.new(); r = []
    for i, (x, y) in enumerate(nk):
        p, q = (nk[i - 1] if i or kapali else nk[i]), (nk[(i + 1) % n] if i < n - 1 or kapali else nk[i]); dx, dy = q[0] - p[0], q[1] - p[1]; u = math.hypot(dx, dy) or 1; nx, ny = -dy / u, dx / u
        r.append([bm.verts.new((x + nx * (kay + s * w / 2), -(y + ny * (kay + s * w / 2)), z)) for s in (1, -1)])
    for i in range(n if kapali else n - 1): p, q = r[i], r[(i + 1) % n]; bm.faces.new((p[0], p[1], q[1], q[0]))
    bm.normal_update()
    for f in bm.faces:
        if f.normal.z < 0: f.normal_flip()
    me = bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free(); return nesne(me, m)
def yer(x, y, don=0):
    global M; M = Matrix.Translation((x, -y, 0)) @ Matrix.Rotation(-math.radians(don), 4, 'Z')
def sifir(): global M; M = Matrix.Identity(4)

# ---------- zemin ----------
alan([(-400, -500), (1260, -500), (1260, 1100), (-400, 1100)], -.4, CAYIR)
alan([(-400, -500), (1260, -500)] + [(1260, 160)] + [tuple(p) for p in reversed(D['orman'])] + [(-400, 150)], -.2, ORTAN)
alan(D['park'][:-1], .1, CIM)
c = D['cadde']; c = [(-400, c[0][1] + 40)] + c + [(1260, c[-1][1] - 40)]
serit(c, 42, .2, KALDIRIM); serit(c, 27, .5, ASFALT); serit(c, 1, .7, CIZGI, kay=12); serit(c, 1, .7, CIZGI, kay=-12)
yol = [c[0]]; 
for p in c[1:]:
    while math.dist(yol[-1], p) > 2: t = 2 / math.dist(yol[-1], p); yol.append((yol[-1][0] + (p[0] - yol[-1][0]) * t, yol[-1][1] + (p[1] - yol[-1][1]) * t))
for i in range(0, len(yol) - 6, 11): serit(yol, 1.1, .7, CIZGI, a=i, b=i + 6)
for p in D['patikalar']: serit(p, 5.4, .3, CAKIL)
for p in D['icYol']: serit(p, 5, .32, CAKIL)
serit(D['yuruyus'][:-1], 9.5, .34, TASK, True); serit(D['yuruyus'][:-1], 8, .45, CAKIL, True)
serit(D['alle'], 17, .3, TASK); serit(D['alle'], 14.5, .5, CAKIL)
mx, my = D['M']; disk(mx, -(my - 4), 0, 20, .7, TASK); disk(mx, -(my - 4), .7, 18, .2, CAKIL); disk(mx, -(my - 4), .7, 6.5, 2.2, TAS); disk(mx, -(my - 4), 2.9, 5.6, .2, CIM)

# ---------- bitkiler ----------
def ladin(boy, r, kat):
    """İğne yapraklı: her katta aşağı sarkan dal kanatları"""
    bm = bmesh.new()
    for k in range(kat):
        t = k / (kat - 1); z = boy * (.14 + .84 * t); q = r * (1 - t) ** .85 * random.uniform(.85, 1.1) + .35; n = 11 if t < .7 else 7; f = random.random() * 6
        for i in range(n):
            a = f + 2 * math.pi * i / n + random.uniform(-.2, .2); L = q * random.uniform(.75, 1.15); w = .42 * L * 5.5 / n + .25; ca, sa = math.cos(a), math.sin(a); d = boy * .055 * (1.2 - t * .5)
            v = [bm.verts.new((ca * u - sa * s, sa * u + ca * s, z + h)) for u, s, h in ((0, 0, d * .9), (L * .55, w, -d * .1), (L, 0, -d * .9), (L * .55, -w, -d * .1))]; bm.faces.new((v[0], v[1], v[2])); bm.faces.new((v[0], v[2], v[3]))
    me = bpy.data.meshes.new('ladin'); bm.to_mesh(me); bm.free(); return me
def cam(boy, r):
    """Çam: çıplak gövde, tepede kümeler"""
    bm = bmesh.new()
    for i in range(15):
        t = random.random(); z = boy * (.45 + .52 * t); q = r * (1.05 - t * .75) * random.uniform(.2, 1); a = random.random() * 6.28; cx, cy, R = math.cos(a) * q, math.sin(a) * q, r * random.uniform(.34, .5)
        for _ in range(34):
            d = Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(.25, .7))).normalized(); p = Vector((cx, cy, z)) + Vector((d.x * R, d.y * R, d.z * R * .6)); s = R * .5; e = d.orthogonal().normalized(); g = d.cross(e); w = random.random() * 6.28
            bm.faces.new([bm.verts.new(p + (e * math.cos(w + j * 2.1) + g * math.sin(w + j * 2.1)) * s + d * random.uniform(-.2, .3) * s) for j in range(3)])
    me = bpy.data.meshes.new('cam'); bm.to_mesh(me); bm.free(); return me
def yaprakli(boy, r, n=620):
    bm = bmesh.new(); kume = [(random.gauss(0, .42) * r, random.gauss(0, .42) * r, boy * random.uniform(.45, .86), r * random.uniform(.42, .62)) for _ in range(9)]
    for i in range(n):
        cx, cy, cz, R = kume[i % 9]; d = Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(.2, .9))).normalized(); p = Vector((cx, cy, cz)) + d * R; s = r * (.1 if n > 1000 else .15); e = d.orthogonal().normalized(); g = d.cross(e); w = random.random() * 6.28
        bm.faces.new([bm.verts.new(p + (e * math.cos(w + j * 1.57) + g * math.sin(w + j * 1.57)) * s * random.uniform(.7, 1.3) + d * random.uniform(-.4, .4) * s) for j in range(4)])
    me = bpy.data.meshes.new('yap'); bm.to_mesh(me); bm.free(); return me
def govdeli(me, m, boy, r):
    me.materials.append(m); me.materials.append(GOVDE); bm = bmesh.new(); bm.from_mesh(me); g = bmesh.ops.create_cone(bm, cap_ends=False, segments=7, radius1=r, radius2=r * .4, depth=boy); bmesh.ops.translate(bm, vec=(0, 0, boy / 2), verts=g['verts'])
    for f in {f for v in g['verts'] for f in v.link_faces}: f.material_index = 1
    bm.to_mesh(me); bm.free(); return me
LAD = [govdeli(ladin(h := random.uniform(30, 40), h * .2, 15), IGNE[i % 2], h * .9, .7) for i in range(7)]; CAMLAR = [govdeli(cam(h := random.uniform(28, 36), 7.2), IGNE[(i + 1) % 2], h * .85, .8) for i in range(6)]; YAPL = [govdeli(yaprakli(h := random.uniform(20, 27), 9.5, 1500), YAP, h * .6, .8) for i in range(6)]
CALM = [yaprakli(3.4, 3.2, 130) for _ in range(5)]
for me in CALM: me.materials.append(CALI)
def dik(me, x, y, s=1., z=0):
    o = bpy.data.objects.new('b', me); S.collection.objects.link(o); s *= random.uniform(.82, 1.16); o.matrix_world = Matrix.Scale(K, 4) @ Matrix.Translation((x, -y, z)) @ Matrix.Rotation(random.random() * 6.28, 4, 'Z') @ Matrix.Diagonal((s, s, s * random.uniform(.9, 1.12), 1))
A = D['agac']
for x, y in A['orman']: dik(random.choice(LAD if random.random() < .5 else CAMLAR), x, y)
for x, y in A['kenar']: u = random.random(); dik(random.choice(LAD if u < .3 else CAMLAR if u < .62 else YAPL), x, y, .92)
for x, y in A['parkAgac']: dik(random.choice(YAPL if random.random() < .8 else CAMLAR), x, y, .95)
for x, y in A['guney']: dik(random.choice(YAPL if random.random() < .5 else LAD), x, y, .95)
for x, y in A['cali']: dik(random.choice(CALM), x, y, random.uniform(.6, 1.2))
for i in range(6, len(yol) - 6, 17):  # cadde ağaçları
    (x, y), (x2, y2) = yol[i], yol[i + 1]; u = math.dist(yol[i], yol[i + 1]); nx, ny = -(y2 - y) / u, (x2 - x) / u
    for s in (-1, 1):
        px, py = x + nx * s * 18, y + ny * s * 18
        if s < 0 and (abs(px - 430) < 22 or abs(px - 214) < 20): continue
        dik(random.choice(YAPL), px, py, .62)
for _ in range(90):  # kayalar
    x, y = random.uniform(0, 860), random.uniform(90, 600); r = math.dist((x / 214, y / 138), (mx / 214, my / 138))
    if 1.03 < r < 1.5: disk(x, -y, -.5, random.uniform(.8, 2.4), random.uniform(1, 2.2), TASK, .6, 6)

# ---------- bloklar ----------
def blok():
    w, d, kat, h = 112, 46, 6, 6.2; H = kat * h
    kutu(0, 0, 0, w + 14, d + 24, 1.2, TASK, .3); kutu(0, 0, 1.2, w + 11, d + 21, .2, CAYIR); kutu(0, 0, 0, w, d, H, TAS); kutu(0, 0, H, w - 14, d - 9, 6, TAS)
    kutu(0, 0, H, w + .8, d + .8, .9, CATIK); kutu(0, 0, H + 6, w - 7, d - 2, 1.1, CATIK, .2); kutu(0, 0, H + 7.1, w - 9.5, d - 4.5, .25, CATI)
    for x, y, a, b in ((-34, 3, 13, 9), (30, -3, 16, 8), (4, 5, 8, 8)): kutu(x, y, H + 7.3, a, b, 2.6, CATIK, .3); kutu(x, y, H + 9.9, a - 2, b - 2, .3, KOYU)
    for i in range(5): kutu(-12 + i * 5.2, -11, H + 7.6, 4.6, 8, .4, CAM)
    for s in (-1, 1):
        for f in range(kat):
            z = f * h
            for x in (-35, 0, 35):
                kutu(x, s * d / 2, z + .8, 25, .8, 4.6, SICAK if random.random() < .1 else CAM)
                for u in (-6.2, 0, 6.2): kutu(x + u, s * (d / 2 + .5), z + .8, .5, .4, 4.6, METAL)
                if f: kutu(x, s * (d / 2 + 3.6), z - .5, 30, 7.4, 1, CATIK); kutu(x, s * (d / 2 + 7.1), z + .5, 30, .5, 1.9, AHSAP); [kutu(x + q * 14.8, s * (d / 2 + 3.6), z + .5, .5, 7, 1.9, AHSAP) for q in (-1, 1)]
                else: kutu(x, s * (d / 2 + 4), 1.3, 24, 7, .3, KALDIRIM)
            for x in (-17.5, 17.5): kutu(x, s * d / 2, z + 1, 2.6, .8, 4.2, CAM)
        for x in (-32, -10, 12, 34): kutu(x, s * (d - 9) / 2, H + 1.2, 14, .8, 4, CAM)
        for x in (-46, -28, 18, 46): kutu(x, s * (d / 2 + 9.6), 1.2, 12, 1.2, 1.6, TASK)
    for s in (-1, 1):
        for f in range(kat):
            for y in (-14, -4, 9): kutu(s * w / 2, y, f * h + 1.2, .8, 3, 4, SICAK if random.random() < .08 else CAM)
for b in D['bloklar']:
    yer(b['x'], b['y'], b['a']); blok(); m = M.copy()
    for _ in range(46):
        s = random.choice((-1, 1)); p = m @ Vector((random.uniform(-58, 58), s * random.uniform(31, 33.5), 0)); dik(random.choice(CALM), p.x, -p.y, .75, 1.2)
sifir()

# ---------- spor salonu, oyun alanları, otopark girişi, araçlar ----------
s = D['spor']; yer(s['x'], s['y'], s['a']); kutu(0, 0, 0, 84, 50, .7, KALDIRIM); kutu(0, 0, 0, 74, 40, 9.5, AHSAP); kutu(0, -20.2, 1, 64, .8, 7, CAM); [kutu(-32 + i * 8, -20.7, 1, .6, .5, 7, METAL) for i in range(9)]; [kutu(q * 37.2, 0, 2, .8, 28, 5, CAM) for q in (-1, 1)]
kutu(0, 0, 9.5, 80, 46, 1.4, CATIK, .3); kutu(0, 0, 10.9, 76, 42, .4, YCATI); [kutu(-24 + i * 16, 4, 11.2, 9, 14, 1.2, CATIK, .2) for i in range(4)]; [kutu(-24 + i * 16, 4, 12.4, 7.6, 12.6, .15, CAM) for i in range(4)]
for x, y, r in D['oyun']:
    yer(x, y); disk(0, 0, 0, r + 1.2, .9, AHSAP); disk(0, 0, .3, r, .75, KUM); q = r / 27
    kutu(-8 * q, 3 * q, 1, 7, 7, 8, AHSAP); disk(-8 * q, 3 * q, 9, 6.4, 5, CATI, .05, 4); o = kutu(0, 0, 0, 3, 13, .5, SARI); o.matrix_world = Matrix.Scale(K, 4) @ M @ Matrix.Translation((-8 * q, -6 * q, 4)) @ Matrix.Rotation(math.radians(32), 4, 'X')
    for u in (-6, 6): kutu(9 * q + u, 2 * q, 1, .7, .7, 8, GOVDE)
    kutu(9 * q, 2 * q, 8.6, 13.5, .7, .7, GOVDE); [kutu(9 * q + u, 2 * q, 3, 2.6, 1.2, .3, KOYU) for u in (-3, 3)]
    for i in range(5): disk(-4 + i * 3.4, -13 * q, 1, 1, 1 + i % 3 * .6, GOVDE, n=10)
yer(214, 600); L = 38
kutu(0, 14, 0, 26, 10, 7.5, TASK); kutu(0, 13, 7.5, 28, 13, .8, YCATI); kutu(0, 8.8, .4, 17, .6, 6, KOYU); kutu(0, -10, .1, 17, 38, .3, ASFALT); [kutu(0, -26 + i * 4, .4, 15, .7, .15, KALDIRIM) for i in range(9)]; [kutu(q * 10.2, -9, 0, 2.4, 36, 3, TASK) for q in (-1, 1)]
yer(430, 604); [kutu(q * 13, -26, 0, 8, 3, 5, TASK, .3) for q in (-1, 1)]; [kutu(q * 13, -26, 5, 8.6, 3.6, .5, CATIK) for q in (-1, 1)]; kutu(-24, -22, 0, 9, 9, 7, TAS); kutu(-24, -22, 7, 11, 11, .8, CATI); kutu(-24, -26.6, 2.5, 7, .4, 3, CAM); sifir()
R = [mal(f'ar{i}', h, puruz=.25) for i, h in enumerate(('#E9E9E6', '#8C2F28', '#39454D', '#A9AFB1', '#22392F'))]
for i, (k, yon) in enumerate(((60, 1), (118, -1), (205, 1), (262, 1), (300, -1), (372, 1), (424, -1))):
    k = min(k * 2 // 1, len(yol) - 8) % (len(yol) - 8); (x, y), (x2, y2) = yol[k], yol[k + 1]; u = math.dist(yol[k], yol[k + 1]); nx, ny = -(y2 - y) / u, (x2 - x) / u
    yer(x + nx * 6.2 * yon, y + ny * 6.2 * yon, math.degrees(math.atan2(y2 - y, x2 - x))); kutu(0, 0, .9, 9, 3.9, 1.7, R[i % 5], .5); kutu(-.4, 0, 2.5, 5, 3.4, 1.2, CAM, .4); kutu(-.4, 0, 3.6, 3.8, 3, .25, R[i % 5], .1)
sifir()
Y = D['yuruyus']
for i in range(0, 120, 6):  # aydınlatma ve banklar
    x, y = Y[i]; u = math.dist((x, y), (mx, my)); e = 1 + 7.5 / u; disk(mx + (x - mx) * e, -(my + (y - my) * e), 0, .35, 5, METAL, n=8); disk(mx + (x - mx) * e, -(my + (y - my) * e), 5, .8, .5, SICAK, n=10)
    if i % 12 == 0: e = 1 - 8 / u; yer(mx + (x - mx) * e, my + (y - my) * e, math.degrees(math.atan2(y - my, x - mx)) + 90); kutu(0, 0, .9, 6, 1.6, .4, AHSAP); kutu(0, .8, 1.3, 6, .3, 1.3, AHSAP); sifir()

# ---------- ışık, kamera ----------
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (.72, .84, 1, 1); bg.inputs[1].default_value = .8
g = bpy.data.lights.new('g', 'SUN'); g.energy = 4.2; g.angle = math.radians(1.6); g.color = (1, .91, .78); go = bpy.data.objects.new('g', g); go.rotation_euler = (math.radians(40), math.radians(-34), 0); S.collection.objects.link(go)
c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = 86; c.clip_end = 1000; co = bpy.data.objects.new('c', c); S.collection.objects.link(co); S.camera = co
ym = (700 / math.cos(EGIM)) / 2 - UST; co.rotation_euler = (EGIM, 0, 0); h = Vector((43, -ym * K, 0)); co.location = h + Vector((0, -math.sin(EGIM), math.cos(EGIM))) * 200
r = S.render; r.engine = 'CYCLES'; cy = S.cycles; cy.samples = ORNEK; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; cy.max_bounces = 4; cy.use_adaptive_sampling = True
r.resolution_x = round(860 * PX); r.resolution_y = round(700 * PX); r.image_settings.file_format = 'PNG'; S.view_settings.view_transform = 'Standard'; S.view_settings.exposure = .05
r.filepath = CIKTI; bpy.ops.render.render(write_still=True)
