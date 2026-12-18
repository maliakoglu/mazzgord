import { useEffect, useState } from "react";
import { useLang, Em } from "@/lib/i18n";
import { LANDING_I18N } from "@/lib/landing-i18n";

const NODE_LABELS = {
  tr: ["Gönder", "Teklif", "Onay", "Kontrol", "Teslim"],
  en: ["Send", "Quote", "Approve", "Audit", "Deliver"],
};

const NODES = [
  { cx: 76,  cy: 64 },
  { cx: 364, cy: 64 },
  { cx: 376, cy: 168 },
  { cx: 340, cy: 256 },
  { cx: 96,  cy: 256 },
];

const LINKS = [
  "M220 155 Q125 110 76 64",
  "M220 155 Q310 110 364 64",
  "M220 155 L376 168",
  "M220 155 Q300 220 340 256",
  "M220 155 Q130 220 96 256",
];

export default function Process() {
  const lang = useLang();
  const t = LANDING_I18N[lang];
  const dict = t as Record<string, string>;
  const [active, setActive] = useState(0);

  useEffect(() => {
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>("#process-steps-list .step-card")
    );
    if (!cards.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (!visible.length) return;

        const viewportCenter = window.innerHeight / 2;
        const current = visible.reduce((closest, entry) => {
          const rect = entry.target.getBoundingClientRect();
          const closestRect = closest.target.getBoundingClientRect();
          return Math.abs(rect.top + rect.height / 2 - viewportCenter) <
            Math.abs(closestRect.top + closestRect.height / 2 - viewportCenter)
            ? entry
            : closest;
        });

        setActive(Number((current.target as HTMLElement).dataset.step || 0));
      },
      { rootMargin: "-38% 0px -42% 0px", threshold: 0 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const steps = [0, 1, 2, 3, 4].map((i) => ({
    num: String(i + 1).padStart(2, "0"),
    title: dict[`step_${i}_title`],
    desc: dict[`step_${i}_desc`],
    sla: dict[`step_${i}_sla`],
  }));

  return (
    <section id="sec-process" aria-labelledby="process-heading">
      <p className="kicker">{t.process_kicker}</p>
      <h2 className="section-title" id="process-heading"><Em text={t.process_title} /></h2>
      <p className="section-lede">{t.process_lede}</p>

      <div className="scrolly-grid">
        <div className="steps-column" id="process-steps-list">
          {steps.map((s, i) => (
            <button key={s.num} type="button"
              className={`step-card step${i === active ? " is-active" : ""}`}
              data-step={i} onClick={() => setActive(i)}>
              <div className="step-head">
                <span className="step-num">{s.num}</span>
                <h3 className="step-title">{s.title}</h3>
              </div>
              <p className="step-desc">{s.desc}</p>
              <span className="step-sla">{s.sla}</span>
            </button>
          ))}
        </div>

        <figure className="sticky-figure">
          <div className="mindmap-header">
            <span className="badge-amber">
              {lang === "tr" ? `ADIM ${steps[active].num} / 05` : `STEP ${steps[active].num} / 05`}
            </span>
            <span className="badge-emerald">{t.mindmap_seal}</span>
          </div>
          <div className="mindmap-stage">
            <svg viewBox="0 0 440 310" width="100%" aria-labelledby="mindmap-svg-title">
              <title id="mindmap-svg-title">
                {lang === "tr" ? "Mazzgord 5 Adımlı Zihin Haritası Süreci" : "Mazzgord 5-Step Process Mind Map"}
              </title>

              {LINKS.map((d, i) => (
                <path key={i} d={d} fill="none"
                  stroke={i === active ? "var(--primary)" : "var(--outline-variant)"}
                  strokeWidth={i === active ? 3 : 2.5} />
              ))}

              <path d="M76 64 Q220 20 364 64 Q405 115 376 168 Q365 220 340 256 Q220 292 96 256"
                fill="none" stroke="var(--secondary)" strokeOpacity="0.3"
                strokeWidth="1.5" strokeDasharray="5 5" />

              <circle cx="220" cy="155" r="52" fill="var(--primary)" stroke="var(--gold-bright)" strokeWidth="3" />
              <circle cx="220" cy="155" r="44" fill="none" stroke="var(--on-primary)" strokeOpacity="0.45" strokeDasharray="3 3" />
              <text x="220" y="149" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="16" fontWeight="700" fill="var(--on-primary)">MAZZGORD</text>
              <text x="220" y="167" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.5" fontWeight="600" fill="var(--primary-container)">
                {lang === "tr" ? "Bizzat Çeviri" : "Direct Translation"}
              </text>

              {NODES.map((n, i) => (
                <g key={i} className="mindmap-node" style={{ cursor: "pointer" }} onClick={() => setActive(i)}>
                  <circle cx={n.cx} cy={n.cy} r="30" fill="var(--surface-elevated)"
                    stroke={i === active ? "var(--primary)" : "var(--outline)"}
                    strokeWidth={i === active ? 2.5 : 2} />
                  <text x={n.cx} y={n.cy - 3} textAnchor="middle" fontFamily="JetBrains Mono, monospace"
                    fontSize="11" fontWeight="700"
                    fill={i === active ? "var(--primary)" : "var(--on-surface)"}>{steps[i].num}</text>
                  <text x={n.cx} y={n.cy + 11} textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif"
                    fontSize="9" fontWeight="700" fill="var(--on-surface)">{NODE_LABELS[lang][i]}</text>
                </g>
              ))}
            </svg>
          </div>
        </figure>
      </div>
    </section>
  );
}
