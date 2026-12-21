MAZZGORD ADMIN — MÜŞTERİLER MENÜSÜ DÜZELTMESİ

Neden gerekli?
Önceki müşteri takip sürümünde müşteri ekranı ve Takip & Notlar alt sekmesi bulunuyordu; ancak Admin ana gezinme çubuğunda Müşteriler düğmesi eksikti. Bu yama ana menüye Müşteriler düğmesini ekler.

Uygulama:
1. Proje kökünde mevcut client/src/pages/Admin.tsx dosyasının yedeğini alın.
2. Bu ZIP'i proje köküne, klasör yollarını koruyarak açın ve dosyanın üzerine yazılmasına izin verin.
3. npm run check && npm test -- --run && npm run build komutlarını çalıştırın.
4. Hepsi başarılıysa npx wrangler deploy --env production ile Worker'ı yeniden dağıtın.

ÖNEMLİ: 009_customer_tracking.sql migration'ı önceki dağıtımda başarıyla uygulanmıştır. Bu düzeltme için migration veya D1 komutu çalıştırmayın. Yalnızca frontend/Admin dosyasını yeniden deploy edin.
