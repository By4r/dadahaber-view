# index-v2 — Yön Notu (referans-güdümlü redesign, pilot)

Referanslar: gaviaworks.com (brand.css + anasayfa) ve dadamutfak `anasayfa-portal-v3a.html`. İçerik mimarisi değişmez; yalnız sunum dili değişir.

## Alıyoruz
1. **Eyebrow disiplini** (dadamutfak): her section başlığının üstünde küçük uppercase etiket + kısa çizgi (26px hairline). Sayfaya editoryal bir üst-ritim verir; mevcut soldaki kalın blok çizgisinin yerini alır.
2. **Section head grid'i** (dadamutfak): eyebrow → [büyük h2 | sağda araç grubu: "Tümünü gör" + carousel okları] → altta muted lead. Araçlar başlıkla aynı hizada, dağınık durmaz.
3. **Ferah dikey ritim** (her ikisi): section padding ~72–96px (v1'deki 32px yerine), bloklar arası nefes; gavia'daki py-20/32 ölçeğinin haber sayfasına uyarlanmış hali.
4. **Zemin alternasyonu** (dadamutfak): beyaz ↔ soft gri section şeritleri + 2 koyu "kontrast bandı" (navy): Dada Özet ve Podcast. Gavia'daki koyu/açık section geçiş hissi, kutu kutu görünümü azaltır.
5. **Tipografi hiyerarşisi** (gavia): h2'ler daha büyük ve daha sıkı (tracking -0.02em+), lead'ler muted ve rahat satır aralıklı; meta/uppercase mikro etiketler geniş tracking (0.12em) ile küçülür.
6. **Renk oranı disiplini** (her ikisi): kırmızı yalnız eyebrow, rozet, hover, aktif çizgi; kategori renkleri ince aksan. Zemin beyaz/ferah kalır — accent asla zemin boyamaz.
7. **Buton/link dili** (dadamutfak `see-all` + gavia chip): "Tümünü gör" = hairline bordürlü ghost pill; hover'da bordür+metin accent'e döner, ok ikonu 3px sağa kayar. Carousel okları aynı dilde kare ghost buton.
8. **Kart dili** (her ikisi): dinlenme halinde hairline bordür + gölgesiz/çok hafif gölge; hover'da translateY(-4px) + yumuşak gölge + ince accent sinyali. Ağır kutu gölgeleri yok.
9. **Stat/veri bandı** (gavia stats-grid): Veriyle Gündem kartları kutu yerine hairline ayraçlı, daha "rapor" duruşlu kompozisyona yaklaşır.
10. **Hero kompozisyonu** (dadamutfak hero + gavia hiyerarşi): manşet daha baskın (daha büyük başlık, daha cömert iç boşluk), yan sütun hairline ayraçlı sakin liste hissine çekilir.

## ALMIYORUZ
- Gavia'nın mint/navy paleti, glow/orb/particle efektleri, glass kartlar, mega-menü ve scroll-hijack pattern'ları.
- Dadamutfak'ın domates/krem paleti, Gilroy fontu, marka lockup dili, Ramazan/route gibi ürün-özel modüller.
- Dada Haber kimliği AYNEN kalır: navy `--dh-navy` + kırmızı `--dh-accent` token sistemi, kategori renkleri, Archivo/Inter fontları, mock "Örnek" disiplini.

Uygulama: `index-v2.html` + `assets/css/dh-v2.css` (token tüketen ayrı katman; `dh-tokens.css`/`dh-ui.css` değişmez, `dh-ui.js` aynen).

## Revizyon (Beyar, 3 Temmuz): kurumsal renk + gerçek menü
- Vurgu rengi artık **dadahaber.com kurumsal amber'ı `#FCB623`** (canlı sitenin `--color-primary` token'ı); koyu zemin `#051830`. v2 pilotunda `.dh-v2` scope'unda override edilir — `dh-tokens.css`'teki kırmızı v1'de aynen durur. Açık zeminde metin amber'ı `#7A5F01` (site skalası primary-700), amber zeminde metin koyu lacivert.
- Ana menü gerçek sitenin modülleriyle eşlendi: kategoriler **Gündem, Spor, Ekonomi, Savunma, Dünya, Kültür-Sanat, Sağlık, Teknoloji, Yemek (→dadamutfak.com)**; format modülleri **Haber Dinle, Foto Fokus, Video Galeri, İnfografik, Podcast** topbar'a alındı (gerçek sitedeki üst format şeridi karşılığı). Siyaset gerçek sitede yok → menüden çıktı.
