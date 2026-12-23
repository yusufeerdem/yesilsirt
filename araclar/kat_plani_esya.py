# Dairelerin eşya düzeni; oda fotoğraflarındaki düzeni izler. koy(eşya, x, y, dönüş, ...)
def fidan():
    # salon ve mutfak
    koy(tezgah, .36, 1.75, 270, 3.1, .6, evye=.55, ocak=-.75, boy=-.65); koy(hali, 3.0, 2.0, 0, 2.3, 2.3)
    koy(kanepe, 1.95, 2.0, 270, 1.9); koy(sehpa, 3.0, 2.0, 0, .55, .85); koy(konsol, 4.33, 2.3, 90, 1.6, .38, tv=True); koy(bistro, 3.35, .62, 0, 2, .7); koy(bitki, 4.3, .32)
    # yatak odası
    koy(hali, 6.1, 1.85, 0, 1.9, 2.5); yataklik(5.74, 1.85, 270); koy(gardirop, 7.68, 2.05, 90, 3.6)
    # antre ve banyo
    koy(portmanto, 3.3, 4.5, 0, 2.2); koy(hali, 3.2, 5.6, 0, 2.2, .75, JUT)
    koy(bitki, .3, 6.2)
    koy(banyodolabi, 6.9, 4.52, 0, 1.3); koy(dus, 7.42, 5.95, 180, 1.05, 1.0, cam='sag'); koy(klozet, 6.2, 6.12, 180)
    koy(bistro, 2.6, -.8, 0, 2, .6); koy(bitki, .75, -1.1, 0, .28, SAKSI); koy(bitki, .75, -.55, 0, .22, SAKSI)
def cinar():
    # salon
    koy(hali, 1.85, 1.95, 0, 2.5, 2.9); koy(kanepe, .52, 1.95, 270, 2.2); koy(sehpa, 1.9, 1.95, 0, .8, .8); koy(koltuk, 2.75, .95, 40, yas=HARDAL); koy(bitki, .42, .42, 0, .34)
    koy(konsol, 5.32, .85, 90, 1.4); koy(yemek, 4.45, 2.6, 90, 1.3, .8, 2)
    # yatak odası
    koy(hali, 8.5, 1.9, 0, 2., 2.7); yataklik(8.88, 1.9, 90, basm=GRI); koy(gardirop, 5.96, 1.75, 270, 3.1); koy(sifonyer, 8.4, 4.1, 180)
    # hol
    koy(portmanto, 2.1, 4.69, 0, 2.2); koy(hali, 6.2, 5.05, 0, 5.4, .7, JUT)
    # mutfak: L tezgâh
    koy(tezgah, .33, 6.65, 270, 1.8, .6, ocak=.1, boy=-.7); koy(tezgah, 1.33, 7.87, 180, 2.6, .6, evye=-.35); koy(masa, 3.12, 7.35, 90, .8, .62); koy(tabure, 2.62, 7.2, 90); koy(tabure, 3.12, 6.78)
    # banyo
    koy(kuvet, 4.03, 7.3, 270, 1.7, .72); koy(klozet, 4.86, 7.83, 180); koy(banyodolabi, 5.69, 7.15, 90, 1.3)
    # ikinci oda
    koy(hali, 8.5, 6.95, 0, 1.8, 1.7); koy(kanepe, 9.5, 6.95, 90, 1.95, yas=(HARDAL, GRI)); koy(calisma, 7.95, 7.84, 180); koy(kitaplik, 6.24, 7.45, 270, 1.4)
    koy(ahsapkoltuk, 3.6, -.75, 90); koy(ahsapkoltuk, 1.9, -.75, 270); koy(sehpa, 2.75, -.75, 0, .5, .5); koy(bitki, .95, -1.1, 0, .28, SAKSI); koy(bitki, 4.65, -1.1, 0, .26, SAKSI); koy(bitki, .95, -.55, 0, .2, SAKSI)
def mese():
    # mutfak: karşılıklı iki tezgâh
    koy(tezgah, .33, 1.3, 270, 2.5, .6, evye=.35); koy(tezgah, 2.84, 1.45, 90, 2.8, .6, ocak=-.35, boy=-.9); koy(yemek, .98, 3.4, 0, 1.15, .68, 2)
    # salon
    koy(hali, 6.75, 2.15, 0, 2.7, 2.3); koy(kanepe, 6.75, 1.05, 0, 2.5, None, (HARDAL, YOSUNK), 1); koy(sehpa, 6.4, 2.25, 0, .85, .85); koy(kitaplik, 8.36, 2.1, 90, 3.7); koy(yemek, 4.35, 1.95, 90, 1.7, .85, 3); koy(bitki, 3.6, .4, 0, .32)
    # yatak odası
    koy(hali, 10.1, 1.8, 0, 2., 2.7); yataklik(9.74, 1.8, 270, ortu=HARDAL); koy(gardirop, 12.17, 2.1, 90, 3.8)
    # hol
    koy(portmanto, 4.1, 4.49, 0, 2.3); koy(hali, 8.7, 4.9, 0, 6, .7, JUT)
    # ikinci oda (çocuk)
    koy(hali, 2.05, 7.75, 0, 1.6, 1.6, None, True); koy(yatak, .62, 6.65, 0, 1., None, HARDAL, 1); koy(gardirop, 3.47, 7.85, 90, 2.3, .55); koy(calisma, 1.95, 8.83, 180, 1.1, .55); koy(oyuncak, .23, 8.4, 270)
    # banyo
    koy(banyodolabi, 5.89, 7.35, 90, 1.7, 2); koy(dus, 4.42, 8.6, 180, 1.12, 1.1, cam='sag'); koy(klozet, 5.82, 8.75, 90); koy(tabureahsap, 4.05, 7.75)
    # üçüncü oda (çalışma)
    koy(hali, 8.0, 7.7, 0, 1.9, 1.7); koy(calisma, 9.62, 7.3, 90, 1.5); koy(kitaplik, 6.45, 7.95, 270, 2.2); koy(koltuk, 7.55, 8.3, 215, GRI, yas=HARDAL); koy(sehpa, 8.4, 8.6, 0, .42, .42); koy(bitki, 9.6, 8.8, 0, .32)
    # çamaşır odası
    koy(gardirop, 12.17, 6.65, 90, 1.9); koy(tezgah, 10.34, 7.95, 270, 2.3, .55, evye=.4); koy(makine, 12.15, 8.0, 90); koy(makine, 12.15, 8.65, 90)
    koy(yemek, 6.1, -.75, 0, 1.2, .7, 0, 1); koy(bitki, 3.95, -1.1, 0, .28, SAKSI); koy(bitki, 4.0, -.55, 0, .22, SAKSI); koy(bitki, 4.5, -1.15, 0, .22, SAKSI); koy(bitki, 7.85, -1.1, 0, .28, SAKSI)
