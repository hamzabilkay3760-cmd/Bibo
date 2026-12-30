# BİBO Parfüm — organik arama ve lansman planı

Tarih: 30 Aralık 2026. Yalnızca bibo-tasarim-v1 test dalı. www.biboparfum.com canlı siteye, DNS'e, hesaplara veya reklam bütçesine müdahale edilmedi.

## Araştırma ve konumlandırma

İncelenen arama sonuçlarında pazaryerleri, muadil koku odaklı mağazalar ve uzman parfüm satıcıları bulunuyor. Aşağıdaki kıyaslama, görülen halka açık sayfaların içerik ve navigasyon yapısıdır; Google'daki kesin sıralama, trafik ya da aylık aranma hacmi ölçümü değildir.
- EGZQTİK: Extrait/EDP, koleksiyon ayrımı, koku aileleri ve koku bulucu; 50 ml örnekleri 900 TL. https://egzotikparfum.com/
- Safir: Odunsu ve çiçeksi koleksiyonlar, alt filtreler, Extrait de Parfum 50 ml ürün adları; incelenen odunsu örnekler 1.249 TL. https://safirparfum.com/collections/odunsu-parfumler
- Tiyrus: Extrait de Parfum kategorisi, cinsiyet/hacim/koku türü filtreleri; 50 ml örnekleri kampanyalı 1.904,50–1.979,50 TL. https://tiyrus.com.tr/extrait-de-parfum
- Arabica: Koku ailesine göre ürün keşfi, Extrait de Parfum 50 ml ürünleri; incelenen Mykonos örnekleri yaklaşık 1.979 TL. https://arabicaparfum.com.tr/odunsu-parfumler

Görülen fiyatlar örnektir, değişebilir. Marka kıyası için aynı ürün niteliği veya kalite eşdeğerliği iddia edilmez. BİBO'nun konumu: kendi adıyla tanıtılan altı seçilmiş 50 ml Extrait de Parfum, 1.750 TL, ücretsiz kargo ve koku danışmanı. Rakip marka adları ve muadil ifadeleri müşteri yüzüne veya SEO metaverisine yazılmaz. Kanıtlanmamış kalıcılık, yoğunluk yüzdesi, değerlendirme ya da stok durumu kullanılmaz.

## Arama niyeti — hedef sayfa haritası

| Öncelik | Hedef sorgular | Sayfa |
| --- | --- | --- |
| 1 | BİBO parfüm, Bibo parfum, BİBO Extrait de Parfum | / |
| 1 | erkek parfümü, erkek Extrait de Parfum 50 ml, erkek parfümleri | /erkek-parfum |
| 1 | kadın parfümü, kadın Extrait de Parfum 50 ml, kadın parfümleri | /kadin-parfum |
| 1 | ferah odunsu erkek parfümü, bergamotlu erkek parfümü | /parfum/regale |
| 1 | sıcak aromatik erkek parfümü, lavantalı erkek parfümü, tonka notalı parfüm | /parfum/potere |
| 1 | meyvemsi erkek parfümü, miskli erkek parfümü, tropikal meyve notalı parfüm | /parfum/eterno |
| 1 | amber çiçeksi kadın parfümü, badem kakao notalı parfüm | /parfum/aurea |
| 1 | lavantalı kadın parfümü, vanilyalı çiçeksi parfüm, neroli notalı parfüm | /parfum/perla |
| 1 | ferah çiçeksi kadın parfümü, beyaz miskli koku (misk notası), şeftali notalı parfüm | /parfum/fiore |
| 2 | parfüm nasıl seçilir, koku aileleri, günlük kullanıma uygun parfüm | /koku-rehberi |
| 2 | extrait de parfum nedir, extrait edp edt farkı | /koku-rehberi/extrait-de-parfum-nedir |
| 2 | koku piramidi nedir, üst orta alt nota ne demek | /koku-rehberi/koku-piramidi-nedir |

Sorgular öneri niteliğindedir; gerçek hacim ve rekabet verisi Google Ads Anahtar Kelime Planlayıcı, kullanılan pazar/ülke Türkiye, dil Türkçe ile doğrulanır. Canlı site Search Console hesabı bağlı değil; indeks ve trafik durumu hakkında kesin hüküm verilmez. Canlı siteyi arama aracı üzerinden açma denemesi başarılı olmadı.

## V45 uygulanmış teknik yapı

