import { useState } from "react";
import { useLang, Em } from "@/lib/i18n";
import { LANDING_I18N } from "@/lib/landing-i18n";

type Row = { label: string; direct: number; agency: number; tag: string };
type Mode = "visa" | "corp";

const DATA: Record<"tr" | "en", Record<Mode, Row[]>> = {
  tr: {
    visa: [
      { label: "Aynı Gün Net Teklif & Dönüş Hızı", direct: 96, agency: 54, tag: "Mesai içi < 2 saat" },
      { label: "Fiyat Şeffaflığı (Sürprizsiz Net Bedel)", direct: 98, agency: 48, tag: "450 TL+ / Gerçek noter" },
      { label: "İsim, Tarih ve Kurum Adı 2× Kontrol", direct: 100, agency: 68, tag: "%100 bizzat denetim" },
      { label: "Doğrudan Tercüman İletişimi", direct: 100, agency: 32, tag: "Aracısız tek muhatap" },
    ],
    corp: [
      { label: "Teknik Terminoloji ve Format Tutarlılığı", direct: 97, agency: 62, tag: "PDF + DOCX uyumu" },
      { label: "Proje Gizliliği (90 Gün İmha Protokolü)", direct: 100, agency: 58, tag: "Tek elde saklama" },
      { label: "Noter + Apostil Süreç Yönetimi", direct: 95, agency: 65, tag: "Lahey Apostil takibi" },
      { label: "Maliyet Verimliliği (Komisyonsuz)", direct: 94, agency: 50, tag: "Aracı komisyonu yok" },
    ],
  },
  en: {
    visa: [
      { label: "Same-Day Fixed Quote Turnaround", direct: 96, agency: 54, tag: "Within business hours" },
      { label: "Pricing Transparency (No Markup)", direct: 98, agency: 48, tag: "450 TL+ / Actual notary" },
      { label: "2× Verification of Names, Dates & IDs", direct: 100, agency: 68, tag: "100% personal audit" },
      { label: "Direct Translator Communication", direct: 100, agency: 32, tag: "Zero middlemen" },
    ],
    corp: [
      { label: "Technical Terminology & Layout Fidelity", direct: 97, agency: 62, tag: "PDF + DOCX fidelity" },
      { label: "NDA & 90-Day Auto-Purge Confidentiality", direct: 100, agency: 58, tag: "Single-custody workflow" },
      { label: "Notary + Apostille End-to-End Tracking", direct: 95, agency: 65, tag: "Hague Convention ready" },
      { label: "Cost Efficiency (Zero Agency Fee)", direct: 94, agency: 50, tag: "Direct rate" },
    ],
  },
};

export default function Scorecard() {
  const lang = useLang();
  const t = LANDING_I18N[lang];
  const [mode, setMode] = useState<Mode>("visa");
  const rows = DATA[lang][mode];

  const persuasion = [
    { variant: "", title: t.persuade_1_title, desc: t.persuade_1_desc },
    { variant: "is-amber", title: t.persuade_2_title, desc: t.persuade_2_desc },
    { variant: "is-emerald", title: t.persuade_3_title, desc: t.persuade_3_desc },
  ];

  return (
    <section className="tonal-band reveal-section" aria-labelledby="scorecard-heading">
      <div className="band-header-row">
        <div>
          <p className="kicker">{t.scorecard_kicker}</p>
          <h2 className="section-title" id="scorecard-heading"><Em text={t.scorecard_title} /></h2>
        </div>
        <div className="pill-switch" role="group" aria-label={lang === "tr" ? "Senaryo Seçimi" : "Scenario"}>
          <button type="button" className={`pill-btn${mode === "visa" ? " is-active" : ""}`}
            onClick={() => setMode("visa")}>{t.sc_btn_visa}</button>
          <button type="button" className={`pill-btn${mode === "corp" ? " is-active" : ""}`}
            onClick={() => setMode("corp")}>{t.sc_btn_corp}</button>
        </div>
      </div>

      <div className="scorecard-layout">
        <div className="report-panel">
          <div>
            {rows.map((row) => (
              <div className="bar-row" key={row.label}>
                <div className="bar-meta">
                  <span>{row.label}</span>
                  <span className="bar-value-tag">{row.tag}</span>
                </div>
                <div className="bar-track" aria-label={`${row.label}: Mazzgord ${row.direct}%`}>
                  <div className="bar-fill-direct" style={{ width: `${row.direct}%` }} />
                </div>
                <div className="bar-track-agency" aria-label={`${row.label}: ${lang === "tr" ? "Aracı" : "Agency"} ${row.agency}%`}>
                  <div className="bar-fill-agency" style={{ width: `${row.agency}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="bar-legend">
            <span><span className="legend-dot" style={{ background: "var(--primary)" }} /><strong>{t.legend_mazzgord}</strong></span>
            <span><span className="legend-dot" style={{ background: "var(--data-context)" }} /><span>{t.legend_agency}</span></span>
          </div>
        </div>

        <div className="persuasion-cards">
          {persuasion.map((p) => (
            <div className={`info-card${p.variant ? " " + p.variant : ""}`} key={p.title}>
              <h3 className="info-card-title">{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