def sedir():
    # mutfak: L tezgâh ve ada
    koy(tezgah, .33, 2.0, 270, 2.8, .6, ocak=-.1, boy=-.9); koy(tezgah, 1.8, .32, 0, 3.55, .6, evye=.3); koy(ada, 2.25, 1.95, 0, 1.7, .85); [koy(tabure, 1.7 + i * .55, 2.6) for i in range(3)]
    # salon
    koy(hali, 5.5, 1.95, 0, 2.9, 3.); koy(kanepe, 4.15, 2.1, 270, 2., None, (HARDAL, GRI)); koy(kanepe, 6.85, 2.1, 90, 2., None, (HARDAL, GRI)); koy(koltuk, 5.05, .72, 350); koy(koltuk, 5.95, .72, 10); koy(sehpa, 5.5, 2.15, 90, 1.15, .6, False)
    koy(yemek, 8.6, 2.0, 90, 2.2, .95, 4); koy(bitki, 3.98, .42, 0, .34); koy(bitki, 9.45, 4.0, 0, .32)
    # ebeveyn yatak odası
    koy(hali, 11.3, 1.6, 0, 2.1, 2.6); yataklik(10.94, 1.6, 270, 1.7, basm=GRI); koy(gardirop, 12.35, 4.03, 180, 2.3); koy(koltuk, 13.05, .55, 35)
    # ebeveyn banyosu
    koy(kuvet, 14.8, .5, 0, 1.7, .76, True); koy(banyodolabi, 15.69, 2.1, 90, 1.7, 2); koy(dus, 14.23, 3.77, 180, 1.1, 1.1, cam='sag'); koy(klozet, 15.62, 3.75, 90)
    # hol
    koy(portmanto, 4.75, 4.69, 0, 2.5); koy(hali, 10.6, 5.08, 0, 8.6, .7, JUT); koy(konsol, 15.76, 5.05, 90, .95, .34)
    # ikinci oda (genç)
    koy(hali, 1.95, 7.75, 0, 1.7, 1.7); koy(yatak, .64, 6.85, 0, 1.05, None, YOSUNK, 1); koy(calisma, 1.95, 9.13, 180, 1.3, .58); koy(kitaplik, 3.55, 7.6, 90, 1.5); koy(puf, 3.2, 8.95)
    # üçüncü oda (ikiz)
    koy(hali, 5.7, 7.75, 0, 1.5, 1.5, None, True); koy(yatak, 4.45, 8.42, 180, .95, None, HARDAL, 1); koy(yatak, 6.95, 8.42, 180, .95, None, HARDAL, 1); koy(oyuncak, 5.7, 9.3, 180); koy(gardirop, 6.4, 6.0, 0, 2.2, .5)
    # banyo
    koy(kuvet, 8.05, 8.55, 270, 1.75, .76); koy(banyodolabi, 9.69, 7.3, 90, 1.3); koy(klozet, 9.62, 8.75, 90)
    # dördüncü oda (çalışma)
    koy(hali, 11.55, 8.3, 0, 1.6, 1.9); koy(kanepe, 10.52, 8.3, 270, 1.9, yas=(HARDAL, YOSUNK)); koy(kitaplik, 13.36, 7.3, 90, 2.6); koy(calisma, 12.25, 7.1, 270, 1.4); koy(bitki, 13.15, 9.1, 0, .34)
    # çamaşır odası
    koy(tezgah, 13.93, 8.15, 270, 2.5, .55, evye=.3); koy(gardirop, 15.67, 6.95, 90, 2.1); koy(makine, 15.65, 8.4, 90); koy(makine, 15.65, 9.05, 90)
    koy(ahsapkoltuk, 5.5, -.75, 270); koy(ahsapkoltuk, 7.4, -.75, 90); koy(sehpa, 6.45, -.75, 0, .6, .5, False); koy(bitki, 4.35, -1.1, 0, .3, SAKSI); koy(bitki, 4.4, -.5, 0, .22, SAKSI); koy(bitki, 9.0, -1.1, 0, .3, SAKSI); koy(bitki, 8.5, -1.15, 0, .22, SAKSI)
DOSE = {'Fidan': fidan, 'Çınar': cinar, 'Meşe': mese, 'Sedir': sedir}