- 12 ayrı statik HTML sayfası, birbirine bağlı, temiz URL'ler.
- Başlık, benzersiz meta açıklama, tek H1, canonical, OG/Twitter metadata, ürün görsel alt metni.
- Product + Offer (fiyat ve TRY), CollectionPage + ItemList, Article, WebSite, Organization JSON-LD.
- Fiyatlar mevcut ürün kaynaklarından okunur. GTIN, stok, puan ve yorumlar uydurulmaz.
- Ürün sayfalarında gerçek nota profili, kimlere uygun olduğu ve kategori/rehber bağlantıları.
- Ayrı kadın/erkek kategorileri; üç koku rehberi. Koku testi ve mevcut kartlar korunur.
- Sitemap: ana sayfa, 6 ürün, 2 kategori, 3 rehber.
- Preview noindex/nofollow ve robots Disallow: /. Vercel hazır olsa bile canlı sitede indeksleme yapılmamıştır.
- Üretim build kaynağı: index.html + build-seo.cjs + vercel.json. Ürün açıklamaları tek kaynaktan alınır; oluşturulan dist/ dosyaları yeniden üretilir.
- V45 test yayınında 14 uç nokta (12 sayfa, robots.txt, sitemap.xml) HTTP 200; 12 sayfaya özel canonical ve noindex doğrulandı. JSON-LD ayrıştırma ve dahili bağlantı testleri geçti. Görsel cihaz ve ödeme akışı testleri ayrı yapılmalıdır.

## Gerçek siteye geçiş — yazılımcı için

1. Mevcut canlı site URL'leri ve Search Console dışa aktarımlarını kaydet; mevcut önemli adresleri yeni eşdeğer sayfalara 301 ile yönlendir. Eski URL'ler bilinmeden kör yönlendirme yapma.
2. Ürün, fiyat, GTIN/barcode, gerçek stok, kargo, ödeme ve iade bilgilerini doğrula. Ödeme entegrasyonu testte gerçek işlem almıyor.
3. Mevcut build işlemi Vercel'de çalışır. Başka sunucuda aynı asset hazırlama adımlarını ve Node build-seo.cjs komutunu uygula; dist içeriğini sun. Uzantısız /parfum/regale vb. adreslerin HTTP 200 sunulduğunu kontrol et.
4. İndeksleme ancak açık canlı yayın onayıyla: BIBO_PUBLIC_ORIGIN=https://www.biboparfum.com, BIBO_ENABLE_INDEXING=1 ve VERCEL_ENV=production. Üretim koşullarını ayrıca kontrol et. Preview hiçbir durumda indekslenmemeli.
5. Her URL için canonical gerçek canlı adrese, robots index/follow, robots.txt Allow + gerçek sitemap, HTTPS, HTTP 200, 404 ve gerçek yönlendirmeler kontrol edilir. Vercel preview ile gerçek siteyi karıştırma.
6. Google Search Console'da alan adı doğrulanır; sitemap gönderilir; URL Denetleme ile ana sayfa, iki kategori ve 6 ürün kontrol edilir. Rich Results Test ile ürün verisini doğrula. Erişim yoksa kullanıcı/yazılımcıdan yetkilendirme iste.
7. Gerçek satın alma tamamlandıktan sonra Merchant Center ücretsiz listelemeler için doğrulanmış ürün verileri (fiyat, stok, GTIN varsa, kargo ve iade) hazırlanır. Gerçek olmayan satın alma veya stok durumu bildirilmez.
8. Mobil performans ve kullanıcı deneyimi: LCP ≤2,5 sn, INP ≤200 ms, CLS ≤0,1 hedefle (gerçek kullanıcı verisi 75. yüzdelik). Açılış logosu ve çalışan animasyonları korunarak optimize et. Bu metriklerin ölçümü henüz yapılmadı.

## İlk 90 gün — sürdürülebilir çalışma

