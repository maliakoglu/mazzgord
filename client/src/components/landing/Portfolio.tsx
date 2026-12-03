import { useState } from "react";
import { useLang, Em } from "@/lib/i18n";
import { LANDING_I18N } from "@/lib/landing-i18n";

type Case = {
  id: string; cat: string;
  tag: { tr: string; en: string };
  title: { tr: string; en: string };
  need: { tr: string; en: string };
  action: { tr: string; en: string };
  duration: { tr: string; en: string };
  delivery: { tr: string; en: string };
  img: string; alt: { tr: string; en: string };
};

const CASES: Case[] = [
  {
    id: "uk-visa", cat: "visa",
    tag: { tr: "YEMİNLİ TERCÜME · VİZE", en: "SWORN TRANSLATION · VISA" },
    title: { tr: "İngiltere Vize Başvurusu — Pasaport ve Banka Belgesi", en: "UK Visa Application — Passport & Bank Statement" },
    need: {
      tr: "Müşteri İngiltere vizesi için pasaport ve banka belgesinin yeminli çevirisine ihtiyaç duyuyordu.",
      en: "Client required sworn English translation of a passport and 3-month bank statement for a UK visa filing.",
    },
    action: {
      tr: "Pasaport ve 3 aylık banka hesap özetinin yeminli çevirisi yapıldı. Belge formatı vize başvuru kriterlerine göre düzenlendi.",
      en: "Translated passport and 3-month bank statement with sworn certification; formatted tables to match UKVI submission rules.",
    },
    duration: { tr: "1 iş günü", en: "1 business day" },
    delivery: { tr: "Dijital (PDF) + WhatsApp", en: "Digital (PDF) + WhatsApp" },
    img: "/images/proje-1.webp",
    alt: {
      tr: "İngiltere vize başvurusu için hazırlanan pasaport ve banka hesap özeti çevirisi",
      en: "Sworn passport and bank statement translation prepared for a UK visa application",
    },
  },
  {
    id: "us-imm", cat: "immigration",
    tag: { tr: "NOTER ONAYLI · GÖÇMENLİK", en: "NOTARIZED · IMMIGRATION" },
    title: { tr: "ABD Göçmenlik — Adli Sicil ve Nüfus Kayıt Örneği", en: "US Immigration — Criminal Record & Civil Registry" },
    need: {
      tr: "ABD göçmenlik başvurusu için adli sicil ve nüfus kayıt örneğinin noter onaylı çevirisi gerekiyordu.",
      en: "Client needed notarized translations of criminal record and vital family registry documents for US immigration.",
    },
    action: {
      tr: "Adli sicil belgesi ve nüfus kayıt örneği çevrildi, noter tasdiki tamamlandı. İsim ve tarihler ikinci kez kontrol edildi.",
      en: "Completed translation and notarization; performed 2× audit on all family names, dates, and civil registry IDs.",
    },
    duration: { tr: "2 iş günü (noter dahil)", en: "2 business days (incl. notary)" },
    delivery: { tr: "Elden teslim — Denizli", en: "In-person hand-off — Denizli" },
    img: "/images/proje-2.webp",
    alt: {
      tr: "ABD göçmenlik başvurusu için noter onaylı adli sicil ve nüfus kayıt örneği çevirisi",
      en: "Notarized criminal record and civil registry translation for a US immigration filing",
    },
  },
  {
    id: "msc-apostil", cat: "academic",
    tag: { tr: "YEMİNLİ TERCÜME · APOSTİL", en: "SWORN TRANSLATION · APOSTILLE" },
    title: { tr: "Diploma ve Transkript — Yurt Dışı Denklik", en: "Diploma & Transcript — Master's Equivalence" },
    need: {
      tr: "Müşteri yurt dışında yüksek lisans başvurusu için diploma ve transkript çevirisi istedi.",
      en: "Client required certified diploma and academic transcript translations for an international Master's application.",
    },
    action: {
      tr: "Diploma ve transkript yeminli çevirisi yapıldı. Noter onayı ve apostil takibi sağlandı.",
      en: "Completed sworn academic translation followed by notarization and official Hague Apostille tracking.",
    },
    duration: { tr: "3 iş günü (apostil dahil)", en: "3 business days (incl. apostille)" },
    delivery: { tr: "Dijital (PDF) + Kargo", en: "Digital (PDF) + Courier" },
    img: "/images/proje-3.webp",
    alt: {
      tr: "Yurt dışı yüksek lisans denkliği için apostilli diploma ve transkript çevirisi",
      en: "Apostilled diploma and transcript translation for international degree equivalence",
    },
  },
  {
    id: "tech-manual", cat: "technical",
    tag: { tr: "TEKNİK ÇEVİRİ · TİCARİ", en: "TECHNICAL · COMMERCIAL" },
    title: { tr: "Teknik Kılavuz — Makine İhracat Belgeleri", en: "Technical Manual — Machinery Export Pack" },
    need: {
      tr: "Müşteri İngiltere'ye makine ihracatı için teknik kılavuz ve güvenlik belgelerinin çevirisine ihtiyaç duyuyordu.",
      en: "Exporter needed technical operator manuals and safety compliance sheets translated for UK machinery shipment.",
    },
    action: {
      tr: "Teknik terminoloji tutarlılığı sağlanarak kılavuz ve güvenlik belgeleri çevrildi. Format orijinal belgeyle uyumlu tutuldu.",
      en: "Translated engineering manual and safety datasheets preserving exact schematic formatting and consistent terminology.",
    },
    duration: { tr: "4 iş günü", en: "4 business days" },
    delivery: { tr: "Dijital (PDF + DOCX)", en: "Digital (PDF + DOCX)" },
    img: "/images/proje-4.webp",
    alt: {
      tr: "İhracat için hazırlanan teknik kılavuz ve güvenlik belgeleri çevirisi",
      en: "Technical manual and safety documentation translation prepared for export",
    },
  },
];

