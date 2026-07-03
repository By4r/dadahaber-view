# Dada Haber View — Araştırma Notu

Tarih: 3 Temmuz 2026
Kaynaklar: `sources/Dada Haber Projesi.docx`, `sources/Dada Haber Web Sitesi Tasarımı.docx` (repoya girmez), dadahaber.com canlı site incelemesi (curl).

---

## 1. Doküman Özetleri

### 1.1 "Dada Haber Projesi.docx" — geliştirme prompt'u

- **Amaç:** Mevcut sitenin revizyonu değil; sıfırdan, modern, hızlı, mobil öncelikli, genç odaklı ama 18–65 yaş aralığına hitap eden, çok formatlı ve güvenilir yeni nesil haber platformu.
- **Çok formatlı haber:** Her haber metin, kısa özet, "Neden önemli?", "Sırada ne var?", sesli haber, video, dikey video, foto galeri, infografik, veri içeriği, doğrulama notu, konunun geçmişi formatlarına genişleyebilmeli.
- **Ana sayfa modül sırası:** Header → Son dakika şeridi → Hero grid → Dada Özet → Gündemin 5 Başlığı → Video alanı → kategori blokları (Gündem, Ekonomi, Savunma, Dünya, Teknoloji, Spor…) → Veri Haber/İnfografik → Podcast → Doğrulama → Bülten → Footer.
- **Hero grid:** Solda büyük ana haber, sağda 3 küçük haber, altında "Gündemin 5 Başlığı". Kartlarda kategori etiketi, başlık, spot, görsel, yayın zamanı, okuma süresi, ses/video ikonu.
- **Dada Özet:** Markanın ayırt edici ürünü. "Bugün bilmen gereken 7 gelişme", her biri tek cümle + "Detayı oku" bağlantısı, mobilde kart kart kaydırma.
- **Gündemini Seç:** Kullanıcı ilgi alanı seçer (Türkiye, Dünya, Ekonomi, Savunma, Teknoloji, Spor, Gençlik, Kültür, Sağlık, Bilim); ilk fazda localStorage.
- **Video alanı:** 1 büyük + 4 küçük video kartı + dikey video kartları, süre bilgisi, oynat ikonu, mobilde yatay carousel.
- **Haber Dinle / Podcast:** "Günün Sesli Özeti", "5 Dakikada Gündem", haber detayında sesli oynatıcı, mobilde mini player.
- **Dada Doğruluyor:** Durum etiketleri: Doğru / Yanlış / Eksik Bağlam / Doğrulanamadı / Güncellendi.
- **Haber detay:** Breadcrumb → kategori etiketi → başlık → spot → yazar/tarih/okuma süresi meta → paylaş/kaydet/yazı boyutu → kapak görseli → **Kısaca kutusu** (3 madde + Neden önemli? + Sırada ne var?) → **Güven Kutusu** (kaynak türü, doğrulama durumu, AI kullanımı, editör kontrolü) → gövde → ilgili haberler → konunun geçmişi → etiketler → bülten → benzer haberler.
- **Kategori sayfaları:** Mini ana sayfa mantığı: başlık + açıklama, öne çıkan haber, son haberler, en çok okunanlar, video, analiz/dosya alanı. Özel kurgular: Ekonomi'de piyasa kartları ve "Ekonomi Sade", Savunma'da ürün kartları ve stratejik analiz, Teknoloji'de AI/girişim/siber güvenlik, Gençlik'te üniversite/kariyer/e-spor.
- **Kaçınılacaklar:** Eski portal görünümü, kalabalık menü, her yerde slider, yanıp sönen son dakika efekti, sıkışık mobil kart, küçük font, reklamı haber gibi gösterme, tüm kartları aynı düzende yapma.

### 1.2 "Dada Haber Web Sitesi Tasarımı.docx" — ürün/altyapı dokümanı

