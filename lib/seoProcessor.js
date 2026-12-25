// SEO HTML processing — extracted from worker.js
import { seoData } from "./seoData.js";

const CSP = "default-src 'self'; script-src 'self' 'nonce-{{CSP_NONCE}}' https://a.impactradius-go.com https://cdn1.impact.com https://pagead2.googlesyndication.com https://static.iyzipay.com https://www.clarity.ms https://scripts.clarity.ms https://c.clarity.ms https://www.googletagmanager.com https://accounts.google.com https://googleads.g.doubleclick.net https://ep2.adtrafficquality.google https://tpc.googlesyndication.com https://www.google.com https://static.cloudflareinsights.com https://www.proz.com https://cdn.lordicon.com https://fundingchoicesmessages.google.com https://securepubads.g.doubleclick.net; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: https:; connect-src 'self' https://cdn.lordicon.com https://www.proz.com https://a.impactradius-go.com https://cdn1.impact.com https://api.web3forms.com https://api.iyzipay.com https://pagead2.googlesyndication.com https://ep1.adtrafficquality.google https://stats.g.doubleclick.net https://www.google-analytics.com https://analytics.google.com https://www.google.com https://*.clarity.ms https://www.googletagmanager.com https://accounts.google.com https://googleads.g.doubleclick.net https://ep2.adtrafficquality.google https://tpc.googlesyndication.com https://static.cloudflareinsights.com; frame-src https://ep2.adtrafficquality.google https://fundingchoicesmessages.google.com https://www.proz.com https://a.impactradius-go.com https://cdn1.impact.com https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://api.iyzipay.com https://*.iyzico.com https://*.iyzipay.com https://www.google.com https://maps.google.com https://accounts.google.com; form-action 'self' https://api.iyzipay.com https://*.iyzico.com https://*.iyzipay.com; object-src 'none'; base-uri 'self'";
const CSP_FRAME_ANCESTORS = CSP + "; frame-ancestors 'none'";

function createCspNonce() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return btoa(String.fromCharCode(...bytes));
}

export const blogDates = {
  "/blog/yeminli-tercume": "2026-01-15",
  "/blog/teknik-ceviri": "2026-01-22",
  "/blog/akademik-ceviri": "2026-01-30",
  "/blog/cevirmenlik-kariyer-rehberi": "2026-02-07",
  "/blog/uc-dunya-ceviri": "2026-02-14",
  "/blog/hukuki-ceviri": "2026-02-21",
  "/blog/teknik-ceviri-nedir": "2026-02-28",
  "/blog/ceviri-hatalari": "2026-03-07",
  "/blog/ceviri-teknolojileri": "2026-03-14",
  "/blog/yerellestirme-hizmetleri": "2026-03-21",
  "/blog/tibbi-ceviri": "2026-03-28",
  "/blog/ingilizce-turkce-deyim-cevirisi": "2026-04-04",
  "/blog/google-translate-vs-profesyonel-ceviri": "2026-04-11",
  "/blog/noter-onayli-ceviri": "2026-04-18",
  "/blog/ingilizce-sozlesme-cevirisi": "2026-04-25",
  "/blog/ingilizce-mektup-email-cevirisi": "2026-05-02",
  "/blog/ingilizce-edebi-metin-cevirisi": "2026-05-09",
  "/blog/vize-ceviri": "2026-05-16",
  "/blog/pasaport-tercumesi-nasil-yapilir": "2026-05-23",
  "/blog/yeminli-tercume-fiyatlari-2026": "2026-05-30",
  "/blog/ceviri-ipuclari": "2026-06-06",
  "/blog/ceviri-sektoru": "2026-06-13",
  "/blog/arac-ruhsati-cevirisi": "2026-08-28",
  "/blog/ingiltere-vize-cevirisi-gercek-vaka": "2026-08-28",
  "/blog/dogalgaz-faturasi-cevirisi": "2026-08-28",
  "/blog/vize-formatlari": "2026-08-28",
};

