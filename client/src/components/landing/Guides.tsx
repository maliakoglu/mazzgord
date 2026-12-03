import { useState } from "react";
import { useLang, Em } from "@/lib/i18n";
import { LANDING_I18N } from "@/lib/landing-i18n";

type Bi = { tr: string; en: string };

const GUIDES: { id: string; badge: Bi; title: Bi; summary: Bi; body: Bi }[] = [
  {
    id: "g-noter",
    badge: { tr: "RESMÎ ONAY REHBERİ", en: "NOTARY GUIDE" },
    title: {
      tr: "Yeminli Tercüme ile Noter Onaylı Tercüme Arasındaki Fark Nedir?",
      en: "Sworn vs. Notarized Translation: Which One Do You Need?",
    },
    summary: {
      tr: "Her resmî belge için noter tasdiki zorunlu değildir. Kurumunuzun talebine göre gereksiz noter masrafından nasıl kaçınırsınız?",
      en: "Not every official filing requires notary fees. Learn when translator certification suffices and when notary stamping is mandatory.",
    },
    body: {
      tr: "Vize başvurularının büyük bölümünde (örneğin İngiltere veya Schengen dosyalarında) yeminli tercümanın ıslak imzası ve kaşesi yeterli kabul edilir. Buna karşın göçmenlik, vatandaşlık, tapu, mahkeme veya yurt dışı denklik işlemlerinde noter tasdiki istenir. Belgenizi göndermeniz halinde kurumunuzun kriterine göre size yalnızca gerçekten gereken onay düzeyini öneririm.",
      en: "For most visa applications (such as UK or Schengen files), the sworn translator's signature and stamp are sufficient. Notarization is typically required for immigration, courts, property deeds, or degree equivalence. Send your document and I will advise the exact certification level required so you avoid unnecessary notary costs.",
    },
  },
  {
    id: "g-apostil",
    badge: { tr: "LAHEY SÖZLEŞMESİ", en: "HAGUE APOSTILLE" },
    title: {
      tr: "Apostil Şerhi Nedir, Hangi Ülke ve Belgelerde Gerekir?",
      en: "What Is an Apostille and When Is It Required?",
    },
    summary: {
      tr: "1961 Lahey Sözleşmesi kapsamında belgelerinizin yurt dışında yasal geçerlilik kazanması için izlenen apostil aşamaları.",
      en: "How documents gain legal validity abroad under the 1961 Hague Convention without embassy legalization.",
    },
    body: {
      tr: "Apostil, bir belgenin gerçekliğinin tasdik edilerek Lahey Sözleşmesi'ne taraf diğer ülkelerde geçerli sayılmasını sağlayan resmî şerhtir. Diploma, transkript, adli sicil ve nüfus kayıt örneklerinde sıkça talep edilir. Mazzgord olarak noter onayı sonrası kaymakamlık/valilik apostil sürecini 350 TL'den başlayan işlem takibiyle sizin yerinize yürütüyorum (devlet apostil bedeli ayrıca alınmaz).",
      en: "An apostille authenticates public documents for use across all Hague Convention member countries. It is commonly requested on diplomas, transcripts, criminal records, and civil registries. After notarization, I manage the governorship apostille step on your behalf starting from 350 TL tracking fee (no separate government apostille charge).",
    },
  },
  {
    id: "g-visa",
    badge: { tr: "VİZE DOSYA KONTROLÜ", en: "VISA CHECKLIST" },
    title: {
      tr: "Vize Çevirilerinde Red Riskini Sıfırlayan 4 Kritik Detay",
      en: "4 Critical Details That Prevent Visa Translation Rejections",
    },
    summary: {
      tr: "Pasaport yazımı, tarih formatı, banka hesap dökümü tabloları ve kaşe yerleşiminde konsolosluk standartları.",
      en: "Exact passport spelling, date formatting, bank statement layout, and translator declaration rules for consulates.",
    },
    body: {
      tr: "1) Pasaporttaki Latin harfli isim ve soyisim yazımıyla birebir uyum. 2) Gün/Ay/Yıl ve rakam tutarlılığının ikinci kez teyit edilmesi. 3) Banka hesap hareketlerinde bakiye ve para birimi sütunlarının orijinal düzenle eşleşmesi. 4) Tercümanın iletişim bilgilerini ve yemin beyanını içeren imzalı kaşe.",
      en: "1) Exact match with MRZ passport spelling. 2) Double-checked dates and numeric balances. 3) Preserving original tabular layout on 3-month bank statements. 4) Full translator certification statement with signature, stamp, and contact details.",
    },
  },
  {
    id: "g-diploma",
    badge: { tr: "AKADEMİK DENKLİK", en: "DEGREE EQUIVALENCE" },
    title: {
      tr: "Diploma ve Transkript Çevirisinde Ders Adları & AKTS Uyumu",
      en: "Translating Diplomas & Transcripts: Credits & Grading Scales",
    },
    summary: {
      tr: "Yurt dışı yüksek lisans ve YÖK denklik başvurularında not dökümünün eksiksiz aktarımı.",
      en: "Ensuring accurate credit conversions, GPA legends, and institutional names for international admissions.",
    },
    body: {
      tr: "Üniversite transkriptlerinde her dersin kodu, AKTS/kredi değeri, harf notu ve dipnot açıklaması eksiksiz çevrilmelidir. Yurt dışı yüksek lisans veya denklik başvurularında belgenin hem dijital PDF kopyası hem de noter + apostil tasdikli fiziksel nüshası kargo ile tarafınıza ulaştırılır.",
      en: "Every course code, ECTS credit, grade value, and grading legend must be preserved faithfully. For admissions or equivalence boards, you receive both high-resolution signed PDFs and tracked courier delivery of notarized and apostilled originals.",
    },
  },
];