- İlk hafta (canlı yayın sonrasında): Site haritası, 404/301, indeks durumu, ürün zengin sonuç uygunluğu, ölçüm ve mobil cihaz testi; başlangıç verileri kaydedilir.
- 2–4. hafta: Search Console'dan markalı ve markasız sorguları ayır; gösterim, tıklama, CTR ve ortalama konum trendlerini kategori ve ürün bazında karşılaştır. Gerçek satın alma ölçümü etkinleştirildikten sonra organik siparişleri takip et.
- 2. ay: Gösterim alıp az tıklanan sorguları title/açıklama ve içerik kalitesi yönünden incele. Müşteri sorularından yararlanılarak gerçekten faydalı 1–2 özgün rehber üret; ör. mevsime göre koku seçimi, ferah kokular ile sıcak kokuların farkı. Var olmayan ürün ailesi için boş sayfa açma.
- 3. ay: Organik satın alma ve markasız görünürlük hedeflerini başlangıç verileriyle karşılaştır. İyi performans gösteren içerikleri iyileştir; gerçek kullanıcı yorumları, ürün fotoğrafları, güvenilir marka tanıtımları ve ilgili yayınlarda doğal editoryal bağlantılar geliştir.
- Her ay: Search Console (tıklama/gösterim/CTR/konum + indeks ve ürün raporları); ürün ve stok verisi tutarlılığı; mobil performans; bozuk link ve 404'ler; organik siparişler. Mutlak sıralama garanti edilmez.
- Reklam isteğe bağlıdır: marka ve yüksek satın alma niyetli sorgular için küçük kontrollü test, ödeme ve dönüşüm ölçümü hazır olduğunda. Organik sıralama reklam harcamasıyla satın alınmaz.
- Hitbot, yapay tıklama, sahte yorum, toplu düşük kaliteli içerik, satın alma amaçlı link ağı, anahtar kelime doldurma kullanılmaz.

## Temel resmi kaynaklar

- Google SEO başlangıç kılavuzu: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- E-ticaret site yapısı: https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure
- Merchant listing: https://developers.google.com/search/docs/appearance/structured-data/merchant-listing
- Google spam ilkeleri: https://developers.google.com/search/docs/essentials/spam-policies
- Search Console performans: https://support.google.com/webmasters/answer/17010961
- Core Web Vitals: https://developers.google.com/search/docs/appearance/core-web-vitals
- Anahtar Kelime Planlayıcı: https://support.google.com/google-ads/answer/7337243
- Merchant Center ücretsiz listelemeleri: https://support.google.com/merchants/answer/13889434
- IFRA konsantrasyon sınıflandırmaları: https://ifrafragrance.org/transparency-list/about-the-ifra-transparency-list


## V48 — Search Console ve GA4 devreye alma kontrol listesi

Bu sürümde Google hesapları açılmamıştır, hiçbir gerçek doğrulama kodu veya ölçüm kimliği eklenmemiştir. Preview'da canlı ölçüm ve indeksleme her durumda kapalıdır. Test sayfalarında çerez tercihleri menüden ve ilgili sayfa altlarından denenebilir; tercih sadece tarayıcıda saklanır, Google etiketi yüklenmez.

### Canlıya geçiş (yazılımcı / hesap sahibi)

1. Search Console'da `biboparfum.com` Domain mülkü oluştur veya mevcut mülkü doğrula. Google'ın verdiği TXT kaydını DNS yöneticisine ilet; mevcut DNS kayıtlarını silme/değiştirme. Alan adı mülkü için DNS doğrulaması gerekir. URL-prefix mülkü tercih edilirse Google'ın sağladığı HTML meta doğrulama kodunun yalnızca content kısmı `BIBO_GSC_VERIFICATION` değişkenine girilebilir.
2. GA4'te BİBO Parfüm için web veri akışı oluştur veya mevcut mülkü doğrula. Gerçek `G-...` ölçüm kimliğini al; Google hesabı parolası veya özel anahtar gerekmez. Gelişmiş ölçümde otomatik form etkileşimleri, site içi arama, dış bağlantılar gibi otomatik olayları değerlendirin; bu uygulamada kontrol edilen manuel e-ticaret olayları esas alınır. Özellikle form içerikleri ve kişisel bilgiler ölçüme gönderilmemelidir.
3. Kod ancak beş koşul birlikte sağlandığında Google Analytics açar: `VERCEL_ENV=production`, `BIBO_PUBLIC_ORIGIN=https://www.biboparfum.com`, `BIBO_ENABLE_INDEXING=1`, `BIBO_ENABLE_ANALYTICS=1` ve geçerli `BIBO_GA4_MEASUREMENT_ID=G-...`. Gerçek alan adı tarayıcıda ayrıca kontrol edilir. Test projesine bu ayarlar girilmez.
4. Çerez envanteri, Google Analytics kullanım amacı, saklama/aktarım koşulları ve aydınlatma metinleri hesap sahibi ve uzmanıyla tamamlanmadan ölçüm açılmaz. Basic consent mode: Google etiketi ancak açık tercih sonrası yüklenir; reklam depolaması, reklam kişiselleştirmesi ve reklam kullanıcı verisi varsayılan olarak kapalı kalır. Tercih geri alınabilir. İzin durumu tarayıcıda saklanır; siteyi çalıştıran sepet depolaması bundan bağımsızdır.
5. Canlı sayfada Search Console doğrulamasını tamamla; gerçek alan adı üzerinden sitemap.xml erişimini doğrula, ardından Search Console'da https://www.biboparfum.com/sitemap.xml gönder. Test sitemap'i gönderilmez. Search Console ve GA4 mülkleri bağlanabilir; yönetim panelinde erişimler gerekli.
6. Tag Assistant / GA4 DebugView ile izin öncesi sıfır Google bağlantısı, kabul/ret ve geri alma, ürün görüntüleme, koleksiyon görüntüleme, sepete ekleme/çıkarma, sepet ve ödeme başlangıcı olaylarını gerçek cihazda doğrula. Ürün kimlikleri şimdilik `bibo-regale` benzeri sabit analitik kimliklerdir, gerçek ürün SKU/Merchant Center identifikasyonları kesinleşince eşleştir. `purchase` yalnızca doğrulanmış başarılı gerçek ödeme onayından sonra işlem kimliğiyle (tekrar gönderilmeyecek şekilde) bağlanır; prototipte satın alma simülasyonu sayılmaz.
7. Google etiketi ve ölçüm ID'si bağlanmadan veriler akmaz; Search Console sahiplik doğrulaması olmadan indeks raporları görünmez. Bu aşamada Google sıralaması veya organik trafik ölçülmüş değildir.

