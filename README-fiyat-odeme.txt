MAZZGORD — canlı fiyat senkronizasyonu ve çok kalemli ödeme

Kapsam
- /fiyatlar tablosundaki pricing kayıtları Admin > Hizmetler > “Belge Bazlı Fiyatlar” bölümünde doğrudan kaynak olarak listelenir. Yaklaşık 63 belgenin tamamı /api/pricing verisinden okunur; ikinci bir kopya fiyat kaynağı oluşturulmaz.
- Ödeme kataloğunda her belge için Yeminli ve Noter ile toplam; yalnızca /fiyatlar sayfasında apostil varyantı olan belgelerde Apostil ile toplam seçeneği sunulur.
- Bir ödeme bağlantısına birden çok belge/varyant ve adet eklenebilir. Birim fiyatlar tarayıcıdan alınmaz; backend pricing veya aktif hizmet kaydından yeniden okur, toplamı kuruş üzerinden hesaplar ve satır fiyatlarını snapshot olarak saklar. iyzico sepetinde birden fazla ürün gönderilir.
- Eski scalar {amount,description,...} API şekli geriye uyumludur.

Yüklenecek dosyalar
routes/payment.js
routes/services.js
lib/paymentPricing.js
client/src/pages/Admin.tsx
client/src/components/admin/AdminServices.tsx
migrations/005_payment_line_items.sql
tests/payment_pricing.test.ts
tests/payment_catalog_route.test.ts

Canlıya geçiş (proje kökünde; canlı veritabanında değişiklik yapar)
1. Önce kaynak kodu ve Cloudflare D1 veritabanını yedekleyin. Preview ortamının production D1 kimlik bilgilerini kullandığını kontrol edin.
2. Proje dosyalarını yedekleyip yukarıdaki dosyaları göreli yollarını koruyarak kopyalayın.
3. Önce test/check/build çalıştırın: npm run check && npm test -- --run && npm run build
4. D1 migration'ını doğru production DB adı ve Wrangler ortamı ile tek sefer uygulayın: npx wrangler d1 execute DB_ADI --remote --file=migrations/005_payment_line_items.sql --env production
5. Worker ve varlıkları sizin yayın akışınızdan deploy edin (ör. proje yönergeniz bu ise npx wrangler deploy --env production). Deploy sonrası /admin, /api/admin/payment-catalog, test ödeme linki oluşturma ve iyzico sandbox/gerçek ödeme akışını kontrol edin.

Önemli
- Bu çalışma kodu hazırlar; burada canlı D1'e migration uygulanmadı ve site deploy edilmedi.
- Noter/apostil bağlantıları /fiyatlar sayfasında gösterilen toplamları kullanır. Fiyat açıklamanızda noter masrafının makbuzla teyit edileceği yazdığından, bu ödeme linki seçilen tablolu toplamı tahsil eder; özel/nihai tekliflerde manuel tutar seçeneği kalır.
- Yeni migration payment_line_items tablosunu ekler. Daha önce eski yama migration'ı uygulanmışsa 005 dosyasını tekrar çalıştırmadan önce mevcut tablo şemasını inceleyin; eski tabloya pricing_id/pricing_variant sütunları ALTER edilmelidir.
