import { useState } from "react";
import { useLang, Em } from "@/lib/i18n";
import { LANDING_I18N } from "@/lib/landing-i18n";
import { track } from "@/lib/analytics";

const PHONE = "+90 538 629 50 40";
const EMAIL = "info@mazzgord.com";

const FOOTER_LINKS = [
  {
    title: { tr: "Hizmetler", en: "Services" },
    links: [
      { href: "/yeminli-tercume", label: { tr: "Yeminli Tercüme", en: "Sworn Translation" } },
      { href: "/noter-onayli-tercume", label: { tr: "Noter Onaylı Tercüme", en: "Notarized Translation" } },
      { href: "/apostil-tercume", label: { tr: "Apostil Tercüme", en: "Apostille Translation" } },
      { href: "/teknik-ceviri", label: { tr: "Teknik Çeviri", en: "Technical Translation" } },
      { href: "/akademik-ceviri", label: { tr: "Akademik Çeviri", en: "Academic Translation" } },
    ],
  },
  {
    title: { tr: "Kurumsal", en: "Company" },
    links: [
      { href: "/hakkimizda", label: { tr: "Hakkımızda", en: "About" } },
      { href: "/fiyatlar", label: { tr: "Fiyat Listesi", en: "Pricing" } },
      { href: "/blog", label: { tr: "Rehber & Blog", en: "Guides & Blog" } },
      { href: "/sss", label: { tr: "Sıkça Sorulan Sorular", en: "FAQ" } },
      { href: "/iletisim", label: { tr: "İletişim", en: "Contact" } },
    ],
  },
  {
    title: { tr: "Yasal", en: "Legal" },
    links: [
      { href: "/gizlilik", label: { tr: "Gizlilik Politikası", en: "Privacy Policy" } },
      { href: "/kullanim-kosullari", label: { tr: "Kullanım Koşulları", en: "Terms of Use" } },
      { href: "/cerez-politikasi", label: { tr: "Çerez Politikası", en: "Cookie Policy" } },
      { href: "/siparis", label: { tr: "Sipariş Takibi", en: "Order Tracking" } },
      { href: "/teklif", label: { tr: "Teklif Formu", en: "Quote Form" } },
    ],
  },
];

export default function Contact() {
  const lang = useLang();
  const t = LANDING_I18N[lang];
  const [fb, setFb] = useState<Record<string, string>>({});

  const copy = (key: string, value: string) => {
    navigator.clipboard.writeText(value)
      .then(() => setFb((f) => ({ ...f, [key]: lang === "tr" ? "Kopyalandı" : "Copied" })))
      .catch(() => setFb((f) => ({ ...f, [key]: lang === "tr" ? "Kopyalanamadı — elle seçin" : "Copy failed — select manually" })));
  };

  return (
    <section id="sec-contact" className="reveal-section" aria-labelledby="contact-heading">
      <div className="contact-banner">
        <div>
          <p className="hero-kicker">{t.contact_kicker}</p>
          <h2 className="hero-title" style={{ fontSize: "clamp(2rem, 1.5rem + 2vw, 3rem)" }} id="contact-heading">
            <Em text={t.contact_title} />
          </h2>
          <p className="hero-copy" style={{ marginBottom: "var(--space-md)" }}>{t.contact_copy}</p>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--gold-bright)", margin: 0 }}>
            {t.contact_hours}
          </p>
        </div>

        <div className="contact-methods">
          <div className="contact-tile">
            <div>
              <span style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--gold-bright)", fontWeight: 700 }}>
                {t.lbl_phone_wa}
              </span>
              <strong style={{ fontFamily: "var(--font-mono)", fontSize: "1.05rem" }}>{PHONE}</strong>
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => copy("phone", PHONE)}>{t.btn_copy}</button>
          </div>

          <div className="contact-tile">
            <div>
              <span style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--gold-bright)", fontWeight: 700 }}>
                {t.lbl_email}
              </span>
              <strong style={{ fontFamily: "var(--font-mono)", fontSize: "1.05rem" }}>{EMAIL}</strong>
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => copy("email", EMAIL)}>{t.btn_copy}</button>
          </div>

          <div className="contact-tile">
            <div>
              <span style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--gold-bright)", fontWeight: 700 }}>
                {t.lbl_web_social}
              </span>
              <strong style={{ fontSize: "0.95rem" }}>mazzgord.com · @mazzgord (Instagram / LinkedIn)</strong>
            </div>
            <span className="badge-emerald">{t.badge_active_now}</span>
          </div>

          <div className="contact-tile">
            <div>
              <span style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--gold-bright)", fontWeight: 700 }}>
                {lang === "tr" ? "Google Haritalar" : "Google Maps"}
              </span>
              <strong style={{ fontSize: "0.95rem" }}>Pamukkale / Denizli</strong>
            </div>
            <a
              href="https://maps.google.com/maps?cid=13294791233652996408"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              onClick={() => track.mapsProfileClick()}
            >
              {lang === "tr" ? "Profili Gör" : "View Profile"}
            </a>
          </div>

          <p className="copy-feedback" style={{ color: "var(--gold-bright)", margin: 0 }} role="status" aria-live="polite">
            {fb.phone || fb.email || ""}
          </p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const lang = useLang();
  const t = LANDING_I18N[lang];

  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <img src="/images/denizli-pamukkale-horoz-armasi.webp"
          alt={lang === "tr" ? "Mazzgord — Denizli Pamukkale horoz arması" : "Mazzgord — Denizli Pamukkale rooster emblem"}
          width={44} height={44} loading="lazy" decoding="async" />
        <div>
          <strong style={{ color: "var(--on-surface)", display: "block" }}>
            Mazzgord · {lang === "tr" ? "Yeminli Tercüman Mehmet Akoğlu" : "Sworn Translator Mehmet Akoğlu"}
          </strong>
          <span>{t.footer_sub}</span>
        </div>
      </div>

      {FOOTER_LINKS.map((col) => (
        <nav key={col.title.tr} className="footer-col" aria-label={col.title[lang]}>
          <strong style={{ color: "var(--on-surface)", display: "block", marginBottom: "var(--space-xs)" }}>
            {col.title[lang]}
          </strong>
          {col.links.map((l) => (
            <a key={l.href} href={l.href} className="footer-link">{l.label[lang]}</a>
          ))}
        </nav>
      ))}

      <div className="footer-legal">
        <span>{t.footer_privacy}</span>
        <span>© 2026 Mazzgord · mazzgord.com</span>
      </div>
    </footer>
  );
}
