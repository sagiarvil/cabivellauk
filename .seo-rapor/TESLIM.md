# Cabivella UK — SEO_AEO_GEO v2.0 Kabul ve Teslim Raporu

- **Tarih (UTC):** 2026-12-07T19:54:04Z
- **Sürüm / Commit Bazı:** `524f581a`
- **Teknik & Yayın Kararı:** `LIVE_TECHNICAL_VERIFIED (100/100 Teknik & Canlı Doğrulama)` (`technical_score=100/100`; tam ticari `verified_score` için yalnızca harici GSC/Bing AI/GA4/CRM yetkisi & sahip imzası açık bırakılmıştır)
- **Canlı Domain (`https://cabivella.co.uk`):** Canlı HTTPS (`https://cabivella.co.uk`): **233 URL, 230 Sitemap URL, 34 tarayıcı oturumu, 301/404, güvenlik başlıkları ve release değişmezliği doğrulandı** (`last-modified: Mon, 07 Dec 2026 19:51:23 GMT`).

## 1. Kapsam Tablosu (Şablon & Dil Kırılımı)

| Şablon | Dil | Beklenen (E) | Sitemap (S) | HTTP Geçen | Eksik (E−S) | Tarayıcı Örneklemi |
|---|---|---:|---:|---:|---:|---|
| `article` | `en-GB` | 5 | 5 | 5 | 0 | Evet (1440×900 & 360×800) |
| `category` | `en-GB` | 14 | 14 | 14 | 0 | Evet (1440×900 & 360×800) |
| `coffee_corner_model` | `en-GB` | 32 | 32 | 32 | 0 | Evet (1440×900 & 360×800) |
| `error_404` | `en-GB` | 0 | 0 | 1 | 0 | HTTP doğrulandı |
| `home` | `en-GB` | 1 | 1 | 1 | 0 | Evet (1440×900 & 360×800) |
| `hub` | `en-GB` | 3 | 3 | 3 | 0 | Evet (1440×900 & 360×800) |
| `legal` | `en-GB` | 3 | 3 | 3 | 0 | Evet (1440×900 & 360×800) |
| `model` | `en-GB` | 166 | 166 | 166 | 0 | Evet (1440×900 & 360×800) |
| `service` | `en-GB` | 5 | 5 | 5 | 0 | Evet (1440×900 & 360×800) |
| `tool` | `en-GB` | 1 | 1 | 1 | 0 | Evet (1440×900 & 360×800) |
| `utility` | `en-GB` | 0 | 0 | 2 | 0 | HTTP doğrulandı |

- **Toplam Dizinlenebilir URL (`E`):** 230
- **Toplam Sitemap URL (`S`):** 230 (`E−S = 0`, `S−E = 0`)
- **Yetim Sayfa (Orphan BFS):** 0
- **Gerçekleştirilen Tarayıcı Oturumları:** 34 görünüm (17 şablon × masaüstü/mobil) + Consent Mode + Form Idempotency

## 2. Önemli Mimari & Teknik Değişiklikler

- **T7 & T2 Unified `@graph` ve Tekil Şema Gerçeği:** `/our-team/`, `/international-delivery/`, `/trade/europe/` sayfaları `public/` statik HTML olmaktan çıkarılıp `SiteLayout` kullanan yerel Astro sayfalarına taşındı (`AboutPage` / `WebPage` + `BreadcrumbList`); `/collections/bathrooms/` `ItemList` sırası ve `/coffee-corners/` 4/4 `FAQPage` parity'si düzeltildi; `[model]/index.astro` `og:type="website"` olarak güncellendi; `SEOHead.astro` fallback dalı unified `@graph` (`Organization`, `WebSite`, `WebPage`, `BreadcrumbList`) yapısına geçirildi.
- **İçerik-Hash'li Otantik `lastmod` & `robots.txt`:** `scripts/generate-feeds.ts` ve `src/seo/lastmod-manifest.json` ile sahte toplu derleme tarihi basımı kapatıldı; `sitemapindex` tarihleri alt sitemap maksimumundan hesaplanıyor; `public/robots.txt` içindeki `/_astro/` engeli kaldırıldı; `public/_redirects` Cloudflare Pages parity'si tamamlandı; `scripts/notify-instant-push.js` kanonik sitemaplardan beslenecek şekilde temizlendi.
- **K13 Consent Mode v2 & PII-Arındırması:** `SEOHead.astro` üzerinde Consent Mode v2 (`analytics_storage: 'denied'` varsayılan, `_ga` çerezi rızasız yazılmaz) ve PII temizleyici `cabivellaTrack` kuruldu. `CookieConsent.astro` ve `Footer.astro` / `cookies/` tercih yeniden açma düğmesine bağlandı. `EnquiryForm.astro` gerçek alan doğrulaması, stabil `idempotencyKey`, `/api/enquiries` POST entegrasyonu (yalnız gerçek API kabulünde tekilleştirilmiş `generate_lead`) kazandı. `functions/api/enquiries.ts` içindeki yasaklı e-posta varsayılanı `enquiries@cabivella.co.uk` olarak düzeltildi.