- **Marka dili:** Slogan önerisi "Haberi Sadeleştirir. Gündemi Anlatır." (alternatif: "Yeni Nesil Haber Deneyimi"). Ton: genç, net, güvenilir, sade, modern.
- **Renk:** Ana renk koyu lacivert/gece mavisi; vurgu canlı kırmızı veya elektrik mavisi; açık tema varsayılan + opsiyonel koyu tema.
- **Tipografi:** Başlıklar güçlü modern sans-serif; gövde mobilde minimum 16px, ferah satır aralığı, kısa paragraflar; başlık/spot/özet/metin hiyerarşisi net.
- **Kategori renk sistemi:** Gündem kırmızı, Ekonomi yeşil, Dünya mavi, Savunma koyu yeşil, Teknoloji mor/elektrik mavisi, Spor turuncu, Kültür pembe/bordo, Sağlık açık yeşil, Doğrulama siyah/sarı. (Projesi.docx ayrıca: Siyaset bordo.)
- **Ana menü (sade):** Gündem, Siyaset, Ekonomi, Dünya, Savunma, Teknoloji, Spor, Kültür, Video, Podcast, Daha Fazla (altında Sağlık, Gençlik, İklim, Bilim, Yaşam, Foto Fokus, İnfografik, Veri Haber, Doğrulama, Yazarlar, Arşiv).
- **Header:** Tek katman, sade; logo + menü + arama + tema geçişi + "Haber Dinle / Günün Özeti" kısa yolu; sticky ve kaydırınca küçülen. Desktop'ta en üstte ince bilgi şeridi olabilir (tarih, hava, piyasa) ama kalabalık olmamalı, mobilde gizlenmeli.
- **Responsive:** Desktop 12 kolon / max 1200–1320px; tablet 8 kolon; mobil tek kolon + alt navigasyon (Ana Sayfa, Son Dakika, Video, Kategoriler, Profil).
- **Mobil ana sayfa sırası:** Header → Son dakika → Dada Özet → Ana haber → Kategori kısayolları → Dikey video → Son haberler → Kişisel akış → Bülten.
- **Korunacaklar (açık talimat):** Mevcut sitedeki Haber Dinle, Foto Fokus, Video Galeri, İnfografik ve Podcast alanları yeni sistemde korunmalı; daha modern, daha görünür, daha ürünleşmiş hale getirilmeli.
- **Reklam ilkesi:** Reklam alanları baştan planlı ama deneyimi bozmayan; sponsorlu içerik açık etiketli; haber taklidi reklam yasak.

### 1.3 Teknik stack kararı (vanilla statik — gerekçe)

Her iki doküman da Next.js + TypeScript + Tailwind + CMS önerir. **Bu prototip fazında bu öneri alınmıyor:**

- Bu repo bir **view/prototip projesi**: amaç arayüz konseptini hızla görünür kılmak, ürün kodu yazmak değil. GitHub Pages'te backend'siz statik hosting hedefleniyor.
- dadamutfak-view (v7) ile kanıtlanmış model: kökte düz HTML sayfalar, ortak `assets/css` + `assets/js`, mock içerik, hızlı iterasyon, sıfır build adımı.
- Dokümanların **UI/UX mimarisi, içerik yapısı, modül sırası, renk/tipografi kuralları aynen alınıyor**; Next.js/CMS/SEO-altyapı önerileri gerçek ürün fazına (CMS entegrasyonlu geliştirme) ertelenmiş sayılıyor. Prototipte onaylanan tasarım, ileride hangi stack seçilirse ona taşınır.

---

## 2. Mevcut Site Envanteri (dadahaber.com, 3 Tem 2026)

