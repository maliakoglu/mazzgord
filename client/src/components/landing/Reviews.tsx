import { useLang, Em } from "@/lib/i18n";
import { LANDING_I18N } from "@/lib/landing-i18n";

const REVIEWS = [
  {
    author: "Yağız Can K.",
    type: { tr: "Resmi Belge Çevirisi · Bionluk", en: "Official Document Translation · Bionluk" },
    quote: {
      tr: "Hızlı ve güvenilir bir hizmet aldım, teşekkürler.",
      en: "I received fast and reliable service, thank you.",
    },
  },
  {
    author: "Tuna M.",
    type: { tr: "Vize Evrakı Çevirisi · Bionluk", en: "Visa Document Translation · Bionluk" },
    quote: {
      tr: "Mesajlara ve isteklere çok özen gösteren birisi. İşim acil olduğu için ekstra hızlı yaptı. 10 üzerinden 10 hizmet. Bundan sonra bütün vize işlemlerimde Mehmet Akoğlu'nu tercih edeceğim.",
      en: "Extremely attentive to messages and requests. Delivered extra fast for my urgent deadline. 10/10 service — I will choose Mehmet Akoğlu for all future visa processes.",
    },
  },
  {
    author: "Yusuf A. (Tekrar Eden Müşteri)",
    type: { tr: "Resmi Belge Çevirisi · Bionluk", en: "Official Document Translation · Repeat Client" },
    quote: {
      tr: "Birkaç kez beraber çalıştık. Çözüm odaklı, hızlı ve güçlü iletişim. Diğer freelancerlar gibi her şeye ekstra fiyat çekmiyor, yaptığı işin karşılığını istiyor. Süper, devam.",
      en: "Worked together multiple times. Solution-oriented, fast, and great communication. Transparent pricing without hidden extras — fair value for great work.",
    },
  },
];

function Stars() {
  return (
    <div className="stars-row" aria-label="5 / 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const lang = useLang();
  const t = LANDING_I18N[lang];

  return (
    <section className="reveal-section" aria-labelledby="reviews-heading">
      <p className="kicker">{t.rev_kicker}</p>
      <h2 className="section-title" id="reviews-heading"><Em text={t.rev_title} /></h2>

      <div className="reviews-grid" style={{ marginBottom: "var(--space-2xl)" }}>
        {REVIEWS.map((r) => (
          <article className="review-card" key={r.author}>
            <div>
              <Stars />
              <blockquote className="review-quote" style={{ marginTop: "var(--space-sm)" }}>
                “{r.quote[lang]}”
              </blockquote>
            </div>
            <div style={{ borderTop: "var(--warm-hairline)", paddingTop: "var(--space-sm)" }}>
              <strong style={{ display: "block" }}>— {r.author}</strong>
              <span style={{ fontSize: "0.82rem", color: "var(--on-surface-variant)" }}>{r.type[lang]}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="tonal-band reach-grid">
        <div>
          <p className="kicker">{t.reach_kicker}</p>
          <h3 className="section-title" style={{ fontSize: "clamp(1.6rem, 1.2rem + 1.5vw, 2.2rem)" }}>
            <Em text={t.reach_title} />
          </h3>
          <p style={{ color: "var(--on-surface-variant)" }}>{t.reach_copy}</p>
          <div style={{ display: "grid", gap: "var(--space-sm)", marginTop: "var(--space-md)" }}>
            <div className="info-card">
              <h4 className="info-card-title">{t.reach_1_title}</h4>
              <p>{t.reach_1_desc}</p>
            </div>
            <div className="info-card is-emerald">
              <h4 className="info-card-title">{t.reach_2_title}</h4>
              <p>{t.reach_2_desc}</p>
            </div>
          </div>
        </div>

        <div className="reach-map-panel">
          <img className="reach-emblem" src="/images/denizli-pamukkale-horoz-armasi.webp"
            alt={lang === "tr" ? "Denizli Pamukkale horoz arması" : "Denizli Pamukkale rooster emblem"}
            width={56} height={56} loading="lazy" decoding="async" />
          <svg viewBox="0 0 420 260" width="100%" aria-labelledby="reach-map-title">
            <title id="reach-map-title">
              {lang === "tr" ? "Denizli merkezli ulusal ve uluslararası teslimat ağı" : "National and international delivery network centred in Denizli"}
            </title>
            <rect width="420" height="260" rx="12" fill="var(--surface-container-low)" />
            <line x1="0" y1="65" x2="420" y2="65" stroke="var(--outline-variant)" strokeDasharray="4 4" />
            <line x1="0" y1="130" x2="420" y2="130" stroke="var(--outline-variant)" strokeDasharray="4 4" />
            <line x1="0" y1="195" x2="420" y2="195" stroke="var(--outline-variant)" strokeDasharray="4 4" />
            <line x1="140" y1="0" x2="140" y2="260" stroke="var(--outline-variant)" strokeDasharray="4 4" />
            <line x1="280" y1="0" x2="280" y2="260" stroke="var(--outline-variant)" strokeDasharray="4 4" />

            <path d="M165 162 Q210 105 255 100" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="5 3" />
            <path d="M165 162 Q130 98 115 62" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="5 3" />
            <path d="M165 162 Q105 168 62 150" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="5 3" />
            <path d="M165 162 Q265 52 340 44" fill="none" stroke="var(--tertiary)" strokeWidth="2" />
            <path d="M165 162 Q280 185 362 198" fill="none" stroke="var(--amber-glow)" strokeWidth="2" />

            <circle cx="165" cy="162" r="14" fill="var(--primary)" stroke="var(--gold-bright)" strokeWidth="2.5" />
            <text x="165" y="191" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill="var(--primary)">
              {lang === "tr" ? "DENİZLİ (MERKEZ)" : "DENİZLİ (HQ)"}
            </text>

            <circle cx="115" cy="62" r="6" fill="var(--on-surface)" />
            <text x="115" y="49" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600" fill="var(--on-surface)">İstanbul</text>

            <circle cx="255" cy="100" r="6" fill="var(--on-surface)" />
            <text x="255" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600" fill="var(--on-surface)">Ankara</text>

            <circle cx="62" cy="150" r="6" fill="var(--on-surface)" />
            <text x="62" y="138" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600" fill="var(--on-surface)">İzmir</text>

            <circle cx="340" cy="44" r="7" fill="var(--tertiary)" />
            <text x="340" y="31" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="700" fill="var(--tertiary)">
              {lang === "tr" ? "UK / Avrupa Vize" : "UK / Europe Visa"}
            </text>

            <circle cx="362" cy="198" r="7" fill="var(--amber-text)" />
            <text x="346" y="220" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="700" fill="var(--amber-text)">
              {lang === "tr" ? "ABD Göçmenlik" : "US Immigration"}
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
