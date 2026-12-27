import { useEffect, useMemo, useState } from "react";
import { useLang, Em } from "@/lib/i18n";
import { LANDING_I18N } from "@/lib/landing-i18n";
import { track } from "@/lib/analytics";

type PriceItem = {
  id: number; document_name: string; document_name_en?: string | null;
  yeminli_price: number; noter_price: number; apostil_price: number;
  has_apostil_variant: number; category: string;
  noter_masraf: number; noter_takip: number; apostil_takip: number;
};

const CAT_LABEL = {
  tr: { egitim: "Eğitim Belgeleri", resmi: "Resmî Belgeler", ticari: "Ticarî Belgeler" },
  en: { egitim: "Education Documents", resmi: "Official Documents", ticari: "Commercial Documents" },
} as const;

const ATTEST = {
  tr: [
    { value: "yeminli", label: "Yeminli Tercüme (İmza & Kaşe — Vize/Online için)" },
    { value: "noter", label: "Noter Onaylı Tercüme (Denizli 2. Noterliği tasdiki)" },
    { value: "apostil", label: "Noter Onayı + Apostil Takibi (Lahey Sözleşmesi)" },
  ],
  en: [
    { value: "yeminli", label: "Sworn Translation (Signature & Seal — for visa/online)" },
    { value: "noter", label: "Notarized Translation (Denizli 2nd Notary approval)" },
    { value: "apostil", label: "Notarization + Apostille Tracking (Hague Convention)" },
  ],
} as const;

const DIRECTIONS = {
  tr: [
    { value: "tr-en", label: "Türkçe → İngilizce (Yurt Dışı / Konsolosluk)" },
    { value: "en-tr", label: "İngilizce → Türkçe (Resmî Kurum / Denklik)" },
    { value: "both", label: "Çift Yönlü Paket" },
  ],
  en: [
    { value: "tr-en", label: "Turkish → English (Abroad / Consulate)" },
    { value: "en-tr", label: "English → Turkish (Official Body / Equivalence)" },
    { value: "both", label: "Bidirectional Package" },
  ],
} as const;

const URGENCY = {
  tr: [
    { value: "standart", label: "Standart İş Günü Teslimi" },
    { value: "acil", label: "Acil Teslim (Aynı gün, kapasiteye bağlı)" },
  ],
  en: [
    { value: "standart", label: "Standard Business-Day Delivery" },
    { value: "acil", label: "Rush Delivery (Same day, subject to capacity)" },
  ],
} as const;

const fmt = (n: number) => n.toLocaleString("tr-TR");

function readPricingSnapshot(): PriceItem[] {
  const node = document.getElementById("mazzgord-pricing-snapshot");
  if (!node?.textContent) return [];

  try {
    const snapshot = JSON.parse(node.textContent) as { data?: unknown };
    return Array.isArray(snapshot.data) ? snapshot.data as PriceItem[] : [];
  } catch {
    return [];
  }
}

