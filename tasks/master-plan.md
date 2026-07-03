# Dada Haber View — Master Plan

Statik arayüz prototipi (vanilla HTML/CSS/JS, GitHub Pages). Kaynak analiz: `tasks/research.md`.
Kod, bu planın Beyar tarafından onaylanmasından sonra yazılır.

---

## 1. Dosya Yapısı

dadamutfak-view disiplini: kökte düz HTML sayfalar (`-v1` sufiksi), ortak assets, build adımı yok.

```
index.html                  # Ana sayfa (Pages kökü)
kategori-savunma-v1.html    # Faz 1 kategori örneği
haber-detay-v1.html         # Haber detay
video-v1.html               # Video hub
podcast-v1.html             # Podcast hub
assets/
  css/
    dh-tokens.css           # Design token'lar (renk, tipografi, spacing)
    dh-ui.css               # Reset + base + component'ler
  js/
    dh-ui.js                # Menü, ticker, carousel, tema, localStorage
  img/                      # Logo ve SVG placeholder'lar
tasks/                      # research.md, master-plan.md (handoff.md gitignore'da)
outputs/                    # Ekran görüntüleri (gitignore'da)
sources/                    # Kaynak docx'ler (gitignore'da)
```

Sayfalar birbirine göreli linklerle bağlanır (Pages alt dizininde çalışması için kök `/` linki kullanılmaz).

## 2. Design Token Sistemi (`dh-tokens.css`)

Tümü CSS custom property; açık tema varsayılan, `html[data-theme="dark"]` bloğu hazırlık olarak tanımlı (tam koyu tema faz 2).

```css
:root {
  /* Marka */
  --dh-navy: #0F1E3D;        /* ana marka: koyu lacivert / gece mavisi */
  --dh-accent: #E0202C;      /* vurgu: canlı kırmızı (haber DNA'sı) */
  --dh-accent-alt: #2563EB;  /* alternatif vurgu: elektrik mavisi (hazır) */

  /* Nötr skala */
  --dh-bg, --dh-surface, --dh-border, --dh-ink, --dh-ink-soft, --dh-ink-mute

  /* Kategori renkleri */
  --cat-gundem: kırmızı; --cat-siyaset: bordo; --cat-ekonomi: yeşil;
  --cat-dunya: mavi; --cat-savunma: koyu yeşil; --cat-teknoloji: mor/elektrik mavisi;
  --cat-spor: turuncu; --cat-kultur: pembe/bordo; --cat-saglik: açık yeşil;
  --cat-dogrulama: siyah/sarı;

  /* Tipografi */
  --font-display / --font-body   /* güçlü sans-serif başlık + okunur gövde */
  gövde 16–18px, başlık ölçeği clamp() ile akışkan, line-height ferah

  /* Ritim */
  --space-* , --radius-* , --shadow-* , --container: 1280px (12 kolon grid)
}
```

Kategori rengi kullanımı: etiket (badge), kategori bloğu başlığında ince vurgu çizgisi, kart hover aksanı. Renk her yeri boyamaz — beyaz/ferah zemin esas.

## 3. Component Pattern'ları

**Global:**
- `dh-topbar` — ince bilgi şeridi (tarih + hava + Dolar/Euro; mock, "Örnek" etiketli; mobilde gizli)
- `dh-header` — tek katman sticky: logo, ana menü (Gündem, Siyaset, Ekonomi, Dünya, Savunma, Teknoloji, Spor, Kültür, Video, Podcast, Daha Fazla), arama ikonu, tema ikonu, "Haber Dinle" kısa yolu, mobil hamburger
- `dh-breaking` — son dakika şeridi: CSS animasyonlu yatay akış, 5–7 haber, agresif değil, "Tümü" linki
- `dh-bottomnav` — mobil alt navigasyon (Ana Sayfa, Son Dakika, Video, Kategoriler, Profil)
- `dh-footer` — logo + kısa açıklama + kategori/kurumsal link kolonları + bülten + sosyal
- `dh-newsletter` — bülten kutusu (türler: Günlük Dada Özet, Ekonomi, Savunma…)
- `dh-adslot` — açık etiketli reklam placeholder'ı ("Reklam Alanı — Örnek")