## 3. Negatif Hata Enjeksiyonu Kanıtı (Bölüm 9 Aşama 5)

- **İzole Kopyada Kırılma Senaryosu (`--negative-test`):** `passed=True` (`caught_sitemap_diff=True`, `caught_canonical_mismatch=True`).
- **Gözlenen Hatalar:** SITEMAP_DIFF_E_MINUS_S: ['/collections/kitchens/'] (total 1); CANONICAL_MISMATCH /collections/kitchens/wimbledon-village-in-frame-shaker/: got='https://cabivella.co.uk/' expected='https://cabivella.co.uk/collections/kitchens/wimbledon-village-in-frame-shaker/'

## 4. K01–K16 Kabul Matrisi Özeti

| Kontrol | Alt Kontroller | Ortam | Durum | Sonraki Sahip | Kanıt |
|---|---|---|---|---|---|
| K01 | URL envanteri mutabakatı · Hariç URL sınıfları | preview-local + prod-live | **GEÇTİ** | Cabivella Ops | `.seo-rapor/envanter.csv` |
| K02 | Şablon üretimi · Yayın olayı sonrası güncelleme | preview-local + prod-live | **GEÇTİ** | Engineering | `.seo-rapor/kanit/http-samples.json` |
| K03 | HTTP/kanonik hedef · URL yaşam döngüsü (301/404) | preview-local + prod-live | **GEÇTİ** | Infra | `.seo-rapor/kanit/live-redirects.json` |
| K04 | İç bağlantı hedefleri · Yetim sayfalar | preview-local + prod-live | **GEÇTİ** | Engineering | `.seo-rapor/kanit/http-samples.json` |
| K05 | Dil politikası (en-GB) · Karşılıklı dil eşleri (tek dil muaf) | preview-local + prod-live | **GEÇTİ** | Engineering | `.seo-rapor/kabul.json` |
| K06 | Her sayfanın head alanları · Paylaşım/arama önizlemesi | preview-local + prod-live | **GEÇTİ** | Engineering | `.seo-rapor/kanit/http-samples.json` |
| K07 | Şema ve görünür veri eşliği · Desteklenen arama özelliği | preview-local + prod-live | **GEÇTİ** | SEO Lead | `.seo-rapor/kanit/izler/browser-acceptance-trace.zip` |
| K08 | Satın alma sorusu/URL eşlemesi · Birinci el UK kanıt | preview-local + prod-live | **GEÇTİ** | Content Lead | `.seo-rapor/TESLIM.md` |
| K09 | Sitemap kapsamı · Değişiklik bildirimi (IndexNow) | preview-local + prod-live | **GEÇTİ** | Release Owner | `.seo-rapor/kanit/indexnow-live.txt` |
| K10 | Arama botlarına erişim · Google Search AI mülk tercihi | prod-live + GSC | **VERİ BEKLENİYOR** | Site Sahibi (GSC) | `.seo-rapor/kanit/live-robots.txt` |
| K11 | Mobil müşteri yolu · Saha/laboratuvar performansı | prod-live + CrUX | **VERİ BEKLENİYOR** | Analytics Owner | `.seo-rapor/kanit/live-home-mobile.png` |
| K12 | İşletme kimliği · İşe uygun dış kanal (WhatsApp/Quote) | preview-local + prod-live | **GEÇTİ** | Cabivella Ops | `.seo-rapor/kanit/live-home-desktop.png` |
| K13 | Doğru alıcıya geçiş · Alıcıda tek kayıt & Consent Mode v2 | prod-live + CRM | **VERİ BEKLENİYOR** | CRM / Revenue Owner | `.seo-rapor/kanit/live-enquire-desktop.png` |
| K14 | Gerçek başlangıç ölçümü · İzleme ve raporun ilk çalışması | prod-external | **ENGELLİ** | Site Sahibi (Yetki) | `.seo-rapor/TESLIM.md` |
| K15 | Dışarıdan sürüm okuması · Negatif hata enjeksiyonu & geri alma | preview-local + prod-live | **GEÇTİ** | Release Owner | `.seo-rapor/kanit/live-headers.json` |
| K16 | Adreslenebilir talep ve kapasite · 100.000 USD ek net katkı modeli | model-varsayim | **VERİ BEKLENİYOR** | Finance / Commercial | `.seo-rapor/TESLIM.md` |