Resmi dokümanlar:
- Search Console mülkiyet doğrulama: https://support.google.com/webmasters/answer/9008080
- Google basic consent mode: https://developers.google.com/tag-platform/security/guides/consent
- GA4 e-ticaret olayları: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce


## V49 — Merchant Center ürün veri kaynağı hazırlığı (30 Aralık 2026)

- Altı BİBO ürünü için Google veri alanlarını hazırlayan `merchant-catalog.cjs` modülü eklendi. Fiyat, ürün açıklaması, görsel ve bağlantı alanları sayfa üreticisinin aynı verisinden alınır. Analitik ve katalog kimlikleri aynı `bibo-regale` biçimindedir; bunlar gerçek GTIN değildir.
- Marka sahibinin stokta mevcut dediği altı ürün, taslakta `in_stock` olarak işaretlenmiştir. Bu bir açılış stoğu anlık görüntüsüdür; GitHub deposu halka açık olduğundan kesin stok adetleri repoya ve test sitesine yazılmadı. Gerçek stok adedi ve satış sonrası düşüş ileride yetkili stok sisteminde yönetilmelidir.
- GS1 barkodları alınmış olmakla birlikte gerçek ürün bazlı GTIN numaraları henüz sağlanmadığından altı GTIN alanı null bırakıldı. Yeni satış ürünü olduğu varsayımıyla condition=new hazırlık alanı kullanıldı; lansmanda teyit edilir.
- Test çıktısı `/merchant-catalog-preview.json` yalnızca taslaktır, Google'a yüklenmez. Preview alan adlarını hedefleyen bir XML yoktur. Test sayfalarının noindex/robots engeli korunur. Taslak JSON'a X-Robots-Tag de uygulanır. Canlı derleme bu taslağı üretmez; hiçbir derleme otomatik Merchant XML oluşturmaz.
- `buildMerchantFeed` ileride canlı veri ile çağrılabilecek, GTIN basamak/check-digit, tekrarsız ID/GTIN, canlı URL, fiyat, stok ve gerekli alan kontrollerini yapan bağımsız XML üreticisidir. Tüm canlı kontroller onaylanmadan ve güncel ürün verisi doğru şekilde verilmeden XML üretmez. Hiçbir Google hesabına bağlanmaz veya veri göndermez. GS1 numarasının formatı, gerçek tahsisin kanıtı değildir.
- Canlıya geçmeden önce: işletme ve alan adı doğrulaması; gerçek GTIN'lerin ürünlerle tek tek eşleştirilmesi; çalışan ödeme, stok ve sipariş sistemi (testte gerçek ödeme yok); canlı ürün sayfası/checkout/Offer şemasında eşleşen fiyat ve stok; Türkiye ücretsiz kargo, 1–3 iş günü hazırlık ile gerçek taşıma sürelerinin ayrımı; güncel iade ve teslimat politikası; ürün görseli ve URL erişimi. Ardından hesap sahibi Merchant Center veri kaynağı ekler ve güncel katalog otomatik beslenir. Stok bittiğinde hem sitede hem katalogda aynı anda out_of_stock görünmelidir. Reklamlar ayrıca ve yalnızca onayla açılır.
- Google resmi ürün veri gereksinimleri: https://support.google.com/merchants/answer/7052112
- Google ürün verisi optimizasyonu: https://support.google.com/merchants/answer/7380908