**Kart tipleri** (hepsi aynı düzende DEĞİL — dokümanın açık kuralı):
- `dh-card--hero` — büyük manşet kartı (görsel üstüne degrade, kategori etiketi, başlık, spot, meta)
- `dh-card` — standart dikey haber kartı
- `dh-card--compact` — küçük yatay kart (thumbnail + başlık + meta)
- `dh-card--text` — görselsiz sıra kartı (Gündemin 5 Başlığı, popüler liste)
- `dh-card--video` / `dh-card--vertical` — süre rozeti + oynat ikonu; dikey 9:16 varyant
- `dh-card--podcast` — kapak + bölüm no + süre + dinle butonu
- `dh-card--verify` — doğrulama kartı, durum etiketi (Doğru/Yanlış/Eksik Bağlam/Doğrulanamadı/Güncellendi)
- Kart meta satırı ortak: zaman • okuma süresi • format ikonları (ses/video/galeri)

**Ana sayfa modülleri (sırasıyla):**
1. Hero grid: solda 1 büyük + sağda 3 compact; altında "Gündemin 5 Başlığı"
2. Dada Özet: 7 tek cümlelik gelişme kartı, "Detayı oku" linkleri, mobilde yatay snap-scroll
3. Gündemini Seç: kategori chip'leri, seçim localStorage'a yazılır, seçilen kategorilere "İlgini çekebilir" vurgusu
4. Video alanı: 1 büyük + 4 küçük + dikey video şeridi
5. Kategori blokları (Gündem, Ekonomi, Savunma, Dünya, Teknoloji, Spor): 1 büyük + 4 küçük + "Tümünü gör", kategori rengi ince vurgu, mobilde yatay kaydırma
6. Veriyle Gündem / İnfografik şeridi
7. Podcast şeridi ("Günün Sesli Özeti" + bölümler)
8. Dada Doğruluyor kartları
9. Bülten → Footer

**Haber detay modülleri:** breadcrumb, kategori etiketi, başlık/spot, meta satırı, paylaş/kaydet/yazı boyutu, kapak görseli, **Kısaca kutusu** (3 madde + Neden önemli? + Sırada ne var?), **Güven Kutusu** (kaynak türü / doğrulama / AI kullanımı / editör kontrolü), okuma ilerleme çubuğu, gövde (ara başlık + alıntı kutusu), ilgili haberler, konunun geçmişi (zaman çizelgesi), etiketler, bülten.

**JS (dh-ui.js, bağımlılıksız):** mobil menü aç/kapa, sticky header küçülme, ticker duraklat (hover), yatay carousel'lerde ok/snap, tema toggle (localStorage), Gündemini Seç kaydetme, okuma ilerleme çubuğu, sesli oynatıcı UI durumu (gerçek ses dosyası yok — arayüz prototipi).

## 4. Faz Planı

**Faz 1 — Çekirdek prototip (onay sonrası ilk iş):**
- `dh-tokens.css` + `dh-ui.css` + `dh-ui.js` temelleri
- `index.html` tam modül sırasıyla
- `kategori-savunma-v1.html` (mini ana sayfa: öne çıkan, son haberler, en çok okunan, video, analiz/dosya, ürün kartları)
- `haber-detay-v1.html`, `video-v1.html`, `podcast-v1.html`
- Mobil responsive + alt navigasyon
- Ekran görüntüleri `outputs/` altına, rapor Beyar'a

**Faz 2:** Gündem + Ekonomi kategori sayfaları (piyasa kartları), doğrulama sayfası, foto fokus, infografik/veri haber, son dakika sayfası, koyu temanın tam uygulanması.

**Faz 3:** Arama, yazarlar, etiket, kurumsal sayfalar, profil/kişiselleştirme ekranları.

Her faz sonunda commit/push için Beyar'dan izin alınır.

## 5. Mock İçerik Stratejisi

- Başlıklar temsili, gerçek haber üslubunda ama açıkça örnek (dokümandaki örnek başlık tarzı: "Türkiye'de Dijital Haber Tüketimi Yeni Bir Eşiğe Giriyor" gibi). Yanıltıcı güncel iddia yok.
- **Sahte istatistik, sahte konum, sahte kaynak yok.** Kaynak alanları "Örnek Ajans", yazar alanları "Örnek Editör" gibi açıkça temsili. Piyasa/hava değerleri "Örnek veri" etiketli.
- Görseller: `div + background-image + cover + center`; kategori rengiyle uyumlu yerel SVG/degrade placeholder. **2x retina çarpması yok**, kare görseller div ile.
- Footer'da ve uygun köşelerde "Bu sayfa örnek içerik barındıran tasarım prototipidir" ibaresi.

## 6. Açık Kararlar (Beyar değiştirebilir)

- Vurgu rengi: **kırmızı** (elektrik mavisi token'da hazır alternatif)
- Faz 1 kategori örneği: **Savunma**
- Koyu tema: faz 1'de yalnızca token hazırlığı, uygulama faz 2
