MAZZGORD — Admin müşteri takibi

Bu yama, mevcut Admin > Müşteriler ekranına müşteri bazlı “Takip & Notlar” alt sekmesini ve manuel yeni müşteri takip kaydı formunu ekler.

Takip alanları: aşama (Yeni, İletişimde, Teklif gönderildi, Yanıt bekleniyor, Takip gerekli, İş alındı, Kapandı), öncelik, müşteri kaynağı, sorumlu kişi, sonraki takip tarihi, son görüşme zamanı ve tarihçeli iç notlar. Kişi listesinde aşama/öncelik/takip tarihi görünür. E-posta üzerinden mevcut müşteri kaydıyla eşleştirilir; takip profili olmayan eski müşteriler ilk kayıtta oluşturulur. Manuel kayıt, müşteri hesabı veya giriş şifresi oluşturmaz.

Değişen/eklenen dosyalar
- routes/admin.js
- client/src/pages/Admin.tsx
- migrations/009_customer_tracking.sql
- tests/admin_customer_tracking.test.ts

Kurulum (proje kökünde)
1. Önce kod ve production D1 yedeğini alın.
2. ZIP içeriğini proje köküne, göreli yolları koruyarak açın.
3. Kontrol/test/build: npm run check && npm test -- --run && npm run build
4. Check/test/build başarılıysa, yalnızca production veritabanına migration'ı bir kez uygulayın:
   npx wrangler d1 execute mazzgord-db --remote --file=migrations/009_customer_tracking.sql --env production
5. Sonra production Worker/site deploy edin:
   npx wrangler deploy --env production

Önemli: Preview ortamı production ile aynı D1 kimliğini kullanıyor. Preview komutu/ortamı kullanmayın. Eski 005 migration'ını yeniden çalıştırmayın; bu yama için yalnızca 009_customer_tracking.sql gereklidir. Bu ZIP kod ve migration'ı içerir; kendi başına canlıya deploy yapmaz.