## V50 — Onaylanan GS1 barkod eşleştirmesi

Marka sahibi ilk altı GTIN numarasını REGALE, POTERE, ETERNO, AUREA, PERLA, FIORE sırasıyla doğruladı. Kalan dört barkod henüz ürünlere atanmadığı için açık repoya veya katalog çıktısına alınmadı. Tek kaynak `merchant-catalog.cjs` içindeki `assignedGtins` eşleştirmesidir; her ürünün yapılandırılmış verisinde `gtin13` ve test Merchant kataloğunda `gtin` aynı değer kullanır. Altı barkod EAN-13 kontrol basamağı ve benzersizlik kontrollerinden geçti. Hesap sahibinin eşleştirme beyanı esas alındı; bağımsız GS1 tahsis sorgusu yapılmadı. Canlı ödeme, stok, alan adı ve Merchant onayları beklediğinden katalog hâlâ gönderime kapalıdır, test indekslenmez. Önceki V49'daki eksik GTIN notu bu sürümle çözülmüştür.


## V51 — Mobil, tablet ve masaüstü kullanılabilirlik düzeni

- Ürün detayında 900 px ve altındaki ekranlar için sıkışmayan tek sütun, uyarlanabilir şişe yüksekliği ve ürün rengine dokunmadan 44 px ürün geçiş hedefleri. 480 px altında fiyat / sepete ekleme dikey; 360 px altında koleksiyon kartları tek sütun. Daha geniş ekranların mevcut görünümü korunur.
- Mobil sepette ürün adı, adet ve fiyat küçük ekranlarda taşmayacak şekilde satırlara ayrıldı. Adet butonları 44 px, form alanları min-width:0 ve dialog dinamik ekran yüksekliğine uyumlu. Ödeme sistemi halen test; hiçbir gerçek sipariş oluşturulmaz.
- Menü, sepet ve koku testi açıkken arka plan kaydırması ve odak erişimi kontrol edilir; menü/sepet klavye odağını içeride tutar, kapanınca önceki görünür kontrole döner. Menüye Hakkımızda erişimi, sepet kapatma ve ürün oklarına açıklayıcı erişilebilir adlar eklendi. Ana sayfa fragmanları sticky header altında kalmasın diye kaydırma konumu düzeltildi. Klavye odağı vitrindeyken otomatik geçiş bekler; mevcut 5 sn otomatik ve manuel kaydırma korunur.
- 12 HTML çıktısında gömülü JS sözdizimi ve JSON-LD doğrulandı; katman kilidi mantığı izole sahte DOM ile denendi. GTIN, fiyat, stok taslağı ve test noindex korunur. Gerçek Safari/Chrome ekran görüntüsü ve dokunmatik cihaz testi bu ortamda tarayıcı motoru bulunmadığından yapılamadı; gerçek cihaz kabul testi açık kalır.


## V52 — Sepet ve misafir sipariş deneyimi

