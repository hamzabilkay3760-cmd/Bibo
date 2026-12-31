# BİBO — iyzico / PayTR başvuru hazırlığı (V59, 31 Aralık 2026)

Bu değişiklik sadece test dalına aittir. Ödeme sağlayıcısı hesabı, ödeme alma, kart verisi, canlı sipariş, stok, kargo veya DNS etkinleştirilmemiştir. Test sayfası korunur ve noindex kalır.

## Hazırlanan sayfa ve akışlar
- Hakkımızda, İletişim (iki işletme telefonu, vergi ve oda bilgileri), teslimat/iptal/iade, mesafeli satış, ön bilgilendirme, gizlilik, KVKK, çerez, şartlar ve ödeme güvenliği sayfaları.
- Ayrı, işaretlenmemiş test ön bilgilendirme ve sözleşme onayları; dinamik sipariş özeti; KVKK bağlantısı veri girişinden önce. Ödeme düğmesi kapalıdır ve onaylar gerçek hukuki işlem oluşturmaz.
- Resmî iyzico logo paketindeki renkli kart bandı testte, hizmetin etkin olmadığı notuyla gösterilir. PayTR resmî görsel indirme bağlantısı 403 döndürdüğü için şimdilik marka ismi kullanılır; onaydan sonra resmî logo yüklenmeli.
- HTTPS'ye ek düşük-riskli HTTP güvenlik başlıkları, temel CSP (form-action sadece self; sağlayıcı entegrasyonunda gerektiği kadar güncellenmeli). Sıkı script CSP/PCI DSS uyumu henüz doğrulanmadı.

## Başvuru ve gerçek satış öncesi gerekli olanlar
1. KEP adresi edinilmedi; eklenmeli. Esnaf sicil veya MERSİS bilgisi varsa hesap sahibi doğrulamalı. Ticari adres ve telefonları vergi/oda belgeleriyle eşleştir.
2. Kozmetik ürün mevzuatı/ürün bildirim ve satış belgelerini, marka kullanım yetkisini, tedarikçi belgelerini, resmi şirket ve banka evraklarını işletme sahibi doğrulamalı.
3. İade taşıyıcısı, fiili teslimat süreleri, garanti koşulları, veri işleme/aktarım envanteri ve sözleşme metinleri hukuk/işletme tarafından son kez doğrulanmalı. Canlı işlemde siparişe özel onay, sözleşme sürümü, zaman ve kalıcı veri saklayıcısıyla teslimat sunucu tarafında uygulanmalı.
4. Sağlayıcı seçilip üye işyeri onayı alınmalı. Sunucu tarafında tutar/para birimi/ürün/stok doğrulaması; iyzico CheckoutForm veya PayTR iFrame; API anahtarları yalnızca sunucu ortam değişkenlerinde; sağlayıcı imza/doğrulama ve idempotent callback, sipariş güncelleme ve gerçek iade akışları test edilmeli.
5. Onaylı ödeme yöntemleri ve logolar gerçek entegrasyona göre gösterilmeli. HTTPS, güvenlik testleri, tarayıcı, mobil, kargo ve ödeme uçtan uca testleri tamamlanmalı. Test erişiminin sağlayıcı incelemesi için nasıl açılacağı ayrıca kararlaştırılmalı; Production veya DNS'e bu işte dokunulmadı.

## Resmî kaynaklar
- https://www.iyzico.com/isim-icin/hesap-olustur (başvuru koşulları)
- https://docs.iyzico.com/ek-bilgiler/iyzico-logo-paketi (logo)
- https://www.paytr.com/blog/sanal-pos-basvurusu-reddedildi-en-yaygin-5-neden-ve-cozumleri
- https://www.paytr.com/blog/sirket-kurmadan-sanal-pos-satin-alma-rehberi
- https://dev.paytr.com/iframe-api
- https://tuketici.ticaret.gov.tr/yayinlar/tuketici-bilgi-rehberi/mesafeli-sozlesmeler-hakkinda-bilgilendirme
- https://www.kvkk.gov.tr/SharedFolderServer/CMSFiles/fb193dbb-b159-4221-8a7b-3addc083d33f.pdf