const blogRelated = {
  "/blog/yeminli-tercume": ["/blog/ceviri-hatalari", "/blog/teknik-ceviri", "/blog/yeminli-tercume-fiyatlari-2026"],
  "/blog/teknik-ceviri": ["/blog/teknik-ceviri-nedir", "/blog/uc-dunya-ceviri", "/blog/ceviri-teknolojileri"],
  "/blog/teknik-ceviri-nedir": ["/blog/teknik-ceviri", "/blog/tibbi-ceviri", "/blog/ceviri-teknolojileri"],
  "/blog/akademik-ceviri": ["/blog/ceviri-hatalari", "/blog/ceviri-teknolojileri", "/blog/cevirmenlik-kariyer-rehberi"],
  "/blog/hukuki-ceviri": ["/blog/uc-dunya-ceviri", "/blog/ingilizce-sozlesme-cevirisi", "/blog/yeminli-tercume"],
  "/blog/uc-dunya-ceviri": ["/blog/hukuki-ceviri", "/blog/teknik-ceviri", "/blog/yeminli-tercume"],
  "/blog/ceviri-hatalari": ["/blog/ceviri-teknolojileri", "/blog/ceviri-ipuclari", "/blog/cevirmenlik-kariyer-rehberi"],
  "/blog/cevirmenlik-kariyer-rehberi": ["/blog/ceviri-teknolojileri", "/blog/ceviri-hatalari", "/blog/ceviri-sektoru"],
  "/blog/ceviri-teknolojileri": ["/blog/ceviri-hatalari", "/blog/google-translate-vs-profesyonel-ceviri", "/blog/ceviri-sektoru"],
  "/blog/tibbi-ceviri": ["/blog/teknik-ceviri-nedir", "/blog/teknik-ceviri", "/blog/ceviri-hatalari"],
  "/blog/yerellestirme-hizmetleri": ["/blog/ceviri-teknolojileri", "/blog/ceviri-sektoru", "/blog/cevirmenlik-kariyer-rehberi"],
  "/blog/ingilizce-sozlesme-cevirisi": ["/blog/hukuki-ceviri", "/blog/uc-dunya-ceviri", "/blog/ingilizce-edebi-metin-cevirisi"],
  "/blog/ingilizce-edebi-metin-cevirisi": ["/blog/ingilizce-turkce-deyim-cevirisi", "/blog/ingilizce-mektup-email-cevirisi", "/blog/ceviri-hatalari"],
  "/blog/ingilizce-turkce-deyim-cevirisi": ["/blog/ingilizce-edebi-metin-cevirisi", "/blog/ingilizce-mektup-email-cevirisi", "/blog/ceviri-hatalari"],
  "/blog/ingilizce-mektup-email-cevirisi": ["/blog/ingilizce-turkce-deyim-cevirisi", "/blog/ingilizce-edebi-metin-cevirisi", "/blog/ceviri-hatalari"],
  "/blog/noter-onayli-ceviri": ["/blog/yeminli-tercume", "/blog/uc-dunya-ceviri", "/blog/hukuki-ceviri"],
  "/blog/google-translate-vs-profesyonel-ceviri": ["/blog/ceviri-teknolojileri", "/blog/ceviri-hatalari", "/blog/cevirmenlik-kariyer-rehberi"],
  "/blog/ceviri-ipuclari": ["/blog/ceviri-hatalari", "/blog/ceviri-teknolojileri", "/blog/cevirmenlik-kariyer-rehberi"],
  "/blog/ceviri-sektoru": ["/blog/ceviri-teknolojileri", "/blog/cevirmenlik-kariyer-rehberi", "/blog/yerellestirme-hizmetleri"],
  "/blog/arac-ruhsati-cevirisi": ["/blog/pasaport-tercumesi-nasil-yapilir", "/blog/yeminli-tercume", "/blog/vize-ceviri"],
  "/blog/ingiltere-vize-cevirisi-gercek-vaka": ["/blog/vize-ceviri", "/blog/vize-formatlari", "/blog/yeminli-tercume"],
  "/blog/dogalgaz-faturasi-cevirisi": ["/blog/arac-ruhsati-cevirisi", "/blog/ingiltere-vize-cevirisi-gercek-vaka", "/blog/yeminli-tercume"],
  "/blog/vize-ceviri": ["/blog/uc-dunya-ceviri", "/blog/vize-formatlari", "/blog/pasaport-tercumesi-nasil-yapilir"],
  "/blog/pasaport-tercumesi-nasil-yapilir": ["/blog/yeminli-tercume", "/blog/vize-ceviri", "/blog/noter-onayli-ceviri"],
  "/blog/yeminli-tercume-fiyatlari-2026": ["/blog/yeminli-tercume", "/blog/noter-onayli-ceviri", "/blog/pasaport-tercumesi-nasil-yapilir"],
  "/blog/vize-formatlari": ["/blog/vize-ceviri", "/blog/ingiltere-vize-cevirisi-gercek-vaka", "/blog/yeminli-tercume"],
};

const blogTitles = {
  "/blog/yeminli-tercume": "Yeminli Tercüme Sürecinde SSS",
  "/blog/teknik-ceviri": "Teknik Çeviri Rehberi",
  "/blog/teknik-ceviri-nedir": "Teknik Çeviri Nedir?",
  "/blog/akademik-ceviri": "Akademik Çeviri Rehberi",
  "/blog/hukuki-ceviri": "Hukuki Çeviri Rehberi",
  "/blog/uc-dunya-ceviri": "Teknik, Hukuk ve Vize Çeviri Rehberi",
  "/blog/ceviri-hatalari": "Çeviri Hataları ve Çözümleri",
  "/blog/cevirmenlik-kariyer-rehberi": "Çevirmenlik Kariyer Rehberi",
  "/blog/ceviri-teknolojileri": "Çeviri Teknolojileri",
  "/blog/tibbi-ceviri": "Tıbbi Çeviri",
  "/blog/yerellestirme-hizmetleri": "Yerelleştirme Hizmetleri",
  "/blog/vize-formatlari": "Vize Çeviri Formatları Rehberi",
  "/blog/ingilizce-sozlesme-cevirisi": "İngilizce Sözleşme Çevirisi",
  "/blog/ingilizce-edebi-metin-cevirisi": "İngilizce Edebi Metin Çevirisi",
  "/blog/ingilizce-turkce-deyim-cevirisi": "İngilizce-Türkçe Deyim Çevirisi",
  "/blog/ingilizce-mektup-email-cevirisi": "İngilizce Mektup ve E-posta Çevirisi",
  "/blog/noter-onayli-ceviri": "Noter Onaylı Çeviri Rehberi",
  "/blog/google-translate-vs-profesyonel-ceviri": "Google Translate mi, Profesyonel Çeviri mi?",
  "/blog/ceviri-ipuclari": "Profesyonel Çeviri İpuçları",
  "/blog/ceviri-sektoru": "Çeviri Sektörü Trendleri 2026",
  "/blog/arac-ruhsati-cevirisi": "Araç Ruhsatı Çevirisi",
  "/blog/ingiltere-vize-cevirisi-gercek-vaka": "İngiltere Vize Çevirisi",
  "/blog/dogalgaz-faturasi-cevirisi": "Doğalgaz Faturası Çevirisi",
};

