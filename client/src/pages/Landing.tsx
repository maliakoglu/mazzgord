import { useEffect } from "react";
import "@/styles/landing.css";
import { useLang, goToLang, Em } from "@/lib/i18n";
import { LANDING_I18N } from "@/lib/landing-i18n";
import { track } from "@/lib/analytics";
import Scorecard from "@/components/landing/Scorecard";
import Services from "@/components/landing/Services";
import Process from "@/components/landing/Process";
import Estimator from "@/components/landing/Estimator";
import Portfolio from "@/components/landing/Portfolio";
import Reviews from "@/components/landing/Reviews";
import Guides from "@/components/landing/Guides";
import Contact, { Footer } from "@/components/landing/Contact";

const NAV_KEYS = [
  { href: "#sec-process", key: "nav_process" },
  { href: "#sec-services", key: "nav_services" },
  { href: "#sec-estimator", key: "nav_quote" },
  { href: "#sec-portfolio", key: "nav_portfolio" },
  { href: "#sec-guides", key: "nav_guides" },
  { href: "#sec-contact", key: "nav_contact" },
] as const;

export default function Landing() {
  const lang = useLang();
  const t = LANDING_I18N[lang];

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".landing-root .hero-stage");
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const layers = Array.from(hero.querySelectorAll<SVGElement>(".parallax-layer"));
    if (!layers.length) return;

    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const viewportCenter = window.innerHeight / 2;
        const heroCenter = rect.top + rect.height / 2;
        const progress = Math.max(-1, Math.min(1,
          (heroCenter - viewportCenter) / (window.innerHeight / 2 + rect.height / 2)
        ));

        layers.forEach((el) => {
          const speed = parseFloat(el.dataset.parallaxSpeed || "0");
          const strength = Math.min(1.5, speed / 0.14);
          const y = -progress * 18 * strength;
          el.style.transform = `translate3d(0, ${y}px, 0)`;
        });
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".landing-root .reveal-section"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="landing-root">
      <a href="#main-content" className="skip-link">{t.skip}</a>

      <header className="masthead">
        <div className="brand-lockup">
          <div className="brand-seal">
            <img src="/images/denizli-pamukkale-horoz-armasi.webp"
              alt="Mazzgord — Denizli Pamukkale horoz arması"
              width={40} height={40} decoding="async" />
          </div>
          <div>
            <p className="brand-name">Mazzgord</p>
            <p className="brand-sub">{t.brand_sub}</p>
          </div>
        </div>

        <div className="nav-cluster">
          <nav className="nav-links" aria-label={lang === "tr" ? "Ana menü" : "Main menu"}>
            {NAV_KEYS.map((n) => (
              <a key={n.href} href={n.href} className="nav-link">{t[n.key]}</a>
            ))}
          </nav>

          <div className="lang-toggle" role="group" aria-label="Language">
            <button type="button" className={`lang-btn${lang === "tr" ? " is-active" : ""}`} onClick={() => goToLang("tr")}>TR</button>
            <button type="button" className={`lang-btn${lang === "en" ? " is-active" : ""}`} onClick={() => goToLang("en")}>EN</button>
          </div>
        </div>
      </header>

      <main id="main-content" className="page-grid">
        <section aria-labelledby="hero-heading">
          <div className="hero-stage">
            <div className="parallax-backdrop" aria-hidden="true">
              <svg className="parallax-layer" data-parallax-speed="0.14" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <radialGradient id="sunGlow" cx="78%" cy="22%" r="48%">
                    <stop offset="0%" stopColor="var(--gold-bright)" stopOpacity="0.34" />
                    <stop offset="55%" stopColor="var(--hero-bg-amber)" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="var(--hero-bg-deep)" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="1200" height="600" fill="url(#sunGlow)" />
                <path d="M0 440 Q220 385 450 420 T920 390 T1200 415 L1200 600 L0 600 Z" fill="var(--hero-bg-mid)" opacity="0.5" />
                <path d="M0 490 Q310 445 640 478 T1200 455 L1200 600 L0 600 Z" fill="var(--hero-bg-deep)" opacity="0.65" />
              </svg>
              <svg className="parallax-layer" data-parallax-speed="0.28" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
                <path d="M840 600 L840 210 A110 110 0 0 1 1060 210 L1060 600" fill="none" stroke="var(--gold-bright)" strokeOpacity="0.22" strokeWidth="2" />
                <path d="M875 600 L875 225 A75 75 0 0 1 1025 225 L1025 600" fill="none" stroke="var(--gold-bright)" strokeOpacity="0.16" strokeWidth="1.5" />
                <circle cx="950" cy="145" r="145" fill="none" stroke="var(--amber-glow)" strokeOpacity="0.15" strokeDasharray="6 10" strokeWidth="1.5" />
              </svg>
            </div>

            <div className="hero-content-grid">
              <div>
                <p className="hero-kicker">{t.hero_kicker}</p>
                <h1 className="hero-title" id="hero-heading"><Em text={t.hero_title} /></h1>
                <p className="hero-copy">{t.hero_copy}</p>
                <div className="hero-actions">
                  <a href="#sec-estimator" className="btn btn-primary">{t.hero_cta_quote}</a>
                  <a
                    href="https://wa.me/905386295040?text=Merhaba,%20belgem%20i%C3%A7in%20teklif%20almak%20istiyorum."
                    className="btn btn-hero-secondary"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    onClick={() => track.whatsappClick("hero")}
                  >
                    {t.hero_cta_wa}
                  </a>
                </div>
                <div className="hero-trust-strip">
                  <span className="hero-trust-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                    <span>{t.trust_sworn}</span>
                  </span>
                  <span className="hero-trust-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                    <span>{t.trust_direct}</span>
                  </span>
                  <span className="hero-trust-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                    <span>{t.trust_online}</span>
                  </span>
                </div>
              </div>

              <div className="hero-dossier-card">
                <div className="hero-dossier-meta">
                  <span>{lang === "tr" ? "YEMİN ZAPTI: DENİZLİ 2. NOTERLİĞİ" : "SWORN OATH: DENİZLİ 2nd NOTARY"}</span>
                  <span>TR ↔ EN</span>
                </div>
                <svg viewBox="0 0 360 235" width="100%" aria-hidden="true">
                  <rect x="24" y="14" width="248" height="205" rx="10" fill="var(--surface-elevated)" stroke="var(--gold-bright)" strokeWidth="1.5" />
                  <rect x="44" y="34" width="120" height="10" rx="4" fill="var(--primary)" />
                  <rect x="44" y="54" width="195" height="7" rx="3" fill="var(--outline-variant)" />
                  <rect x="44" y="69" width="180" height="7" rx="3" fill="var(--outline-variant)" />
                  <rect x="44" y="84" width="150" height="7" rx="3" fill="var(--outline-variant)" />
                  <line x1="44" y1="106" x2="252" y2="106" stroke="var(--outline-variant)" strokeWidth="1" />
                  <rect x="44" y="120" width="90" height="24" rx="12" fill="var(--primary-container)" stroke="var(--primary)" strokeWidth="1" />
                  <text x="89" y="136" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="700" fill="var(--primary)">TÜRKÇE</text>
                  <path d="M142 132 L166 132" stroke="var(--amber-glow)" strokeWidth="2" strokeLinecap="round" />
                  <rect x="174" y="120" width="82" height="24" rx="12" fill="var(--tertiary-container)" stroke="var(--tertiary)" strokeWidth="1" />
                  <text x="215" y="136" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="700" fill="var(--tertiary)">ENGLISH</text>
                  <circle cx="280" cy="158" r="46" fill="var(--primary)" stroke="var(--gold-bright)" strokeWidth="2.5" />
                  <circle cx="280" cy="158" r="36" fill="none" stroke="var(--hero-ink)" strokeWidth="1" strokeDasharray="3 3" />
                  <text x="280" y="153" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="11" fontWeight="700" fill="var(--hero-ink)">{lang === "tr" ? "YEMİNLİ" : "SWORN"}</text>
                  <text x="280" y="168" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600" fill="var(--gold-bright)">{lang === "tr" ? "İMZA & KAŞE" : "SIGN & SEAL"}</text>
                  <rect x="44" y="165" width="160" height="32" rx="6" fill="var(--surface-container-low)" stroke="var(--outline-variant)" />
                  <circle cx="62" cy="181" r="7" fill="var(--tertiary)" />
                  <path d="M58.5 181 L61 183.5 L65.5 178.5" fill="none" stroke="var(--on-primary)" strokeWidth="1.8" strokeLinecap="round" />
                  <text x="77" y="185" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600" fill="var(--on-surface)">{lang === "tr" ? "2× İsim & Tarih Kontrolü" : "2× Name & Date Check"}</text>
                </svg>
              </div>
            </div>
          </div>
          <div className="arch-grid">
            <article className="arch-card is-featured">
              <p className="arch-label">{t.arch_1_label}</p>
              <p className="arch-figure">450 TL+</p>
              <p className="arch-caption">{t.arch_1_cap}</p>
            </article>
            <article className="arch-card">
              <p className="arch-label">{t.arch_2_label}</p>
              <p className="arch-figure">%100</p>
              <p className="arch-caption">{t.arch_2_cap}</p>
            </article>
            <article className="arch-card">
              <p className="arch-label">{t.arch_3_label}</p>
              <p className="arch-figure">{lang === "tr" ? "2× Teyit" : "2× Audit"}</p>
              <p className="arch-caption">{t.arch_3_cap}</p>
            </article>
            <article className="arch-card">
              <p className="arch-label">{t.arch_4_label}</p>
              <p className="arch-figure">{t.arch_4_fig}</p>
              <p className="arch-caption">{t.arch_4_cap}</p>
            </article>
          </div>
        </section>

        <div className="ornament-rule" aria-hidden="true">◆ &nbsp; MAZZGORD YEMİNLİ TERCÜME RAPORU &nbsp; ◆</div>

        <Scorecard />
        <Process />
        <Services />
        <Estimator />
        <Portfolio />
        <Reviews />
        <Guides />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