- **Teknoloji:** WordPress benzeri "uc-*" ön ekli tema, Bootstrap + jQuery + Swiper. Klasik haber portalı görünümü.
- **Header (üç katmanlı):**
  - Üst şerit: tarih + hava durumu (İstanbul) + format linkleri: HABER DİNLE, FOTO FOKUS, VİDEO GALERİ, İNFOGRAFİK, PODCAST.
  - Logo katmanı (açık/koyu logo varyantları mevcut — koyu tema var).
  - Ana menü: **Gündem, Spor, Ekonomi, Savunma, Dünya + DİĞER** (Kültür-Sanat, Sağlık, Teknoloji, Yemek → dadamutfak.com'a link).
- **Son dakika:** Swiper tabanlı sürekli akan ticker.
- **Ana sayfa blokları (sırasıyla):** Manşet/hero → Gündem → Spor (TAKIMLAR sekmesi) → Ekonomi (PİYASALAR: Dolar/Euro/Sterlin ticker'ı) → Foto Fokus → Savunma → Video Galeri → Sağlık → Podcast → Teknoloji → İnfografik → Diğer Haberler.
- **Widget'lar:** Hava durumu (konum + günlük tahmin), namaz vakitleri (İstanbul), finans ticker'ları, popüler haberler (numaralı liste). 
- **Reklam:** 10+ Google reklam konteyneri, dikey yan reklamlar, sticky alt reklam — yoğun.
- **Footer:** Dada İst Ajans Hiz. Tic. Ltd. Şti. künyesi; Hakkımızda, Künye, Reklam, Arşiv, İletişim, Yazarlar; Çerez Politikası, Kullanım Koşulları, Aydınlatma Metni, Gizlilik/KVKK, Yayın İlkeleri; sosyal medya.

### 2.1 Eskiyen vs. taşınacak

| Alan | Durum | Yeni tasarımda |
|---|---|---|
| Üç katmanlı header | Eskidi | Tek katman sade sticky header; tarih/hava/piyasa ince bilgi şeridine sadeleşir |
| Haber Dinle | **Korunur** | Header kısa yolu + "Günün Sesli Özeti" modülü + haber detayında oynatıcı |
| Foto Fokus | **Korunur** | Görsel hikâye formatı (faz 2 sayfası) |
| Video Galeri | **Korunur** | Modern video hub: büyük kart + dikey video carousel |
| İnfografik | **Korunur** | "Veriyle Gündem" bölümü + infografik kartları |
| Podcast | **Korunur** | Program/bölüm kartlı podcast hub, mini player |
| Hava/namaz/piyasa widget'ları | Eskidi (sidebar kalabalığı) | Desktop ince üst bilgi şeridi; mobilde gizli |
| Spor TAKIMLAR, Ekonomi PİYASALAR | Taşınır | Kategori bloklarına özel kurgu (piyasa kartları vb.) |
| Savunma içerik ağırlığı | Güçlü alan | Faz 1 kategori örneği Savunma |
| Reklam yoğunluğu | Eskidi | Kontrollü, açık etiketli AdSlot alanları |
| jQuery/Bootstrap portal teması | Eskidi | Vanilla, kart tabanlı, token'lı yeni tasarım |
| Kurumsal footer | Taşınır | Sade kurumsal footer, aynı link seti |

---

## 3. Yeni Modüller (mevcut sitede olmayan)

1. **Dada Özet** — günün 7 gelişmesi, tek cümlelik kartlar (marka ürünü).
2. **Gündemin 5 Başlığı** — hero altı hızlı liste.
3. **Gündemini Seç** — ilgi alanı chip'leri, localStorage kişiselleştirme.
4. **Dada Doğruluyor** — durum etiketli doğrulama kartları.
5. **Kısaca kutusu** — haber detayında 3 madde + Neden önemli? + Sırada ne var?
6. **Güven Kutusu** — kaynak türü, doğrulama durumu, AI kullanımı, editör kontrolü.
7. **Mobil alt navigasyon** — Ana Sayfa, Son Dakika, Video, Kategoriler, Profil.
8. **Okuma ilerleme çubuğu**, tema geçişi, bülten türleri (Günlük Dada Özet, Ekonomi, Savunma, Teknoloji, Haftalık Dosya, Gençlik ve Kariyer).

---

## 4. Kategori / Renk Sistemi

| Kategori | Renk |
|---|---|
| Gündem | Kırmızı |
| Siyaset | Bordo |
| Ekonomi | Yeşil |
| Dünya | Mavi |
| Savunma | Koyu yeşil |
| Teknoloji | Mor / elektrik mavisi |
| Spor | Turuncu |
| Kültür | Pembe / bordo |
| Sağlık | Açık yeşil |
| Doğrulama | Siyah / sarı |

Marka: zemin beyaz/açık gri, metin koyu lacivert, ana marka rengi koyu lacivert, vurgu **canlı kırmızı** (öneri; elektrik mavisi token'da alternatif olarak hazır).

---

## 5. Sayfa Listesi ve Faz 1 Önerisi

Dokümanlardaki tam sayfa listesi geniş (22 ana sayfa + detaylar + kurumsal + kullanıcı). Prototip fazı dar tutulur:

**Faz 1 (5 sayfa):**
1. `index.html` — ana sayfa, tam modül sırası
2. `kategori-savunma-v1.html` — kategori "mini ana sayfa" kurgusu (özel kurgusu en zengin ve markanın güçlü alanı olduğu için Savunma)
3. `haber-detay-v1.html` — Kısaca + Güven Kutusu + sesli oynatıcı UI dahil
4. `video-v1.html` — video hub, dikey video carousel
5. `podcast-v1.html` — podcast hub, bölüm listesi, mini player

**Faz 2+ adayları:** Gündem ve Ekonomi kategori sayfaları (piyasa kartları), doğrulama, foto fokus, infografik, veri haber, son dakika, arama, yazarlar, kurumsal sayfalar, koyu temanın tam uygulanması.