- Üç aşamalı taslak: Sepet → Teslimat → Ödeme ve sipariş özeti. Ürün fiyatları sayfa üreticisinin aynı kaynağından alınır; sepet satırı, toplam ve özet tutarlıdır. Ücretsiz kargo ve 1–3 iş günü kargoya teslim bilgisi gösterilir. Geniş ekranda özet sağda, dar ekranda akış tek sütunda; seçili ürünün sipariş paleti korunur.
- Teslimat alanları zorunlu ad-soyad, e-posta, Türkiye telefonu, il/ilçe, adres; posta kodu isteğe bağlıdır. Adres doğrulaması temel biçim kontrolüdür, gerçek adres veya kargo doğrulaması değildir. Geri dönüp düzeltilebilir. Son aşamada kullanıcı girdileri textContent ile gösterilir, HTML olarak işlenmez.
- Prototipte adres verileri yalnızca açık sepetin geçici belleğindedir; kapatınca, sepet boşalınca veya sayfadan ayrılınca silinir. Form alanlarının name özniteliği yoktur; gönderim engellenir, kart bilgisi alınmaz, sipariş yaratılmaz. Üyelik ekranı mevcut entegrasyonun beklediğini açıkça belirtir; kapıda ödeme yoktur. Canlı form, ödeme sağlayıcısı ve adres doğrulama entegrasyonu sonraki aşamadır.
- 12 HTML çıktısı JS ve yapılandırılmış veri sözdizimi kontrolünden geçti. İzole DOM simülasyonunda 3 ürün/5.250 TL toplam, geçersiz telefon, özet, geri dönüp düzenleme, zararlı HTML metninin kaçışsız yürütülmemesi, geçici bilginin silinmesi ve boş sepet kontrol edildi. Gerçek tarayıcı ve cihaz görsel kabul testi henüz yapılmadı. Ana site, indeksleme, gerçek ödeme, Google hesapları ve stok sistemi değiştirilmedi.


## V53 — İletişim ve müşteri desteği

- /iletisim sayfası mevcut mineral taş/espresso renkleriyle oluşturuldu. Marka e-postası merhaba@biboparfum.com; sipariş ve teslimat, ürün seçimi, iptal/iade ve genel destek için konulu mailto bağlantıları. Kullanıcı kendi posta uygulamasında gönderir; otomatik mesaj gönderimi, destek sunucusu veya form veri depolaması yoktur. Kesinleşmemiş çalışma saatleri veya yanıt süresi iddiası eklenmedi. ContactPage şeması ve sitemap, menü, alt bağlantılar, ürün detayları ve sepet/teslimat özeti erişimi eklendi.
- Marka sahibinin kişisel WhatsApp hattı yalnızca yetkilendirilmiş test amaçlı olarak Vercel Preview ortamında `BIBO_TEST_WHATSAPP_NUMBER` hassas değişkeniyle bibo-tasarim-v1 dalına kapsamlandı. Numara açık GitHub deposunda, sitemap'te, JSON-LD'de veya Merchant verisinde yoktur. Build yalnızca doğrulanan preview dalı ve test Vercel alan adı için /iletisim sayfasına wa.me bağlantısı ekler; tüm canlı/indexlenebilir ve farklı origin çıktılarında kapalı kalır. Önizleme sayfasına erişebilen kişiler link hedefinden numarayı görebilir; paylaşım sırasında dikkate alınmalı ve lansmandan önce kurumsal hat belirlenmeli. WhatsApp mesajı otomatik gönderilmez.
- 13 HTML çıktısı sözdizimi ve yapılandırılmış veri kontrolünden geçti; sahte test numarası ile önizleme/üretim/başka origin ayrımı, numaranın diğer çıktılarda bulunmaması ve link erişimi doğrulandı. Gerçek cihaz görünümü henüz sınanmadı. Canlı siteye, DNS'e ve satışa müdahale edilmedi.

## V54 — Sıkça sorulan sorular
- /sss: dört kategoride 15 soru, yerel details/summary açılır yanıtları, mobil uyumlu kategori navigasyonu ve iletişim desteğine bağlantı. Kullanıcı tarafından belirlenen ücretsiz kargo, 1–3 iş günü kargoya teslim, 50 ml Extrait de Parfum ve kapıda ödeme olmaması bilgileri korunmuştur. Henüz kurulmamış ödeme ve kargo entegrasyonları çalışıyor gibi gösterilmez. İade metni var olan koşullara bağlanır.
- FAQPage yapılandırılmış verisi görünür yanıtlarla aynıdır; arama sonucu özel görünüm garantisi yoktur. Sitemap, menü ve uygun sayfaların alt navigasyonu güncellendi. 14 HTML çıktısında script ve JSON-LD kontrolü başarılı; gerçek cihaz görsel testi henüz yapılmadı. Test WhatsApp kapsamı ve robots engeli korunur. Canlı siteye dokunulmadı.

## V55 — Kalıcılık garantisi
- Marka sahibinin kişisel deneyimi ve açık talebi doğrultusunda SSS yanıtında 12 saat kalıcılık garantisi belirtildi; algılanan yoğunluğun değişkenliği ayrı ifade edildi. Görünür yanıt ve FAQ yapılandırılmış verisi eşleşiyor. Bu kişisel test bağımsız/genel ürün performans doğrulaması değildir. Canlı satıştan önce altı ürün için destekleyici test ve garanti uygulama koşulları netleştirilmeli.