const FAQ: { q: Bi; a: Bi }[] = [
  {
    q: { tr: "Belgenin fotoğrafını WhatsApp'tan göndersem yeterli mi?", en: "Is sending a photo of my document via WhatsApp enough?" },
    a: {
      tr: "Evet. Belgenizin tüm köşeleri görünen net fotoğrafını veya taranmış PDF halini WhatsApp'tan (+90 538 629 50 40) göndermeniz yeterli. Belge türünü, dil yönünü ve noter/apostil ihtiyacını inceleyip aynı gün net teklif veriyorum.",
      en: "Yes. A clear, readable photo showing all corners or a scanned PDF sent via WhatsApp (+90 538 629 50 40) is all I need to evaluate certification requirements and provide a same-day fixed quote.",
    },
  },
  {
    q: { tr: "Noter onayı ne kadar sürer?", en: "How long does notarization take?" },
    a: {
      tr: "Çeviri tamamlandıktan sonra Denizli 2. Noterliği tasdik işlemi genellikle toplam 1–2 iş günü içinde tamamlanır. Noter harcı işlem öncesi tarafınıza net olarak teyit edilir.",
      en: "Including translation and stamping at Denizli 2nd Notary Public, notarized orders typically take 1–2 business days. The exact official notary fee is confirmed upfront before stamping.",
    },
  },
  {
    q: { tr: "Denizli dışında yaşayanlar için hizmet veriyor musunuz?", en: "Do you serve clients outside Denizli or abroad?" },
    a: {
      tr: "Evet. Türkiye'nin 81 ilinden ve yurt dışından WhatsApp veya e-posta yoluyla belge kabul ediyorum. Hazırlanan yeminli çeviriler dijital PDF olarak anında, noter/apostil onaylı fiziksel belgeler ise kargo ile adresinize teslim edilir.",
      en: "Yes. I serve clients across all 81 provinces in Turkey and internationally. Signed PDFs are delivered digitally, while notarized and apostilled hard copies are dispatched via tracked courier.",
    },
  },
  {
    q: { tr: "Apostil ne demek, her belgede gerekir mi?", en: "What is an apostille, and is it required for every document?" },
    a: {
      tr: "Apostil, belgenin Lahey Sözleşmesi'ne taraf ülkelerde resmi olarak tanınmasını sağlayan onaydır. Her belgede gerekmez; örneğin çoğu vize dosyasında yalnızca yeminli çeviri yeterliyken, yurt dışı okul denklik, evlilik veya vatandaşlık işlemlerinde apostil istenir.",
      en: "An apostille legalizes a public document for international use under the Hague Convention. It is not needed for every filing—most visas require only a sworn translation, whereas degree equivalence, citizenship, or marriage filings abroad often require an apostille.",
    },
  },
];

export default function Guides() {
  const lang = useLang();
  const t = LANDING_I18N[lang];
  const [openId, setOpenId] = useState<string | null>(null);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <section id="sec-guides" className="reveal-section" aria-labelledby="guides-heading">
      <p className="kicker">{t.guides_kicker}</p>
      <h2 className="section-title" id="guides-heading"><Em text={t.guides_title} /></h2>
      <p className="section-lede">{t.guides_lede}</p>

      <div className="guides-grid" style={{ marginBottom: "var(--space-2xl)" }}>
        {GUIDES.map((g) => (
          <article className="guide-card" key={g.id}>
            <div>
              <span className="badge-amber" style={{ marginBottom: "var(--space-sm)" }}>{g.badge[lang]}</span>
              <h3 style={{ fontFamily: "var(--font-headline)", fontSize: "1.35rem", margin: "0 0 var(--space-xs)" }}>
                {g.title[lang]}
              </h3>
              <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--on-surface-variant)" }}>{g.summary[lang]}</p>
              {openId === g.id && (
                <div className="guide-full" style={{ marginTop: "var(--space-sm)" }}>{g.body[lang]}</div>
              )}
            </div>
            <button type="button" className="btn btn-secondary btn-sm" style={{ alignSelf: "flex-start" }}
              onClick={() => setOpenId(openId === g.id ? null : g.id)}>
              {openId === g.id
                ? (lang === "tr" ? "Rehberi Kapat −" : "Close Guide −")
                : (lang === "tr" ? "Rehberi Oku +" : "Read Guide +")}
            </button>
          </article>
        ))}
      </div>

      <h3 className="section-title" style={{ fontSize: "clamp(1.5rem, 1.2rem + 1.1vw, 2rem)" }}>
        {t.faq_heading}
      </h3>
      <div className="faq-list">
        {FAQ.map((f, i) => {
          const isOpen = faqOpen === i;
          return (
            <div className="faq-item" key={f.q.tr}>
              <button type="button" className="faq-trigger"
                aria-expanded={isOpen}
                onClick={() => setFaqOpen(isOpen ? null : i)}>
                <span>{f.q[lang]}</span>
                <span aria-hidden="true">{isOpen ? "\u2212" : "+"}</span>
              </button>
              {isOpen && <div className="faq-answer">{f.a[lang]}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
