import { useLang, Em } from "@/lib/i18n";
import { LANDING_I18N } from "@/lib/landing-i18n";

type Service = {
  href: string;
  tr: { title: string; desc: string };
  en: { title: string; desc: string };
};

const SERVICES: Service[] = [
  {
    href: "/yeminli-tercume",
    tr: { title: "Yeminli Tercüme", desc: "İngilizce-Türkçe resmi belge çevirisi; imza ve kaşe dahil, noter onayı ve apostil takibi." },
    en: { title: "Sworn Translation", desc: "English–Turkish official document translation with signature and seal, plus notary and apostille tracking." },
  },
  {
    href: "/noter-onayli-tercume",
    tr: { title: "Noter Onaylı Tercüme", desc: "Pasaport, diploma, vize ve resmi evrak için noter tasdikli çeviri; aynı gün teslimat." },
    en: { title: "Notarized Translation", desc: "Notary-certified translation for passport, diploma, visa and official documents; same-day delivery." },
  },
  {
    href: "/apostil-tercume",
    tr: { title: "Apostil Tercüme", desc: "Lahey Apostil Sözleşmesi kapsamında yurt dışı işlemler için apostil tasdikli belgeler." },
    en: { title: "Apostille Translation", desc: "Apostille-certified documents for cross-border use under the Hague Convention." },
  },
  {
    href: "/vize-ceviri",
    tr: { title: "Vize Çevirisi", desc: "Schengen, ABD, İngiltere ve Kanada başvuruları için yeminli tercüman desteği." },
    en: { title: "Visa Translation", desc: "Sworn translator support for Schengen, US, UK and Canada applications." },
  },
  {
    href: "/pasaport-ceviri",
    tr: { title: "Pasaport Çevirisi", desc: "Vize başvurusu için pasaport çevirisi; yeminli tercüman, aynı gün teslimat." },
    en: { title: "Passport Translation", desc: "Passport translation for visa applications; sworn translator, same-day delivery." },
  },
  {
    href: "/diploma-ceviri",
    tr: { title: "Diploma ve Transkript", desc: "Yurt dışı eğitim ve denklik başvuruları için diploma ve transkript çevirisi." },
    en: { title: "Diploma & Transcript", desc: "Diploma and transcript translation for study-abroad and equivalence applications." },
  },
  {
    href: "/akademik-ceviri",
    tr: { title: "Akademik Çeviri", desc: "Tez, makale ve bildiri çevirisi; APA/MLA formatına uygun." },
    en: { title: "Academic Translation", desc: "Thesis, article and paper translation aligned with APA/MLA formatting." },
  },
  {
    href: "/teknik-ceviri",
    tr: { title: "Teknik Çeviri", desc: "Kullanım kılavuzu, şartname, MSDS ve patent çevirisi; terminoloji tutarlılığı." },
    en: { title: "Technical Translation", desc: "Manuals, specifications, MSDS and patents with consistent terminology." },
  },
];

export default function Services() {
  const lang = useLang();
  const t = LANDING_I18N[lang];

  return (
    <section id="sec-services" className="reveal-section" aria-labelledby="services-heading">
      <p className="kicker">{t.services_kicker}</p>
      <h2 className="section-title" id="services-heading"><Em text={t.services_title} /></h2>
      <p className="section-lede">{t.services_lede}</p>

      <div className="service-grid">
        {SERVICES.map((s) => (
          <a key={s.href} href={s.href} className="service-card" style={{ textDecoration: "none" }}>
            <h3 className="service-card-title">{s[lang].title}</h3>
            <p className="service-card-desc">{s[lang].desc}</p>
            <span style={{ marginTop: "auto", fontSize: "0.85rem", fontWeight: 600, color: "var(--primary)" }}>
              {lang === "tr" ? "Detay ve teklif →" : "Details & quote →"}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