## V56 — Site performansı (ikinci aşama, V47 sonrası)
- Ana sayfa marka açılışı 900 ms yerine 700 ms; aynı logo, metin, animasyon ve diğer tasarım korunur. Diğer sayfalarda başlangıçta aktif splash yok, aynı WebP logo dosyası kullanılır (base64 içeriği birebir doğrulandı).
- V47 responsive WebP kaynakları korunur; eski tarayıcı fallback'i 800px optimize kopyaya çevrildi. Ürün sayfalarında doğru srcset/sizes değerleriyle yüksek öncelikli görsel preload; SSS ve iletişim koku testinde de optimize görseller. Vitrin görünür alana yaklaşınca sadece mevcut ve komşu iki slayt hazırlanır; 5 sn otomatik geçiş ve manuel kaydırma korunur.
- Tüm 14 sayfadaki ortak klasik mağaza JS kodu içeriği değişmeden SHA-256 isimli tek dosyaya çıkarıldı; erken preload, orijinal senkron çalışma konumu ve 1 yıl immutable önbellek. Inline CSS sırası değişmedi (intro süresi hariç). Kaynak dosya değişiminde cache anahtarı değişir. Soğuk ilk ana sayfa HTML+JS gzip toplamı 52.842 B'den 53.922 B'ye çıkabilir; tekrar navigasyonda ortak JS önbelleği kullanıldığında avantajlıdır. HTML raw ölçümleri: ana sayfa 210.589→197.279 B, REGALE 189.773→171.060 B, SSS 202.985→185.170 B; gzip HTML tek başına sırasıyla 52.842→49.092, 49.174→40.102, 52.860→43.574 B. Ayrı JS gzip 4.830 B. Bunlar yerel derleme ölçümüdür; gerçek ağ/cihaz LCP, INP, CLS veya PageSpeed puanı değildir.
- Yerel Node derlemesi, 14 HTML/JSON-LD/JS, CSS sırası, aynı ortak JS, mobil aday görseller, seçici slider warmup simülasyonu, 5 sn interval, sitemap ve robots, test WhatsApp kapsamı doğrulandı. Browser gerçek cihaz performans testi henüz yapılmadı. Canlı siteye/DNS'e dokunulmadı.

## V57 — Gerçek tarayıcı kullanıcı deneyimi kontrolü
- Yetkili Vercel önizlemesi Chrome 1363×936 CSS piksel masaüstünde görüntülendi. Ana sayfa logo/iki görsel ve yatay taşma kontrolü, menü, altı ürün detayına geçiş, koku piramidi, erkek/kadın ürün rengi, sepete ekle ve hemen sipariş, 2×1750→1×1750 TL adet değişimi, ücretsiz kargo, 1–3 iş günü kargo teslimi, misafir teslimat formu (boş alanlarda form durdu; uydurma test verileriyle ödeme önizlemesine geçildi), ödeme altyapısı kapalı, sepet temizlendi. Koku testi 6 soruda REGALE önerisi ve detay bağlantısı çalıştı. Vitrin manuel/otomatik geçiş ve durdurma doğrulandı. SSS 12 saat garantisi açılır yanıt ve iletişim WhatsApp/e-posta bağlantıları görüldü; mesaj veya gerçek sipariş gönderilmedi.
- Ürünler arası geçiş anında arka plan görünürken ürün bilgisi ve fotoğrafın bir süre saydam kaldığı gözlendi. V57: yalnızca doğrudan ürün rotalarında erken kritik CSS ile sahne/bilgi saydamlaşması kaldırıldı; ürün görselinin hafif 350 ms konumsal hareketi, azaltılmış hareket tercihi, ürün renkleri ve bütün sayfa yapısı korundu. Koleksiyon, hikâye ve rehber scroll-reveal içerikleri ilk andan görünür; 350 ms hafif hareket korunur.
- Node derlemesi: 14 HTML (6 ürün) ve JSON-LD/JS geçerli; V56 ile yapılan kaynak karşılaştırmasında yalnızca amaçlanan CSS değişiklikleri var. Gerçek mobil/tablet viewport testi yapılmadı; mevcut responsive kurallar korundu. Canlı siteye, DNS, ödeme, stok ve kargo sistemine müdahale edilmedi.
