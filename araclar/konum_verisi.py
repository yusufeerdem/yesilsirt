"""OSRM yol çizgilerini sadeleştirip kaynak/veri.mjs içindeki yakinYerler listesini yazar"""
rot={
'orman':r"wsnyF_`dqD@r@C~@Qf@Kd@Qd@l@ZXHRHJHDL?`A?x@Bn@",
'durak':r"wsnyF_`dqD@r@C~@Qf@Kd@Qd@l@ZXHRHJHDL?`A?x@Bp@Q?OFm@f@_@ZSNe@`@{Bb@g@FGRXj@HNVf@NZPr@lED??",
'vadi':r"wsnyF_`dqD@r@C~@Qf@Kd@Qd@l@ZXHRHJHDL?`A?x@Bp@`@Ll@A\?v@Er@Af@BXAREFEROPMVEVBn@Dd@BV@pAArAB^Lj@b@n@`Ab@`@v@\TLVJH_BL@@WRe@@@HBB?AB",
'carsi':r"wsnyF_`dqD@r@C~@Qf@Kd@Qd@l@ZXHRHJHDL?`A?x@Bp@Q?OFm@f@_@ZSNe@`@{Bb@g@FGRXj@HNVf@WTM^Mt@EXu@pD^f@a@hAEH~@bAXZANI^ALdAt@t@d@ViALS@D",
'okul':r"wsnyF_`dqDAQ?eEHgB@SDcB@iA?]?{@@UFMNEVDH^NT`@`@b@Pn@Pp@Br@Ft@Th@BpABXDh@N\Jz@X\BRCLCNe@LWTS\QfAGt@DpAj@f@TVBVClAUnAKb@@pAb@|@\QbEEzDp@CjAKz@KjA?lAChABh@Bh@?ChBEbBCvAClB?HEdA@d@?d@?H?dA?P?z@ABAB?D?D[`DWhCKn@UpAWrAgAjEYjAHLFLHDJ?b@S`@SP`@XTTRf@`@x@v@hAtA",
'metro':r"wsnyF_`dqDAQ?eEHgB@SDcB@iA?]?{@@UFMNEVDH^NT`@`@b@Pn@Pp@Br@Ft@Th@BpABXDh@N\Jz@X\BRCLCNe@LWTS\QfAGt@DpAj@f@TVBVClAUnAKb@@pAb@|@\QbEEzDp@CjAKz@KjA?lAChABh@Bh@?ChBEbBCvAClB?HEdA@d@?d@?H?dA?P?z@ABAB?D?D?D@BBDB@B@D?BABA@C@C@CLMHMZq@nB_D`@q@HMrAqBT]hAkCz@iBnAqEDOl@kA`BkCv@kAVWz@q@`B}AxBuBPUNUn@_B`AeCNMT@L@H@vATH@VBp@j@v@l@dDtBtC`BlAR|Ah@hA\|@XPHhAd@LF`Gf@`@J\HPF`@XTRb@f@j@hADHLNJNPRx@t@\VZTn@b@NJr@^JFr@`@LHVJ`@BTAFCZCLAF@F?FBJD?@",
'yol':r"wsnyF_`dqDAQ?eEHgB@SDcB@iA?]?{@@UFMNEVDH^NT`@`@b@Pn@Pp@Br@Ft@Th@BpABXDh@N\Jz@X\BRCLCNe@LWTS\QfAGt@DpAj@f@TVBVClAUnAKb@@pAb@|@\t@LfAT`AF`ACpABbAZ~@`@TRCF?F?F@FDFBDFBD?FADEDG@I@IAGAAEKAi@YyCM}AAq@Fe@J_@LSPQx@k@zBoAzAoAbBgBn@g@b@g@FEx@k@~@i@vB}@jCs@`C_@pAK`ACrA?vCF`ABhEFnA?bBK|@Kz@Un@Sl@YvAs@|@m@dBkB|@kAf@y@`@g@v@gBXg@TSVIREVCXENIZc@jAuAu@yAkDiEWp@Sr@Mr@ANAN?L@L@LDNBJJTDPBJBH?JAJANCPIXOb@e@hBe@~@s@nAeAvAi@h@eA`AiAt@gAf@cA\sAXaAJwAFoA?qACcDIkCEiB?{@@q@Dq@HsARoAViAZsAh@aAd@cAh@cBlAcBnAa@ZyAfAoCjBkAj@gBd@OF{A^i@@QESIOSKSEQCQAUB[FWJUJOZY^MXCVBXHXNVXNZNd@Jn@TlBLlAHz@Fn@Fz@"}
def coz(s):
    i=0;la=lo=0;o=[]
    while i<len(s):
        r=[]
        for _ in 0,1:
            sh=b=0
            while 1:
                c=ord(s[i])-63;i+=1;b|=(c&31)<<sh;sh+=5
                if c<32:break
            r.append(~(b>>1) if b&1 else b>>1)
        la+=r[0];lo+=r[1];o.append((la/1e5,lo/1e5))
    return o
def sade(p,e=1.5e-5):
    if len(p)<3:return p
    (a,b),(c,d)=p[0],p[-1];n=((c-a)**2+(d-b)**2)**.5
    m=[abs((x-a)*(d-b)-(y-b)*(c-a))/n if n>1e-8 else ((x-a)**2+(y-b)**2)**.5 for x,y in p];k=max(range(len(p)),key=lambda i:m[i])
    return sade(p[:k+1])[:-1]+sade(p[k:]) if m[k]>e else [p[0],p[-1]]
yer=[('orman','Çekmeköy Kent Ormanı','agac','250 m','3 dk yürüyüş'),('durak','Numan Caddesi otobüs durağı','durak','670 m','9 dk yürüyüş'),('vadi','Serindere Yaşam Vadisi','agac','890 m','12 dk yürüyüş'),('carsi','Köroğlu Caddesi dükkânları','carsi','950 m','13 dk yürüyüş'),('okul','Çekmeköy İlkokulu ve Ortaokulu','okul','2,5 km','5 dk araçla'),('metro','M5 Çekmeköy metro istasyonu','metro','4,1 km','7 dk araçla'),('yol','Kuzey Marmara Otoyolu bağlantısı','yol','5,9 km','10 dk araçla')]
L=[]
for k,ad,sm,u,su in yer:
    r=sade(coz(rot[k]));print(k,len(r),r[-1])
    L.append(f"  {{ ad: '{ad}', simge: '{sm}', uzaklik: '{u}', sure: '{su}', rota: [{', '.join(f'[{a:.5f}, {b:.5f}]' for a,b in r)}] }},")
p='kaynak/veri.mjs';s=open(p).read()
s=s.replace("adres: 'Yeşilsırt Mahallesi, Kozalak Yolu No:\\u00a01, Kuzeykent'","adres: 'Merkez Mahallesi, Numan Caddesi, Çekmeköy, İstanbul'")
a=s.index('export const yakinYerler');b=s.index('\n];',a)+4
bas='' if 'projeKonumu' in s else "// Temsili konum: Çekmeköy'de, kent ormanının karşısında boş bir yamaç. Uzaklık, süre ve yol çizgisi OpenStreetMap yol verisinden (OSRM), 23 Aralık 2026\nexport const projeKonumu = [41.0413, 29.1905];\n"
open(p,'w').write(s[:a]+bas+"export const yakinYerler = [\n"+'\n'.join(L)+"\n];\n"+s[b:])
