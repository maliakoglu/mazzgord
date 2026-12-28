import Navbar from "@/components/home/Navbar";
import { requestCookiePreferences } from "@/lib/cookieConsent";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto max-w-4xl px-4 py-12">
        <h1 className="mb-8 text-4xl font-bold text-primary">Gizlilik Politikası</h1>
        <div className="prose prose-lg max-w-none space-y-6 text-foreground">
          <p className="text-muted-foreground">Son güncelleme: 27 Aralık 2026</p>

          <h2 className="mt-8 text-2xl font-bold text-primary">1. Veri sorumlusu</h2>
          <p><strong>MEHMET ALİ AKOĞLU / YEMİNLİ TERCÜMAN</strong></p>
          <p>KINIKLI MAH. 6080 SOK. NO 11 İÇ KAPI NO 4, 20160 PAMUKKALE / DENİZLİ</p>
          <p>E-posta: <a href="mailto:info@mazzgord.com" className="text-primary underline">info@mazzgord.com</a> · Telefon: +90 538 629 50 40</p>

          <h2 className="mt-8 text-2xl font-bold text-primary">2. İşlenen bilgi türleri</h2>
          <p>İşlenen bilgiler kullandığınız işleve göre değişir. Teklif, iletişim ve sipariş süreçlerinde ad-soyad, e-posta, telefon, mesaj/not, belge ve hizmet bilgileri, dil yönü, dosya adı, teslimat ve sipariş ayrıntıları işlenebilir. Ödeme akışında ödeme ve işlem bilgileri; hesabınıza girişte hesap bilgileri; site güvenliği ve kötüye kullanımı önleme amacıyla teknik bağlantı bilgileri de işlenebilir.</p>
          <p>Sohbet asistanına yazdığınız mesajlar yanıt oluşturulması için Cloudflare Workers AI hizmetine iletilir. Sohbet asistanına eklenen dosyalar yükleme ve teklif süreci için Cloudflare depolamasına gönderilir; mevcut sohbet API'si dosya içeriğini AI modeline iletmez. Lütfen sohbet alanına hizmet için gerekli olmayan hassas kişisel bilgi yazmayın.</p>

          <h2 className="mt-8 text-2xl font-bold text-primary">3. Kullanım amaçları</h2>
          <p>Bilgiler; çeviri talebinizi almak ve yanıtlamak, teklif hazırlamak, sipariş/ödeme/teslimatı yürütmek, sizinle iletişim kurmak, hesabı işletmek, kötüye kullanımı önlemek ve destek talebinizi yanıtlamak için ilgili işlev kapsamında kullanılır.</p>

          <h2 className="mt-8 text-2xl font-bold text-primary">4. Hizmet sağlayıcıları ve veri alıcıları</h2>
          <p>İşlevi kullandığınızda gerekli bilgi, ilgili hizmeti sunan altyapı sağlayıcısına iletilebilir. Uygulama kodunda görülen başlıca sağlayıcı ve alıcılar şunlardır:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Cloudflare:</strong> Site barındırma, güvenlik, dosya depolama, bot doğrulama ve sohbet yanıtı için Workers AI altyapısı. Sohbet mesaj metni AI yanıtı üretmek amacıyla bu altyapıya gönderilir.</li>
            <li><strong>Web3Forms:</strong> İletişim ve teklif formlarındaki iletişim ve talep alanlarının işletmeye e-posta bildirimi olarak iletilmesi.</li>
            <li><strong>Resend:</strong> Teklif, sipariş ve hesap işlemlerine ilişkin e-postaların gönderilmesi.</li>
            <li><strong>Telegram:</strong> Sunucu bildirimleri yapılandırılmışsa teklif veya iletişim bilgilerini içeren bildirimlerin işletme yöneticisine iletilmesi.</li>
            <li><strong>iyzico:</strong> Ödeme başlatıldığında ad, e-posta, telefon, IP adresi, işlem/ürün ve adres alanları ödeme isteğiyle iletilir. Uygulama ayrıca e-posta ve telefon bilgisinden üretilen sayısal bir değeri ödeme isteğindeki kimlik numarası alanına gönderir; bu değer kullanıcıdan alınmış T.C. kimlik numarası değildir.</li>
            <li><strong>Google:</strong> Google ile giriş yöntemini seçmeniz hâlinde giriş sağlayıcısı ve kimlik belirteci doğrulaması.</li>
            <li><strong>WhatsApp:</strong> WhatsApp üzerinden iletişimi kendiniz başlatırsanız, orada paylaştığınız içerikler WhatsApp/Meta hizmeti kapsamında işlenir.</li>
          </ul>
          <p>Bu liste, uygulama kodunda görülen işlevleri açıklar. Hizmet sağlayıcılarının güncel veri işleme bölgeleri, saklama koşulları ve varsa yurt dışı aktarım mekanizmaları bu kod incelemesiyle doğrulanmış değildir; yayımdan önce sağlayıcı sözleşmeleri ve hesap ayarları üzerinden ayrıca teyit edilmelidir.</p>

          <h2 className="mt-8 text-2xl font-bold text-primary">5. Belgeler ve saklama</h2>
          <p>Teklif veya sipariş için yüklenen kaynak belgeler ile teslim edilen sonuç dosyaları için belirlenen saklama politikası 90 gündür; süre sonunda otomatik silinmeleri hedeflenir. Bu süre genel bir mevzuat zorunluluğu olarak sunulmamaktadır. İletişim, hesap, sipariş ve ödeme kayıtları hizmetin yürütülmesi ve ilgili kayıt gereksinimleri için gereken süre boyunca tutulur; bu kayıtlar için burada doğrulanmamış sabit bir süre belirtilmemektedir.</p>

          <h2 className="mt-8 text-2xl font-bold text-primary">6. Teknik veriler, güvenlik ve tercihler</h2>
          <p>Cloudflare altyapısı, sitenin iletilmesi ve güvenliği kapsamında IP adresi, tarayıcı bilgisi, istek zamanı ve istenen sayfa gibi teknik verileri işleyebilir. Form kötüye kullanımını önlemek için Cloudflare Turnstile doğrulaması kullanılabilir.</p>
          <p>Bu sürümde Google Analytics 4, Microsoft Clarity ve Google AdSense etiketleri etkin değildir. Tema ve sohbet geçmişi gibi isteğe bağlı tarayıcı depolaması izin tercihine bağlıdır. Ayrıntılar ve tercihleri değiştirme yolu için <a href="/cerez-politikasi" className="text-primary underline">Çerez ve Tarayıcı Depolama Politikası</a> sayfasını inceleyebilir veya aşağıdaki düğmeyi kullanabilirsiniz.</p>
          <button
            type="button"
            onClick={requestCookiePreferences}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-primary px-5 py-3 font-semibold text-primary hover:bg-primary/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Çerez tercihlerini değiştir
          </button>

          <h2 className="mt-8 text-2xl font-bold text-primary">7. Haklar ve başvuru</h2>
          <p>6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamındaki başvurularınızı, talebinizi ve kimlik doğrulaması için gerekli bilgileri belirterek yukarıdaki e-posta veya posta adresine iletebilirsiniz. Başvurular ilgili mevzuat çerçevesinde değerlendirilir.</p>

          <h2 className="mt-8 text-2xl font-bold text-primary">8. Değişiklikler</h2>
          <p>Bu metin, kullanılan hizmetler veya veri işleme akışları değiştiğinde güncellenebilir. Güncel sürüm bu sayfada yayımlanır.</p>
        </div>
      </div>
    </div>
  );
}
