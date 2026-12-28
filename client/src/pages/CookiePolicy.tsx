import Navbar from "@/components/home/Navbar";
import { requestCookiePreferences } from "@/lib/cookieConsent";

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto max-w-4xl px-4 py-12">
        <h1 className="mb-8 text-4xl font-bold text-primary">Çerez ve Tarayıcı Depolama Politikası</h1>
        <div className="prose prose-lg max-w-none space-y-6 text-foreground">
          <p className="text-muted-foreground">Son güncelleme: 27 Aralık 2026</p>

          <h2 className="mt-8 text-2xl font-bold text-primary">1. Kapsam</h2>
          <p>Bu sayfa, mazzgord.com üzerinde çerezleri ve benzer tarayıcı depolama yöntemlerini nasıl kullandığımızı açıklar. Uygulama kodunda oturum ve bazı kullanıcı tercihleri için localStorage veya sessionStorage kullanılabilir; bu yöntemler tarayıcıya yerel veri kaydeder ve klasik HTTP çereziyle aynı teknik yöntem değildir.</p>

          <h2 className="mt-8 text-2xl font-bold text-primary">2. Depolama kategorileri</h2>
          <h3 className="mt-6 text-xl font-bold">Zorunlu depolama</h3>
          <p>Oturum açma, hesap ve ödeme akışını sürdürme, güvenlik ve kullanıcının açıkça başlattığı temel site işlevleri için gereken tarayıcı depolamasıdır. Tercih panelinde daima açık gösterilir; bu depolama kullanılmadığında ilgili hesap veya işlem işlevleri çalışmayabilir.</p>

          <h3 className="mt-6 text-xl font-bold">İşlevsel depolama (isteğe bağlı)</h3>
          <p>İzin verirseniz tema seçimi ve sohbet asistanındaki son konuşmalar bu tarayıcıda hatırlanabilir. İzin vermezseniz siteyi kullanmaya devam edebilirsiniz; tema ve sohbet geçmişi kalıcı olarak kaydedilmez. Bu izni geri aldığınızda bu amaçlar için kullanılan mevcut tarayıcı kayıtları temizlenir.</p>

          <h3 className="mt-6 text-xl font-bold">Analitik (isteğe bağlı)</h3>
          <p>İzin verilmediğinde uygulama analitik olaylarını göndermeye veya analitik amaçlı A/B test tanımlayıcısı saklamaya başlamaz. İzin verilirse A/B test varyantı ve tanımlayıcısı bu tarayıcıda saklanabilir; harici bir analitik sağlayıcıya gönderim yapılmaz.</p>
          <p>Bu sürümde Google Analytics 4 (GA4) ve Microsoft Clarity etiketleri etkin değildir. Analitik tercihini açmanız bu betikleri yüklemez.</p>

          <h3 className="mt-6 text-xl font-bold">Reklam (isteğe bağlı)</h3>
          <p>Bu sürümde Google AdSense veya başka bir reklam betiği etkin değildir; reklam amaçlı tarayıcı depolaması kullanılmaz. Reklam tercihini açmanız reklam betiği yüklemez.</p>

          <h2 className="mt-8 text-2xl font-bold text-primary">3. Tercihlerinizi seçme ve değiştirme</h2>
          <p>İlk tercih panelinde isteğe bağlı kategoriler önceden seçili değildir. “Tüm isteğe bağlıları kabul et”, “Yalnızca zorunlular” veya “Tercihleri yönet” seçeneklerinden birini kullanabilirsiniz. Seçim bu tarayıcıda saklanır; daha sonra sayfanın alt köşesindeki “Çerez tercihleri” düğmesinden açılabilir veya tarayıcınızdaki site verilerini silerek sıfırlanabilir. Tarayıcı verilerini silmeniz seçim kaydını ve hatırlanan tercihleri de kaldırabilir.</p>
          <p>Tercih panelinde analitik ve reklam kategorilerinin seçilebilmesi, şu an etkin olmayan GA4, Clarity veya AdSense sistemlerini çalıştırmaz. Bu sistemler ileride eklenirse amaç, sağlayıcı ve depolama bilgileri ayrıca güncellenecek, gerekli tercih kontrolü uygulanacaktır.</p>
          <button
            type="button"
            onClick={requestCookiePreferences}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-primary px-5 py-3 font-semibold text-primary hover:bg-primary/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Çerez tercihlerini aç
          </button>

          <h2 className="mt-8 text-2xl font-bold text-primary">4. Üçüncü taraf hizmetleri</h2>
          <p>Ödeme, oturum açma veya güvenlik gibi kullanıcı tarafından başlatılan işlevlerde ilgili hizmet sağlayıcısına bağlantı kurulabilir. Bu hizmetlerin ve veri alıcılarının açıklaması için <a href="/gizlilik" className="text-primary underline">Gizlilik Politikası</a> sayfasına bakın. Bu bağlantılar analitik veya reklam izni olarak değerlendirilmez.</p>

          <h2 className="mt-8 text-2xl font-bold text-primary">5. Daha fazla bilgi</h2>
          <p>Çerez uygulamalarına ilişkin genel bilgi için <a href="https://www.kvkk.gov.tr/Icerik/7353/Cerez-Uygulamalari-Hakkinda-Rehber" target="_blank" rel="noopener noreferrer" className="text-primary underline">Kişisel Verileri Koruma Kurumunun Çerez Uygulamaları Hakkında Rehberi</a> incelenebilir. Bu politika teknik uygulamayı açıklar; tek başına hukuki danışmanlık veya mevzuata uygunluk garantisi değildir.</p>
          <p>Gizlilik soruları için <a href="mailto:info@mazzgord.com" className="text-primary underline">info@mazzgord.com</a> adresinden ulaşabilirsiniz.</p>
        </div>
      </div>
    </div>
  );
}
