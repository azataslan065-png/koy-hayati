SIRA: Toprak (Claude) · 2 Ocak 2027 (Aşama 13 sürüyor, dal wip/asama-13)

# Aşama 13 (bitti, test sürümünde)
## Yapılanlar
- [x] Eski modeller yenilendi; orman yakında gerçek ağaç, uzakta ağacın resmi (a13m.js)
- [x] Ekim yardımcısı Zeynep (SAVE.upg.ekici, eksur, ekrez, ekdur)
- [x] İlk gün rehberi (REH, SAVE.reh), dostluk (SAVE.dost, hed, kv)
- [x] Köy: okul, kahve, saglik (SAVE.koy) ve 4 yeni kişi; hava olayları (SAVE.olay, olay2, ortu; SET.afet)
- [x] Arıcılık (SAVE.upg.kovan, SAVE.bal), toplama (SAVE.tp), kıyafet (SAVE.giy)
- [x] 24 gerçek ses, 4 mevsim müziği (a13s.js, SESB)
- [x] Sınama 31/31 (steps_tam.py, steps_r.py)
## Denenmeyen
Telefonda akıcılık ve ses düzeyi; iki cihazla çok oyunculu.
## Notlar
patch3.py, df31b88 sürümünün üstüne a13m.js + a13.js + patch3b.py uygular. Modeller /home/claude/mdl/son içinden; tarifleri tools/modeller/tarif3.py ve insan.py.

# Görev: Köy Hayatı (Three.js, tek dosya + APK)
Repo: koy-hayati (henüz açılmadı)  Dal: wip/ilk-surum
## Adımlar
- [x] 1. Aşama 1: çiftlik döngüsü (sür/ek/sula/hasat/sat), traktör, mevsim, hava, görevler, pazar
- [x] 2. Hayvanlar + üretim (süt, yumurta, peynir, ekmek)
- [x] 3. Ticaret (değişen fiyat), inşaat (ahır, kümes, sera)
- [x] 4. Köylüler (NPC rutini) + görev zinciri
- [x] 5. Büyük harita (nehir, göl, orman, kasaba), balık/avcılık
- [x] 6. Fotoğraf modu, drone, FPS/görüş ayarı, gamepad, kayıt kodu (bulut kayıt/çok oyunculu: sunucu gerekir, yapılmadı)
- [ ] 7+. Genişletme: daha fazla ürün (100+), araç (römork, biçerdöver, kamyon), 300+ görev, bakım/yakıt, festivaller, mağara/şelale, ses tasarımı
## Şu an
Aşama 6 bitti. Aşama 5 bitti (nehir+köprü, göl, kasaba+dükkân, balıkçılık, avcılık, harita sekmesi). Sıradaki: Aşama 6 (fotoğraf modu/drone, kalite ayarları, bulut kayıt, gamepad). Aşama 4 bitti (4 köylü: Hasan/Ayşe/Kemal/Mehmet, rutin, konuşma, 20 köylü görevi). Aşama 3 bitti (fiyat dinamiği, pazar günü, 5 yapı: sera/su kulesi/yemlik/değirmen/ağıl). Aşama 2 bitti (tavuk/inek/koyun, yem, ürün toplama, fırın: ekmek+peynir). Telefonda test edilmedi. Kaynak: koy/ (k1-k5.js, template.html, build.py).
## Notlar
Hayvan resmi olarak domuz yok. Önce test sürümü; kök sürüme onay olmadan dokunma.

## Aşama 7 (tamam)
- [x] 8 yeni ürün (16 ürün), mazot + aşınma (Pazar'dan mazot/bakım), günlük görev, 12 günde bir Hasat Festivali (+%30 fiyat, flamalar)
## Çok oyunculu (Firebase Realtime DB, REST+SSE)
- [x] k6mp.js: oda kodu, oyuncular, sohbet, emoji. DB adresi `index.html` içindeki `window.MP_DB={test:"",kok:""}` — test klasörü `test`, kök `kok` adresini kullanır (ayrı DB)
- [ ] Firebase adreslerini yaz + `database.rules.json` kurallarını yayınla

## Aşama 8 (tamam)
- [x] Sipariş panosu (Pazar → Sipariş; her 3 günde yeni, ortak), 20 rozet (Çanta → Rozet, her biri +₺100)
- [x] Çok oyunculu tam ortak: hayvanlar, hava, siparişler, rozetler (Şehir Kurma'da şantiye: kazı, temel, duvar, aşama)
- [ ] Sonraki fikirler: kamyonet/römork, 300+ görev, mağara/şelale, ses tasarımı

## Aşama 9 (tamam)
- [x] Kamyonet (₺1500, Pazar → Yatırım; 2 kat hız, +%5 satış, araç seçimi)
## Fikir listesi (sırayla yapılacak)
- Köy: ortak haftalık çiftlik görevleri, mağara + şelale + maden (taş/kömür), mevsim festivalleri + sıralama, römork, 300+ görev
- Şehir: yeni iş türleri (yol, köprü, apartman) ve iki kişilik görev bölüşümü, araç/personel alımı ortak
- İkisi: haritada "buraya gel" işareti, hazır hızlı mesajlar, çevrimiçi oyuncu listesi (kim ne işle meşgul)
- Tek oyunculu: Köy'de çırak/yardımcı NPC'ler (otomatik sulama/hasat), Şehir'de rakip müteahhit ve ihale sistemi

## Aşama 10 (test)
Çırak (₺2500, günlük ₺15), römork (₺900, satış +%3), haftalık ortak görev, festival yarışması + sıralama, maden (taş/kömür) + şelale, 350 üretilmiş görev (Pazar > Etkinlik). Ortak: 📍 işaret, hızlı mesaj, oyuncu listesi, araç görünümü.

## Aşama 11 (test, 2026-12-24)
Ekinler mevsim değişince ölmez, biçene kadar kalır; ekilemeyen tohum eksilmez. Mevsim takvimi (saat kutusuna dokun). Hayvan bakımı (keçi, ördek, at, çoban köpeği, sevgi, yavru, ata binme), mutfak (16 tarif), ev içi + mobilya, meyve bahçesi (12 yer), biçerdöver, fıskiye, tekne + balık koleksiyonu (11 tür). Kod: test/index.html "AŞAMA 11" bölümü. Ortak kayda eklenen gruplar: ev, agac, fis, koll.
Sırada (AZAT seçmedi, fikir): köylülerle dostluk, hava olayları, köyü geliştirme.

## Aşama 12 (test, 2026-12-24)
Kutudan yapılan modellerin yerine Model Üretme projesinden 56 model kondu (36'sı hazır kitaplıktan, kalanı aynı projenin tarif motoruyla: koyun, keçi, geyik, biçerdöver, köprü, iskele, tezgâh, ağaçlar...). Üretim: tools/modeller (tarif.py + d2.py/d3.py ham GLB, kucult.mjs küçültme). Oyunda `MDLB` (base64), `MD()`, `canli()`. CC BY 4.0 atıfı: AZAT oyun ekranında istemiyor; MODELLER.md ve index.html sonundaki yorumda durur, SİLME.
Köprü: yükseklik `deckH/surfH`, korkuluk `bridgeBlock`. Kasabadaki binalar ve arabalar hâlâ Kenney, orman ve çit eski.