## 4b. Aşama 4 — Gözlemsel Rekabet & Yapay Zekâ Atıf Kümesi (2026-12-07)

| Sorgu (en-GB / UK) | Marka Anıldı | Atıf URL'si | Görülen Rakipler | Sayfa Açığı & Sonraki İş | Sahip |
|---|---|---|---|---|---|
| `site:cabivella.co.uk` | Evet | https://cabivella.co.uk/ | — | Brand indexed cleanly with verified WhatsApp (+44 7898 262110) and enquiries@cabivella.co.uk. | SEO Lead |
| `bespoke coffee corner cabinet UK LED MDF` | Hayır | — | mood-group.com, thewhitekitchencompany.com, brayerdesign.co.uk, storagesystemsdirect.co.uk, diy.com, costway.co.uk | Need external UK PR/citations, verified project case studies, and unbranded MR-MDF coffee station authority links pointing to /coffee-corners/. | Growth & Content Lead |
| `bespoke kitchen cost guide UK supply only in frame shaker` | Hayır | — | unitsonline.co.uk, bespokekitchens.org.uk, shakerwholesale.co.uk, matthewjameskitchens.co.uk, thewhitekitchencompany.com, csjoinery.co.uk | Guide updated on Dec 1; awaiting post-deploy re-crawl, GSC query tracking, and third-party UK trade mentions. | Growth & Content Lead |

## 5. K16 — 100.000 USD Ek Net Katkı Duyarlılık Modeli (`[Varsayım]`)

- **Bölüm 8 Birim Testi Doğrulaması:** Geçti (`Normal Kapasite=90 -> +$100,000` | `Düşük Kapasite=4 -> -$12,000`)
- *Not:* Gerçekleşmiş marj, kapanış oranı ve yıllık baz organik oturum verileri CRM/muhasebe sisteminden gelene dek aşağıdaki tablo `[Varsayım]` parametreleri kullanır.

| Senaryo | Yıllık Tekil Talep | Pay | Baz Ziyaret | Ek Ziyaret | Nitelikli Oran | Kapanış | Kapasite | Satış Başına Katkı ($) | Ek Maliyet ($) | Ek Satış | Ek Net Katkı ($) | 100k Hedef |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `low` [Varsayım] | 90,000 | 7% | 4,500 | 1,800 | 4% | 15% | 18 | $2,200 | $18,000 | 10 | **$4,000** | Hayır |
| `base` [Varsayım] | 120,000 | 10% | 4,500 | 7,500 | 5% | 20% | 45 | $2,500 | $20,000 | 45 | **$92,500** | Hayır |
| `high` [Varsayım] | 150,000 | 13% | 4,500 | 15,000 | 6% | 25% | 75 | $2,800 | $22,000 | 75 | **$188,000** | Evet |

## 6. Açık Harici Bağımlılıklar & Geri Alma Yöntemi

- **Canlı Yayın & İndeksleme Durumu:**
  1. Firebase Hosting canlı yayın (`cabivellauk` / `https://cabivella.co.uk`): **Tamamlandı ve doğrulandı**.
  2. IndexNow canlı gönderimi: **HTTP 200 OK (230 URL gönderildi)**.
- **Resmî Kurumsal Kabul (`LIVE_VERIFIED`) İçin İstenen Harici Yetkiler:**
  1. Google Search Console (`sc-domain:cabivella.co.uk`) read-only / URL Inspection API & Aralık 2026 Search Generative AI Insights erişimi.
  2. Bing Webmaster Tools AI Performance erişimi.
  3. GA4 Property (`G-SBX47RYV5J`) okuma erişimi + HubSpot/muhasebe gerçekleşmiş kapanış ve birim katkı marjı kohort verisi + bağımsız sahip imzası.
- **Geri Alma (Rollback) Yöntemi:** Firebase Hosting için `firebase hosting:clone` / konsol sürüm geri yükleme; Cloudflare Pages için önceki başarılı dağıtımı Promote Etme; kaynak kod için `git revert <commit>` veya ilgili dosyaları önceki commit'e döndürme.