const FILTERS = [
  { key: "all", label: { tr: "Tümü (4)", en: "All (4)" } },
  { key: "visa", label: { tr: "Vize", en: "Visa" } },
  { key: "immigration", label: { tr: "Göçmenlik", en: "Immigration" } },
  { key: "academic", label: { tr: "Akademik & Apostil", en: "Academic & Apostille" } },
  { key: "technical", label: { tr: "Teknik & Ticarî", en: "Technical & Commercial" } },
];

export default function Portfolio() {
  const lang = useLang();
  const t = LANDING_I18N[lang];
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const list = filter === "all" ? CASES : CASES.filter((c) => c.cat === filter);
  const open = CASES.find((c) => c.id === openId) ?? null;

  return (
    <section id="sec-portfolio" className="reveal-section" aria-labelledby="portfolio-heading">
      <p className="kicker">{t.port_kicker}</p>
      <h2 className="section-title" id="portfolio-heading"><Em text={t.port_title} /></h2>
      <p className="section-lede">{t.port_lede}</p>

      <div className="filter-row" role="group" aria-label={lang === "tr" ? "Kategori Filtresi" : "Category filter"}>
        {FILTERS.map((f) => (
          <button key={f.key} type="button"
            className={`pill-btn${filter === f.key ? " is-active" : ""}`}
            onClick={() => setFilter(f.key)}>{f.label[lang]}</button>
        ))}
      </div>

      <div className="cases-grid">
        {list.map((c) => (
          <article className="case-card" key={c.id}>
            <span className="badge-emerald" style={{ alignSelf: "flex-start" }}>{c.tag[lang]}</span>
            <button type="button" className="case-specimen-thumb"
              onClick={() => setOpenId(c.id)}
              aria-label={`${lang === "tr" ? "Belge örneğini büyüt" : "Enlarge specimen"}: ${c.title[lang]}`}>
              <img src={c.img} alt={c.alt[lang]} loading="lazy" decoding="async" width={640} height={420} />
            </button>
            <h3 style={{ fontFamily: "var(--font-headline)", fontSize: "1.4rem", margin: 0 }}>{c.title[lang]}</h3>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--on-surface-variant)" }}>{c.action[lang]}</p>
            <div className="case-meta-table">
              <div><strong>{t.lbl_duration}</strong> {c.duration[lang]}</div>
              <div><strong>{t.lbl_delivery}</strong> {c.delivery[lang]}</div>
            </div>
            <button type="button" className="btn btn-secondary btn-sm"
              onClick={() => setOpenId(c.id)}>
              {lang === "tr" ? "Örnek Akışı Büyüt +" : "Expand Specimen +"}
            </button>
          </article>
        ))}
      </div>

      {open && (
        <div className="case-expanded">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-sm)", marginBottom: "var(--space-md)" }}>
            <span className="badge-amber">{open.tag[lang]}</span>
            <button type="button" className="btn btn-secondary btn-sm"
              onClick={() => setOpenId(null)}>{t.btn_close_specimen}</button>
          </div>
          <div className="specimen-zoom-grid">
            <div>
              <h3 style={{ fontFamily: "var(--font-headline)", fontSize: "1.75rem", margin: "0 0 var(--space-sm)" }}>{open.title[lang]}</h3>
              <p style={{ margin: "0 0 var(--space-sm)" }}><strong>{t.lbl_need}</strong> {open.need[lang]}</p>
              <p style={{ margin: "0 0 var(--space-md)" }}><strong>{t.lbl_action}</strong> {open.action[lang]}</p>
              <div className="case-meta-table">
                <div><strong>{t.lbl_duration}</strong> {open.duration[lang]}</div>
                <div><strong>{t.lbl_delivery}</strong> {open.delivery[lang]}</div>
              </div>
            </div>
            <div className="slide-visual-well">
              <img src={open.img} alt={open.alt[lang]} loading="lazy" decoding="async" width={1024} height={672} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