export default function Estimator() {
  const lang = useLang();
  const t = LANDING_I18N[lang];
  const [docs, setDocs] = useState<PriceItem[]>(readPricingSnapshot);
  const [loading, setLoading] = useState(() => docs.length === 0);
  const [docId, setDocId] = useState<number | null>(() => docs[0]?.id ?? null);
  const [direction, setDirection] = useState("tr-en");
  const [pages, setPages] = useState(2);
  const [attestation, setAttestation] = useState("yeminli");
  const [urgency, setUrgency] = useState("standart");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    let alive = true;
    const load = async () => {
      let list: PriceItem[] = [];
      try {
        const r = await fetch("/api/pricing");
        const j = await r.json();
        if (Array.isArray(j?.data) && j.data.length) list = j.data;
      } catch { /* dev'de proxy yok */ }
      if (!list.length) {
        try {
          const r2 = await fetch("/api/pricing.json");
          const j2 = await r2.json();
          if (Array.isArray(j2?.data) && j2.data.length) list = j2.data;
        } catch { /* yedek de yok */ }
      }
      if (!alive) return;
      if (list.length) {
        setDocs(list);
        setDocId((current) => list.some((item) => item.id === current) ? current : list[0].id);
      }
      setLoading(false);
    };
    load();
    return () => { alive = false; };
  }, []);

  const grouped = useMemo(() => {
    const g: Record<string, PriceItem[]> = {};
    for (const d of docs) (g[d.category] ||= []).push(d);
    return g;
  }, [docs]);

  const doc = docs.find((d) => d.id === docId) ?? null;
  const docName = (d: PriceItem) => (lang === "en" ? d.document_name_en || d.document_name : d.document_name);

  const extraPagesFee = (n: number) => {
    const extra = Math.max(0, n - 1);
    if (extra === 0) return 0;
    return extra <= 4 ? extra * 250 : 4 * 250 + (extra - 4) * 200;
  };

  const basePrice = doc
    ? attestation === "yeminli" ? doc.yeminli_price
    : attestation === "noter"   ? doc.noter_price
    : doc.apostil_price
    : 0;

  const extraFee = doc ? extraPagesFee(pages) : 0;
  const price = basePrice + extraFee;

  const days = useMemo(() => {
    let d = pages <= 3 ? 1 : pages <= 8 ? 2 : 4;
    if (attestation === "noter") d = Math.max(d, 2);
    if (attestation === "apostil") d = Math.max(d, 3);
    if (urgency === "acil" && attestation === "yeminli") d = 1;
    return d;
  }, [pages, attestation, urgency]);

  const isRushSworn = urgency === "acil" && attestation === "yeminli";
  const timeline = isRushSworn
    ? (lang === "tr" ? "Aynı gün (kapasiteye bağlı)" : "Same day (subject to capacity)")
    : lang === "tr"
      ? `${days} iş günü${attestation === "noter" ? " (noter dahil)" : attestation === "apostil" ? " (apostil dahil)" : ""}`
      : `${days} business day${days > 1 ? "s" : ""}${attestation === "noter" ? " (incl. notary)" : attestation === "apostil" ? " (incl. apostille)" : ""}`;

  const message = doc
    ? (lang === "tr"
      ? [
          "Merhaba Mehmet Bey, Mazzgord.com üzerinden teklif almak istiyorum.",
          "",
          `Belge: ${docName(doc)}`,
          `Dil yönü: ${DIRECTIONS.tr.find((d) => d.value === direction)?.label}`,
          `Sayfa adedi: ${pages}`,
          `Onay: ${ATTEST.tr.find((a) => a.value === attestation)?.label}`,
          `Teslim: ${URGENCY.tr.find((u) => u.value === urgency)?.label}`,
          "",
          `Sitedeki referans fiyat: ${fmt(price)} TL+`,
          `Tahmini süre: ${timeline}`,
          "",
          "Belgemi WhatsApp üzerinden gönderiyorum, net teklifinizi rica ederim.",
        ].join("\n")
      : [
          "Hello Mehmet, I would like a quote via Mazzgord.com.",
          "",
          `Document: ${docName(doc)}`,
          `Direction: ${DIRECTIONS.en.find((d) => d.value === direction)?.label}`,
          `Pages: ${pages}`,
          `Certification: ${ATTEST.en.find((a) => a.value === attestation)?.label}`,
          `Delivery: ${URGENCY.en.find((u) => u.value === urgency)?.label}`,
          "",
          `Reference price on site: ${fmt(price)} TL+`,
          `Estimated turnaround: ${timeline}`,
          "",
          "I am sending my document via WhatsApp — please confirm the final quote.",
        ].join("\n"))
    : "";

  return (
    <section id="sec-estimator" className="tonal-band reveal-section" aria-labelledby="estimator-heading">
      <p className="kicker">{t.est_kicker}</p>
      <h2 className="section-title" id="estimator-heading"><Em text={t.est_title} /></h2>
      <p className="section-lede">{t.est_lede}</p>

      <div className="estimator-grid">
        <div className="form-panel">
          <div className="field-group">
            <label className="field-label" htmlFor="est-doc-type">{t.lbl_doc_type}</label>
            <select id="est-doc-type" className="field-select" value={docId ?? ""}
              onChange={(e) => setDocId(Number(e.target.value))} disabled={loading}>
              {loading && <option>{lang === "tr" ? "Yükleniyor…" : "Loading…"}</option>}
              {Object.entries(grouped).map(([cat, list]) => (
                <optgroup key={cat} label={(CAT_LABEL[lang] as Record<string, string>)[cat] ?? cat}>
                  {list.map((d) => (
                    <option key={d.id} value={d.id}>{docName(d)}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="est-direction">{t.lbl_direction}</label>
            <select id="est-direction" className="field-select" value={direction}
              onChange={(e) => setDirection(e.target.value)}>
              {DIRECTIONS[lang].map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="est-pages-num">{t.lbl_pages}</label>
            <div className="dual-sync-row">
              <input type="range" className="range-slider" min={1} max={20} value={pages}
                onChange={(e) => setPages(Number(e.target.value))}
                aria-label={lang === "tr" ? "Sayfa adedi kaydırıcı" : "Page count slider"} />
              <input type="number" id="est-pages-num" className="field-input" min={1} max={50}
                value={pages} onChange={(e) => setPages(Math.max(1, Number(e.target.value) || 1))} />
            </div>
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="est-attestation">{t.lbl_attestation}</label>
            <select id="est-attestation" className="field-select" value={attestation}
              onChange={(e) => setAttestation(e.target.value)}>
              {ATTEST[lang].map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="est-urgency">{t.lbl_urgency}</label>
            <select id="est-urgency" className="field-select" value={urgency}
              onChange={(e) => setUrgency(e.target.value)}>
              {URGENCY[lang].map((u) => <option key={u.value} value={u.value}>{u.label}</option>)}
            </select>
          </div>
        </div>

        <div className="quote-output-card">
          <span className="badge-emerald">{lang === "tr" ? "REFERANS TAHMİNİ" : "REFERENCE ESTIMATE"}</span>
          <p style={{ margin: "var(--space-sm) 0 0", fontSize: "0.85rem", color: "var(--on-surface-variant)" }}>
            {t.est_out_caption}
          </p>
          <p className="quote-price-display">{loading ? "…" : `${fmt(price)} TL+`}</p>
          <p style={{ margin: 0, fontWeight: 600, color: "var(--tertiary)" }}>
            {lang === "tr" ? "Tahmini Teslim:" : "Estimated turnaround:"} {timeline}
          </p>

          <ul className="quote-breakdown">
            {doc && (
              <>
                <li><span>{lang === "tr" ? "Belge" : "Document"}</span><span>{docName(doc)}</span></li>
                <li>
                  <span>{lang === "tr" ? "Seçilen hizmet (1 sayfa referansı)" : "Selected service (1-page reference)"}</span>
                  <span>{fmt(basePrice)} TL</span>
                </li>
                {extraFee > 0 && (
                  <li>
                    <span>{lang === "tr" ? `Ek sayfa tercüme bedeli (${Math.max(0, pages - 1)})` : `Additional-page translation (${Math.max(0, pages - 1)})`}</span>
                    <span>{fmt(extraFee)} TL</span>
                  </li>
                )}
                <li>
                  <span>{lang === "tr" ? "Hesaplanan referans toplam" : "Calculated reference total"}</span>
                  <span>{fmt(price)} TL+</span>
                </li>
                {(attestation === "noter" || attestation === "apostil") && (
                  <li>
                    <span>{lang === "tr" ? "Noter bedeli" : "Notary fee"}</span>
                    <span>{lang === "tr" ? "Gerçek tutar makbuzla teyit edilir" : "Actual fee confirmed by receipt"}</span>
                  </li>
                )}
                {urgency === "acil" && (
                  <li>
                    <span>{lang === "tr" ? "Acil teslim" : "Rush delivery"}</span>
                    <span>{lang === "tr" ? "Ek ücret teklif sırasında netleşir" : "Surcharge confirmed in the quote"}</span>
                  </li>
                )}
              </>
            )}
          </ul>

          <label className="field-label" htmlFor="est-msg-preview" style={{ display: "block", marginBottom: 6 }}>
            {t.lbl_wa_msg}
          </label>
          <div className="quote-preview-box" id="est-msg-preview" tabIndex={0}>{message}</div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-sm)" }}>
            <button type="button" className="btn btn-primary"
              onClick={() => {
                navigator.clipboard.writeText(message)
                  .then(() => setFeedback(lang === "tr" ? "Teklif mesajı kopyalandı." : "Quote message copied."))
                  .catch(() => setFeedback(lang === "tr" ? "Kopyalanamadı — metni elle seçebilirsiniz." : "Could not copy — please select the text manually."));
              }}>{t.btn_copy_quote}</button>
            {doc && (
              <a
                href={`https://wa.me/905386295040?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="btn btn-secondary"
                onClick={() => track.whatsappClick("pricing_section")}
              >
                {lang === "tr" ? "WhatsApp'tan Teklif İste" : "Request a Quote on WhatsApp"}
              </a>
            )}
            <button type="button" className="btn btn-secondary"
              onClick={() => {
                setDocId(docs[0]?.id ?? null);
                setDirection("tr-en"); setPages(2);
                setAttestation("yeminli"); setUrgency("standart");
                setFeedback("");
              }}>{t.btn_reset_calc}</button>
          </div>
          <p className="copy-feedback" role="status" aria-live="polite">{feedback}</p>
        </div>
      </div>
    </section>
  );
}