export async function processResponse(response, path) {
  const contentType = response.headers.get("content-type") || "";

  // Non-HTML responses — security headers only
  if (!contentType.includes("text/html")) {
    let headers = new Headers(response.headers);
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("X-Frame-Options", "DENY");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
    headers.set("Content-Security-Policy", CSP);
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(self)");
    if (path === "/sw.js") {
      // Service worker asla uzun sureli onbellege alinmamali — aksi halde
      // guncellemeler kullaniciya ulasmaz.
      headers.set("Cache-Control", "no-cache");
    } else if (
      contentType.includes("css") ||
      contentType.includes("javascript") ||
      contentType.includes("image/") ||
      contentType.includes("font/")
    ) {
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
    }
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }

  // HTML responses — full SEO processing
  const noIndexPaths = ["/odeme", "/odeme/sonuc", "/admin", "/cerez-politikasi", "/kullanim-kosullari", "/giris", "/hesabim", "/sepet", "/siparis", "/degerlendir"];
  const noFollowPaths = ["/odeme", "/odeme/sonuc", "/admin", "/giris", "/hesabim", "/siparis"];
  let is404 = false;
  let isNoIndex = false;
  let normalizedPath = path.replace(/\/$/, "") || "/";
  let data = seoData[normalizedPath];
  if (!data && normalizedPath !== "/") {
    data = seoData[normalizedPath + "/"];
  }
  if (!data) {
    if (noIndexPaths.includes(normalizedPath)) {
      isNoIndex = true;
      data = {
        title: "Mazzgord Çeviri Hizmetleri",
        description: "Denizli'de profesyonel çeviri hizmetleri."
      };
    } else {
      data = {
        title: "Sayfa Bulunamadı | Mazzgord Çeviri Hizmetleri",
        description: "Aradığınız sayfa bulunamadı. Mazzgord çeviri hizmetleri ana sayfasına geri dönebilirsiniz."
      };
      is404 = true;
    }
  } else if (noIndexPaths.includes(normalizedPath)) {
    isNoIndex = true;
  }

  let html = await response.text();
  const headInjections = [];
  const baseUrl = "https://mazzgord.com";

  // 1. Organization schema
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    "name": "Mazzgord Çeviri Hizmetleri",
    "url": baseUrl,
    "logo": { "@type": "ImageObject", "url": `${baseUrl}/og-image.png`, "width": 1200, "height": 630 },
    "description": "Profesyonel İngilizce-Türkçe çeviri, yeminli tercüme ve noter tasdikli çeviri hizmetleri.",
    "email": "info@mazzgord.com",
    "telephone": "+905386295040",
    "address": { "@type": "PostalAddress", "addressCountry": "TR", "addressRegion": "Denizli", "addressLocality": "Pamukkale", "streetAddress": "Kınıklı Mah.", "postalCode": "20160" },
    "contactPoint": [{ "@type": "ContactPoint", "contactType": "customer service", "telephone": "+905386295040", "email": "info@mazzgord.com", "availableLanguage": ["tr", "en"] }],
    "sameAs": ["https://www.instagram.com/mazzgord", "https://www.facebook.com/mazzgord", "https://www.linkedin.com/company/mazzgord", "https://www.proz.com/profile/4313042", "https://maps.google.com/maps?cid=13294791233652996408"]
  };
  headInjections.push(`<script type="application/ld+json">${JSON.stringify(orgSchema)}</script>`);

  // iyzico Buyer Protection — only on /odeme
  if (normalizedPath === "/odeme" || normalizedPath === "/odeme/sonuc" || normalizedPath === "/odeme/") {
    headInjections.push(`<script type="text/javascript">window.iyz = { token: '54ada6dd-eb63-45ee-a1d8-43aa976c4196', position: 'bottomRight', ideaSoft: false, pwi: true};</script>`);
    headInjections.push(`<script type="text/javascript" src="https://static.iyzipay.com/buyer-protection/buyer-protection.js" defer></script>`);
  }

  // 2. WebSite schema
  const websiteSchema = {
    "@context": "https://schema.org", "@type": "WebSite", "@id": `${baseUrl}/#website`, "url": baseUrl,
    "name": "Mazzgord Çeviri Hizmetleri", "description": "Profesyonel İngilizce-Türkçe çeviri ve yeminli tercüme hizmetleri.",
    "inLanguage": "tr-TR", "publisher": { "@id": `${baseUrl}/#organization` }
  };
  headInjections.push(`<script type="application/ld+json">${JSON.stringify(websiteSchema)}</script>`);

  // 3. ProfessionalService — homepage only
  if (normalizedPath === "/") {
    const businessSchema = {
      "@context": "https://schema.org", "@type": "ProfessionalService", "@id": `${baseUrl}/#localbusiness`,
      "name": "Mazzgord Çeviri Hizmetleri", "image": `${baseUrl}/og-image.png`, "url": baseUrl,
      "telephone": "+905386295040", "email": "info@mazzgord.com", "priceRange": "₺₺",
      "address": { "@type": "PostalAddress", "addressCountry": "TR", "addressRegion": "Denizli", "addressLocality": "Pamukkale", "streetAddress": "Kınıklı Mah.", "postalCode": "20160" },
      "openingHoursSpecification": [{ "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], "opens": "09:00", "closes": "18:00" }],
      "geo": { "@type": "GeoCoordinates", "latitude": 37.7470977, "longitude": 29.0954121 },
      "areaServed": { "@type": "Country", "name": "Türkiye" }, "serviceType": "Çeviri Hizmetleri",
      "hasOfferCatalog": {
        "@type": "OfferCatalog", "name": "Çeviri Hizmetleri", "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Yeminli Tercüme", "description": "Resmi kurumlarda geçerli yeminli tercüme hizmeti" }},
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Noter Tasdikli Çeviri", "description": "Noter onaylı çeviri hizmeti" }},
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "İngilizce-Türkçe Çeviri", "description": "Profesyonel İngilizce-Türkçe çift yönlü çeviri" }},
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Teknik Çeviri", "description": "Teknik belge ve kılavuz çevirisi" }},
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Akademik Çeviri", "description": "Tez, makale ve akademik yayın çevirisi" }},
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Vize Çevirisi", "description": "Vize başvuruları için belge çevirisi" }}
        ]
      }
    };
    headInjections.push(`<script type="application/ld+json">${JSON.stringify(businessSchema)}</script>`);
  }

  // 4. FAQPage — /sss (SSS.tsx ile senkron 11 soru)
  if (normalizedPath === "/sss") {
    const faqSchema = {
      "@context": "https://schema.org", "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Çeviri ücretleri nasıl belirleniyor?", "acceptedAnswer": { "@type": "Answer", "text": "Çeviri ücretleri; kelime sayısı, dil çifti, teknik zorluk derecesi, teslimat süresi ve belgenin yeminli tercüme gerektirip gerektirmediğine göre belirlenir. Standart tek sayfalık belgelerde yeminli tercüme 450 TL'den başlayan fiyatlarla başlar. Belge türü, yoğunluk, dil çifti ve teslim tarihi fiyatı etkiler. Noter ve apostil bedelleri ayrı hesaplanır. Kesin fiyat belge görüldükten sonra belirlenir." }},
        { "@type": "Question", "name": "Yeminli tercüme ile normal tercüme arasındaki fark nedir?", "acceptedAnswer": { "@type": "Answer", "text": "Yeminli tercüme, noter huzurunda yemin etmiş ve yeminli tercüman unvanı almış kişiler tarafından yapılan, resmi kurumlarca kabul edilen çeviridir. Normal tercüme ise herhangi bir resmi geçerliliği olmayan, günlük kullanım için yapılan çeviridir. Yeminli tercüme; mahkeme kararları, diploma, pasaport, evlilik cüzdanı gibi resmi belgelerde genellikle istenir." }},
        { "@type": "Question", "name": "Çeviri ne kadar sürede teslim edilir?", "acceptedAnswer": { "@type": "Answer", "text": "Standart teslimat süremiz 1-3 iş günüdür. 10 sayfaya kadar olan belgelerde 24 saat içinde teslimat mümkündür. Acil durumlarda aynı gün teslim kapasiteye bağlı olarak değerlendirilir. Büyük projelerde (50+ sayfa) teslimat süresi proje bazında belirlenir." }},
        { "@type": "Question", "name": "Hangi dillerde çeviri hizmeti veriyorsunuz?", "acceptedAnswer": { "@type": "Answer", "text": "Başlıca İngilizce-Türkçe çift yönlü çeviri hizmeti sunuyoruz. Yeminli tercüme, teknik çeviri, akademik çeviri ve vize başvurusu çevirileri başta olmak üzere tüm İngilizce çeviri ihtiyaçlarınız için noter yeminli tercüman olarak hizmetinizdeyim." }},
        { "@type": "Question", "name": "Noter onayı süreci nasıl işliyor?", "acceptedAnswer": { "@type": "Answer", "text": "Yeminli tercümanımız belgenizi çevirdikten sonra, çevirinin doğruluğunu beyan eden bir yeminli tercüme beyannamesi imzalar. Ardından belge ve beyanname notere götürülerek tercümanın imzası onaylatılır. Bu işlem genellikle 1-2 saat sürer. Noter ücreti, çeviri ücretinden ayrı olarak tahsil edilir." }},
        { "@type": "Question", "name": "Online (dijital) çeviri hizmeti veriyor musunuz?", "acceptedAnswer": { "@type": "Answer", "text": "Evet, tüm çeviri hizmetlerimizi online olarak da sunuyoruz. Belgelerinizi e-posta veya WhatsApp ile gönderebilir, çeviriyi dijital ortamda teslim alabilirsiniz. Yeminli tercüme gerekiyorsa, fiziksel belgeleri kargo ile göndermeniz yeterlidir." }},
        { "@type": "Question", "name": "Akademik çeviri (tez, makale) yapıyor musunuz?", "acceptedAnswer": { "@type": "Answer", "text": "Evet, akademik çeviri konusunda kişisel olarak hizmet veriyorum. Yüksek lisans tezi, doktora tezi, akademik makale, bildiri, araştırma raporu ve özet çevirileri yapıyoruz. Akademik terminolojiye hakim olarak, çalışmanızın orijinal anlamını ve akademik üslubunu koruyarak çeviriyi hazırlıyorum." }},
        { "@type": "Question", "name": "Çeviri kalitenizden nasıl emin olabilirim?", "acceptedAnswer": { "@type": "Answer", "text": "Her çeviriyi kendim hazırlıyor ve teslim öncesinde kaynak metinle karşılaştırarak kontrol ediyorum. Yazım veya biçim hatası benden kaynaklıysa ücretsiz düzeltirim. Müşterinin sonradan yeni belge veya farklı format istemesi yeni kapsam olarak değerlendirilir." }},
        { "@type": "Question", "name": "Vize başvurusu için hangi belgelerin çevrilmesi gerekir?", "acceptedAnswer": { "@type": "Answer", "text": "Vize türüne göre değişmekle birlikte genellikle; pasaport, davetiye mektubu, banka hesap dökümü, maaş bordrosu, tapu senedi, evlilik cüzdanı, doğum belgesi, ikametgah belgesi ve seyahat sağlık sigortası belgelerinin çevirisi istenir. Schengen, İngiltere, ABD ve Kanada vizesi için çoğu durumda yeminli tercüme istenir." }},
        { "@type": "Question", "name": "Noter onaylı çeviri nedir ve ne zaman gerekir?", "acceptedAnswer": { "@type": "Answer", "text": "Noter onaylı çeviri, yeminli tercüman tarafından çevrilen belgenin imzasının noter tarafından tasdik edilmesidir. Çoğu durumda yeminli tercüman imzası yeterlidir, ancak bazı kurumlar ve ülkeler noter onayını şart koşar." }},
        { "@type": "Question", "name": "Müşteri gizliliği nasıl korunuyor?", "acceptedAnswer": { "@type": "Answer", "text": "Tüm belgeleriniz gizlilik ilkesi kapsamında işlenir. Belgeleriniz şifrelenmiş dijital kanallar üzerinden iletilir, çeviri tamamlandıktan sonra belirlenen saklama süresi (90 gün) sonunda kalıcı olarak silinir. Hiçbir müşteri belgesi üçüncü taraflarla paylaşılmaz. KVKK kapsamında tüm veri koruma yükümlülüklerine uyuyoruz." }}
      ]
    };
    headInjections.push(`<script type="application/ld+json">${JSON.stringify(faqSchema)}</script>`);
  }

  // 4a. FAQPage — ana sayfa (FAQ.tsx ile senkron 4 soru)
  if (normalizedPath === "/") {
    const homeFaqSchema = {
      "@context": "https://schema.org", "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Belgenin fotoğrafını WhatsApp'tan göndersem yeterli mi?", "acceptedAnswer": { "@type": "Answer", "text": "Evet. Belgenizin net fotoğrafını veya taranmış halini WhatsApp'tan göndermeniz yeterli. Belge türünü, dil yönünü ve noter/apostil ihtiyacını inceleyip net teklif veriyorum." }},
        { "@type": "Question", "name": "Noter onayı ne kadar sürer?", "acceptedAnswer": { "@type": "Answer", "text": "Noter onayı genellikle aynı gün tamamlanır. Noter bedeli belge türüne göre değişir; işlem öncesi teyit edilir. Noter bedelini kendim tahsil etmem, makbuz karşılığı gerçek bedeli müşteriye iletirim." }},
        { "@type": "Question", "name": "Denizli dışında yaşayanlar için hizmet veriyor musunuz?", "acceptedAnswer": { "@type": "Answer", "text": "Evet. Türkiye'nin her yerinden online hizmet veriyorum. Belgelerinizi dijital olarak gönderirsiniz; çeviri tamamlandığında dijital (PDF) olarak e-posta veya WhatsApp ile teslim edilir. Fiziksel kopya gerektiğinde kargo ile gönderilir." }},
        { "@type": "Question", "name": "Apostil ne demek, her belgede gerekir mi?", "acceptedAnswer": { "@type": "Answer", "text": "Apostil, belgenizin yabancı bir ülkede kullanılabilmesi için valilik veya kaymakamlıkça eklenen uluslararası tasdik şerhidir. Her belgede gerekmez; belgenin kullanılacağı ülke ve kuruma göre değişir." }}
      ]
    };
    headInjections.push(`<script type="application/ld+json">${JSON.stringify(homeFaqSchema)}</script>`);
  }

  // 4b. Service schema — hizmet sayfalari
  const servicePages = {
    "/yeminli-tercume": { name: "Yeminli Tercüme", desc: "Resmi kurumlarda geçerli yeminli tercüme hizmeti" },
    "/teknik-ceviri": { name: "Teknik Çeviri", desc: "Teknik belge, kılavuz ve mühendislik çevirisi" },
    "/akademik-ceviri": { name: "Akademik Çeviri", desc: "Tez, makale ve akademik yayın çevirisi" },
    "/vize-ceviri": { name: "Vize Çevirisi", desc: "Vize başvuruları için belge çevirisi" },
    "/ingilizce-turkce-ceviri": { name: "İngilizce-Türkçe Çeviri", desc: "Profesyonel İngilizce-Türkçe çift yönlü çeviri" },
    "/pasaport-ceviri": { name: "Pasaport Çevirisi", desc: "Pasaport çevirisi için yeminli tercüme hizmeti" },
    "/diploma-ceviri": { name: "Diploma Çevirisi", desc: "Diploma ve transkript çevirisi için yeminli tercüme" },
    "/noter-onayli-tercume": { name: "Noter Onaylı Tercüme", desc: "Yeminli tercüman tarafından yapılan, noter tasdikli resmi belge çevirisi" },
    "/apostil-tercume": { name: "Apostil Tercüme", desc: "Yurt dışı işlemler için apostil tasdikli yeminli çeviri hizmeti" },
    "/transkript-ceviri": { name: "Transkript Çevirisi", desc: "Transkript çevirisi — yurt dışı eğitim başvuruları için yeminli tercüme" },
    "/adli-sicil-cevirisi": { name: "Adli Sicil Çevirisi", desc: "Adli sicil çevirisi — vize, göçmenlik ve iş başvuruları için yeminli tercüme" },
    "/nufus-kayit-ornegi-cevirisi": { name: "Nüfus Kayıt Örneği Çevirisi", desc: "Nüfus kayıt örneği çevirisi — vize, konsolosluk ve resmi işlemler için yeminli tercüme" },
    "/acil-tercume": { name: "Acil Tercüme", desc: "Acil çeviri — aynı gün teslimat. İngilizce-Türkçe yeminli tercüme" },
    "/denizli-yeminli-tercume": { name: "Denizli Yeminli Tercüme", desc: "Denizli merkezli yeminli tercüman. İngilizce-Türkçe resmi belge çevirisi" },
    "/denizli-noter-onayli-tercume": { name: "Denizli Noter Onaylı Tercüme", desc: "Denizli'de noter onaylı tercüme. Yeminli tercüman tarafından çevrilip noter tasdikli belgeler" },
    "/denizli-pasaport-tercumesi": { name: "Denizli Pasaport Tercümesi", desc: "Denizli'de pasaport çevirisi. Yeminli tercüman tarafından İngilizce veya Türkçe'ye çeviri" },
    "/denizli-diploma-tercumesi": { name: "Denizli Diploma Tercümesi", desc: "Denizli'de diploma ve transkript çevirisi. Yurt dışı eğitim başvuruları için" },
    "/denizli-vize-tercumesi": { name: "Denizli Vize Tercümesi", desc: "Denizli'de vize başvurusu için belge çevirisi. Yeminli tercüman tarafından" },
    "/denizli-apostil-tercume": { name: "Denizli Apostil Tercüme", desc: "Denizli'de apostil tercüme. Yurt dışı işlemler için apostil tasdikli belgeler" },
  };
  if (servicePages[normalizedPath]) {
    const svc = servicePages[normalizedPath];
    const serviceSchema = {
      "@context": "https://schema.org", "@type": "Service",
      "name": svc.name, "description": svc.desc,
      "provider": { "@type": "ProfessionalService", "name": "Mazzgord Çeviri Hizmetleri", "url": "https://mazzgord.com", "telephone": "+905386295040" },
      "areaServed": { "@type": "Country", "name": "Türkiye" },
      "url": "https://mazzgord.com" + normalizedPath,
      "offers": { "@type": "Offer", "price": "450", "priceCurrency": "TRY", "availability": "https://schema.org/InStock", "url": "https://mazzgord.com/fiyatlar" }
    };
    headInjections.push(`<script type="application/ld+json">${JSON.stringify(serviceSchema)}</script>`);
  }

  // 4c. PriceList schema — /fiyatlar only
  if (normalizedPath === "/fiyatlar") {
    const priceListSchema = {
      "@context": "https://schema.org", "@type": "PriceList",
      "name": "Yeminli Tercüme Fiyatları 2026",
      "url": "https://mazzgord.com/fiyatlar",
      "description": "Yeminli tercüme başlangıç fiyatları. Pasaport, diploma, vize, transkript çevirisi.",
      "provider": { "@type": "ProfessionalService", "name": "Mazzgord Çeviri Hizmetleri", "url": "https://mazzgord.com" },
      "priceCurrency": "TRY",
      "itemListElement": [
        { "@type": "PriceListItem", "name": "Pasaport Çevirisi (Yeminli)", "price": "450", "url": "https://mazzgord.com/pasaport-ceviri" },
        { "@type": "PriceListItem", "name": "Diploma Çevirisi (Yeminli)", "price": "450", "url": "https://mazzgord.com/diploma-ceviri" },
        { "@type": "PriceListItem", "name": "Transkript Çevirisi (Yeminli)", "price": "450", "url": "https://mazzgord.com/transkript-ceviri" },
        { "@type": "PriceListItem", "name": "Vize Belgesi Çevirisi (Yeminli)", "price": "450", "url": "https://mazzgord.com/vize-ceviri" },
        { "@type": "PriceListItem", "name": "Adli Sicil Çevirisi (Yeminli)", "price": "450", "url": "https://mazzgord.com/adli-sicil-cevirisi" },
        { "@type": "PriceListItem", "name": "Nüfus Kayıt Örneği Çevirisi (Yeminli)", "price": "450", "url": "https://mazzgord.com/nufus-kayit-ornegi-cevirisi" },
        { "@type": "PriceListItem", "name": "Noter Onaylı Çeviri (Ek Ücret)", "price": "250", "url": "https://mazzgord.com/noter-onayli-tercume" },
        { "@type": "PriceListItem", "name": "Apostil Tasdiki (Ek Ücret)", "price": "300", "url": "https://mazzgord.com/apostil-tercume" }
      ]
    };
    headInjections.push(`<script type="application/ld+json">${JSON.stringify(priceListSchema)}</script>`);
  }

  // 4d. Person schema — /hakkimizda only
  if (normalizedPath === "/hakkimizda") {
    const personSchema = {
      "@context": "https://schema.org", "@type": "Person",
      "name": "Mehmet Akoğlu",
      "jobTitle": "Yeminli Tercüman",
      "description": "Denizli merkezli bağımsız İngilizce-Türkçe yeminli tercüman. Yemin zaptı Denizli 2. Noterliği'nde düzenlenmiştir.",
      "url": "https://mazzgord.com/hakkimizda",
      "image": "https://mazzgord.com/og-image.png",
      "email": "info@mazzgord.com",
      "telephone": "+905386295040",
      "address": { "@type": "PostalAddress", "addressCountry": "TR", "addressRegion": "Denizli", "addressLocality": "Pamukkale", "postalCode": "20160" },
      "knowsLanguage": ["tr", "en"],
      "knowsAbout": ["Yeminli Tercüme", "İngilizce-Türkçe Çeviri", "Noter Onaylı Çeviri", "Apostil Tercüme", "Vize Çevirisi", "Pasaport Çevirisi", "Diploma Çevirisi", "Akademik Çeviri", "Teknik Çeviri"],
      "worksFor": { "@type": "Organization", "name": "Mazzgord Çeviri Hizmetleri", "url": "https://mazzgord.com" },
      "sameAs": ["https://www.proz.com/profile/4313042", "https://www.instagram.com/mazzgord", "https://www.linkedin.com/company/mazzgord"]
    };
    headInjections.push(`<script type="application/ld+json">${JSON.stringify(personSchema)}</script>`);
  }

  // 5. BreadcrumbList
  const breadcrumbs = [{ name: "Ana Sayfa", url: baseUrl }];
  if (normalizedPath.startsWith("/blog/")) {
    breadcrumbs.push({ name: "Blog", url: `${baseUrl}/blog` });
    breadcrumbs.push({ name: data.title ? data.title.split("|")[0].trim() : "Blog Yazısı", url: `${baseUrl}${normalizedPath}` });
  } else if (normalizedPath === "/blog") {
    breadcrumbs.push({ name: "Blog", url: `${baseUrl}/blog` });
  } else if (normalizedPath === "/teklif") {
    breadcrumbs.push({ name: "Teklif Formu", url: `${baseUrl}/teklif` });
  } else if (normalizedPath === "/sss") {
    breadcrumbs.push({ name: "Sıkça Sorulan Sorular", url: `${baseUrl}/sss` });
  } else if (normalizedPath === "/hakkimizda") {
    breadcrumbs.push({ name: "Hakkımızda", url: `${baseUrl}/hakkimizda` });
  } else if (normalizedPath === "/yeminli-tercume") {
    breadcrumbs.push({ name: "Yeminli Tercüme", url: `${baseUrl}/yeminli-tercume` });
  } else if (normalizedPath === "/teknik-ceviri") {
    breadcrumbs.push({ name: "Teknik Çeviri", url: `${baseUrl}/teknik-ceviri` });
  } else if (normalizedPath === "/akademik-ceviri") {
    breadcrumbs.push({ name: "Akademik Çeviri", url: `${baseUrl}/akademik-ceviri` });
  } else if (normalizedPath === "/vize-ceviri") {
    breadcrumbs.push({ name: "Vize Çevirisi", url: `${baseUrl}/vize-ceviri` });
  } else if (normalizedPath === "/ingilizce-turkce-ceviri") {
    breadcrumbs.push({ name: "İngilizce-Türkçe Çeviri", url: `${baseUrl}/ingilizce-turkce-ceviri` });
  } else if (normalizedPath !== "/") {
    breadcrumbs.push({ name: data.title ? data.title.split("|")[0].trim() : normalizedPath, url: `${baseUrl}${normalizedPath}` });
  }
  const breadcrumbSchema = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((b, i) => ({ "@type": "ListItem", "position": i + 1, "name": b.name, "item": b.url }))
  };
  headInjections.push(`<script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>`);

  // Title
  html = html.replace(/<title[^>]*>[^<]*<\/title>/gi, '');
  html = html.replace('</head>', `  <title>${data.title}</title>\n</head>`);
  // Meta description
  html = html.replace(/<meta\s+name=["']description["'][^>]*>/gi, '');
  html = html.replace('</head>', `  <meta name="description" content="${data.description}" />\n</head>`);

  // Canonical
  const canonicalUrl = `https://mazzgord.com${normalizedPath === "/" ? "/" : normalizedPath}`;
  html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/gi, '');
  html = html.replace(/<!-- canonical:[^]*?-->/gi, '');
  if (!is404) {
    headInjections.push(`<link rel="canonical" href="${canonicalUrl}" />`);
  }

  // gtag
  headInjections.push(`<script>window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config','G-3X2GCEQSDJ',{anonymize_ip:true});var ric=window.requestIdleCallback||function(cb){setTimeout(cb,3000)};ric(function(){var s=document.createElement('script');s.src='https://www.googletagmanager.com/gtag/js?id=G-3X2GCEQSDJ';s.async=true;document.head.appendChild(s)},{timeout:4000})</script>`);


  // Clarity — lazy-load via requestIdleCallback
  headInjections.push(`<script>var ric2=window.requestIdleCallback||function(cb){setTimeout(cb,4000)};ric2(function(){window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};var s=document.createElement('script');s.src='https://www.clarity.ms/tag/xmqtf6l3sq';s.async=true;document.head.appendChild(s)},{timeout:5000})</script>`);

  // OG tags
  html = html.replace(/<meta\s+property=["']og:title["']\s+content=["'][^"']*["']\s*\/?>/gi, '');
  html = html.replace(/<meta\s+property=["']og:description["']\s+content=["'][^"']*["']\s*\/?>/gi, '');
  html = html.replace(/<meta\s+property=["']og:url["']\s+content=["'][^"']*["']\s*\/?>/gi, '');
  html = html.replace(/<meta\s+property=["']og:type["']\s+content=["'][^"']*["']\s*\/?>/gi, '');
  html = html.replace(/<meta\s+property=["']og:locale["']\s+content=["'][^"']*["']\s*\/?>/gi, '');
  html = html.replace(/<meta\s+property=["']og:site_name["']\s+content=["'][^"']*["']\s*\/?>/gi, '');
  headInjections.push(
    `  <meta property="og:title" content="${data.title}" />\n` +
    `  <meta property="og:description" content="${data.description}" />\n` +
    `  <meta property="og:url" content="${canonicalUrl}" />\n` +
    `  <meta property="og:type" content="website" />\n` +
    `  <meta property="og:locale" content="${normalizedPath === "/en" || normalizedPath.startsWith("/en/") ? "en_US" : "tr_TR"}" />\n  <meta property="og:site_name" content="Mazzgord Çeviri Hizmetleri" />\n`
  );

  // Twitter tags
  html = html.replace(/<meta\s+name=["']twitter:card["']\s+content=["'][^"']*["']\s*\/?>/gi, '');
  html = html.replace(/<meta\s+name=["']twitter:title["']\s+content=["'][^"']*["']\s*\/?>/gi, '');
  html = html.replace(/<meta\s+name=["']twitter:description["']\s+content=["'][^"']*["']\s*\/?>/gi, '');
  html = html.replace(/<meta\s+name=["']twitter:image["']\s+content=["'][^"']*["']\s*\/?>/gi, '');
  headInjections.push(
    `  <meta name="twitter:card" content="summary_large_image" />\n` +
    `  <meta name="twitter:title" content="${data.title}" />\n` +
    `  <meta name="twitter:description" content="${data.description}" />\n` +
    `  <meta name="twitter:image" content="https://mazzgord.com/og-image.png" />\n`
  );

  // Robots
  html = html.replace(/<meta\s+name=["']robots["'][^>]*>/gi, '');
  if (is404) {
    headInjections.push('<meta name="robots" content="noindex, follow" />');
  } else if (isNoIndex) {
    const follow = noFollowPaths.includes(normalizedPath) ? 'nofollow' : 'follow';
    headInjections.push('<meta name="robots" content="noindex, ' + follow + '" />');
    html = html.replace(/<meta\s+name=["']description["']\s+content=["'][^"']*["']\s*\/?>/i, '<meta name="description" content="' + data.description + '" />');
    html = html.replace(/<meta\s+property=["']og:title["']\s+content=["'][^"']*["']\s*\/?>/i, '<meta property="og:title" content="' + data.title + '" />');
  } else {
    headInjections.push('<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />');
  }

  // BlogPosting schema for blog posts
  if (normalizedPath.startsWith("/blog/") && !html.includes('"@type": "BlogPosting"')) {
    const wordCount = (html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(w => w.length > 0).length);
    const articleSchema = {
      "@context": "https://schema.org", "@type": "BlogPosting",
      "headline": data.title, "description": data.description,
      "url": "https://mazzgord.com" + normalizedPath,
      "mainEntityOfPage": "https://mazzgord.com" + normalizedPath,
      "image": { "@type": "ImageObject", "url": "https://mazzgord.com/og-image.png", "width": 1200, "height": 630 },
      "datePublished": (blogDates[normalizedPath] || "2026-06-22"),
      "dateModified": new Date().toISOString().split("T")[0],
      "author": { "@type": "Person", "name": "Mehmet Akoğlu", "url": "https://mazzgord.com/hakkimizda" },
      "publisher": { "@type": "Organization", "name": "Mazzgord", "url": "https://mazzgord.com", "logo": { "@type": "ImageObject", "url": "https://mazzgord.com/favicon.png" } },
      "articleSection": "Ceviri Hizmetleri",
      "wordCount": wordCount,
      "inLanguage": "tr-TR"
    };
    headInjections.push(`  <script type="application/ld+json">${JSON.stringify(articleSchema)}</script>\n`);
  }

  // ItemList schema for /blog listing page
  if (normalizedPath === "/blog" && !html.includes('"@type": "ItemList"')) {
    const blogPaths = Object.keys(blogTitles);
    const itemListElements = blogPaths.map((p, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "url": "https://mazzgord.com" + p,
      "name": blogTitles[p]
    }));
    const itemListSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": itemListElements
    };
    headInjections.push(`  <script type="application/ld+json">${JSON.stringify(itemListSchema)}</script>\n`);
  }

  // Ads
  // Prerender sirasinda Chrome'un render ettigi AdSense iframe'lerini temizle
  html = html.replace(/<ins\s+class="adsbygoogle"[\s\S]*?<\/ins>/gi, '');
  html = html.replace(/<iframe[^>]*google_esf[^>]*>[\s\S]*?<\/iframe>/gi, '');
  html = html.replace(/<iframe[^>]*adsbygoogle[^>]*>[\s\S]*?<\/iframe>/gi, '');
  html = html.replace(/<iframe[^>]*googlesyndication[^>]*>[\s\S]*?<\/iframe>/gi, '');
  html = html.replace(/<iframe[^>]*googleapis[^>]*>[\s\S]*?<\/iframe>/gi, '');
  html = html.replace(/<iframe[^>]*adtrafficquality[^>]*>[\s\S]*?<\/iframe>/gi, '');
  html = html.replace(/<iframe[^>]*google\.com\/recaptcha[^>]*>[\s\S]*?<\/iframe>/gi, '');
  html = html.replace(/<script[^>]*show_ads_impl[^>]*>[\s\S]*?<\/script>/gi, '');
  html = html.replace(/<script[^>]*adsbygoogle[^>]*>[\s\S]*?<\/script>/gi, '');

  const noAdsPaths = ["/gizlilik", "/kullanim-kosullari", "/cerez-politikasi"];
  const shouldShowAds = !noAdsPaths.includes(normalizedPath);
  if (!shouldShowAds) {
    html = html.replace(/<script[\s\S]*?<\/script>/gi, (match) => {
      return match.includes("adsbygoogle") ? "" : match;
    });
    html = html.replace(/<meta[^>]*google-adsense-account[^>]*>/gi, "");
  }
  if (shouldShowAds) {
    headInjections.push(`<script>var ric=window.requestIdleCallback||function(cb){setTimeout(cb,5000)};ric(function(){var s=document.createElement('script');s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8661028263390679';s.async=true;s.crossOrigin='anonymous';document.head.appendChild(s)},{timeout:6000})</script>`);
  }
  const adsenseMeta = `<meta name="google-adsense-account" content="ca-pub-8661028263390679">`;
  if (!html.includes("google-adsense-account")) { headInjections.push(adsenseMeta); }

  // Gereksiz modulepreload'lari temizle — sadece kritik olanlari tut
  const criticalPreloads = ['vendor-react', 'index-', 'Home-'];
  html = html.replace(/<link\s+rel="modulepreload"[^>]*href="([^"]*)"[^>]*>/gi, (match, href) => {
    return criticalPreloads.some(p => href.includes(p)) ? match : '';
  });

  // CSS preload ekle — tarayici erken indirmeye baslasin
  const cssMatch = html.match(/<link\s+rel="stylesheet"[^>]*href="([^"]*\.css)"[^>]*>/i);
  if (cssMatch) {
    html = html.replace(cssMatch[0], '<link rel="preload" as="style" href="' + cssMatch[1] + '">' + cssMatch[0]);
  }

  // OG image
  if (html.includes('property="og:image"')) {
    html = html.replace(/<meta\s+property=["']og:image["']\s+content=["'][^"']*["']\s*\/?>(?:\s*<meta\s+property=["']og:image:width["'][^>]*>)?(?:\s*<meta\s+property=["']og:image:height["'][^>]*>)?/i, '<meta property="og:image" content="https://mazzgord.com/og-image.png" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />');
  } else {
    html = html.replace("</head>", '  <meta property="og:image" content="https://mazzgord.com/og-image.png" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n</head>');
  }

  // hreflang — dil farkindalikli
  html = html.replace(/<link\s+rel=["']alternate["']\s+hreflang=["'][^"']*["']\s+href=["'][^"']*["']\s*\/?>/gi, '');
  html = html.replace(/<!-- hreflang:[^]*?-->/gi, '');
  if (!is404) {
    const isEnPath = normalizedPath === "/en" || normalizedPath.startsWith("/en/");
    const trPath = isEnPath ? (normalizedPath.slice(3) || "/") : normalizedPath;
    const enPath = trPath === "/" ? "/en" : "/en" + trPath;
    const trUrl = "https://mazzgord.com" + trPath;
    const enUrl = "https://mazzgord.com" + enPath;
    headInjections.push(`<link rel="alternate" hreflang="tr" href="${trUrl}" />`);
    if (seoData[enPath]) {
      headInjections.push(`<link rel="alternate" hreflang="en" href="${enUrl}" />`);
    }
    headInjections.push(`<link rel="alternate" hreflang="x-default" href="${trUrl}" />`);
  }

  // Inject head
  if (headInjections.length > 0) {
    html = html.replace("</head>", `  ${headInjections.join("\n  ")}\n</head>`);
  }

  // Blog related links
  if (normalizedPath.startsWith("/blog/") && normalizedPath !== "/blog") {
    const related = blogRelated[normalizedPath];
    if (related) {
      const relatedHtml = '<div class="bg-primary/5 p-6 rounded-xl border border-primary/10 my-8"><h3 class="text-lg font-bold text-primary mb-3">İlgili Blog Yazıları</h3><ul class="space-y-2">' +
        related.map(slug => '<li><a href="' + slug + '" class="text-primary hover:underline">' + (blogTitles[slug] || slug) + '</a></li>').join('') +
        '</ul></div>';
      html = html.replace('</article>', relatedHtml + '</article>');
    }
  }

  // Final headers
  const nonce = createCspNonce();
  html = html.replace(/<script\b([^>]*)>/gi, (_tag, attributes) => {
    const cleanAttributes = attributes.replace(/\snonce\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
    return `<script${cleanAttributes} nonce="${nonce}">`;
  });
  let finalHeaders = new Headers(response.headers);
  finalHeaders.set("X-Content-Type-Options", "nosniff");
  finalHeaders.set("X-Frame-Options", "DENY");
  finalHeaders.set("Referrer-Policy", "strict-origin-when-cross-origin");
  finalHeaders.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  finalHeaders.set("Content-Security-Policy", (CSP_FRAME_ANCESTORS + "").replaceAll("{{CSP_NONCE}}", nonce));
  finalHeaders.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(self)");
  // A nonce must be unique per response; do not reuse nonce-bearing HTML from shared/browser caches.
  finalHeaders.set("Cache-Control", "private, no-store");

  // Agent discovery Link headers — homepage only (RFC 8288 / RFC 9727)
  if (normalizedPath === "/") {
    finalHeaders.append("Link", '</sitemap.xml>; rel="describedby"; type="application/xml"');
    finalHeaders.append("Link", '</robots.txt>; rel="service-doc"; type="text/plain"');
    finalHeaders.append("Link", '</sitemap-pages.xml>; rel="service-desc"; type="application/xml"');
  }

  const finalStatus = is404 ? 404 : response.status;
  return new Response(html, {
    status: finalStatus,
    statusText: is404 ? "Not Found" : response.statusText,
    headers: finalHeaders
  });
}
