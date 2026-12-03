import { createContext, useContext, useEffect, type ReactNode } from "react";

export type Lang = "tr" | "en";

const LangContext = createContext<Lang>("tr");

/** Dil, URL yolundan turetilir: /en ve /en/* → "en", digerleri → "tr" */
export function langFromPath(path: string): Lang {
  return path === "/en" || path.startsWith("/en/") ? "en" : "tr";
}

/** Bir yolu hedef dile cevirir: "/" ↔ "/en", "/fiyatlar" ↔ "/en/fiyatlar" */
export function switchLangPath(path: string, target: Lang): string {
  const isEn = path === "/en" || path.startsWith("/en/");
  const bare = isEn ? (path.replace(/^\/en/, "") || "/") : path;
  if (target === "en") return bare === "/" ? "/en" : `/en${bare}`;
  return bare;
}

/** Tam sayfa gecisi ile dil degistir (SEO icin dogru davranis) */
export function goToLang(target: Lang): void {
  if (typeof window === "undefined") return;
  window.location.href = switchLangPath(window.location.pathname, target);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const path = typeof window !== "undefined" ? window.location.pathname : "/";
  const lang = langFromPath(path);

  useEffect(() => {
    if (typeof document !== "undefined") document.documentElement.lang = lang;
  }, [lang]);

  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang(): Lang {
  return useContext(LangContext);
}

/** "<em>...</em>" iceren sozluk metinlerini JSX'e cevirir */
export function Em({ text }: { text: string }) {
  const parts = text.split(/<\/?em>/);
  return (
    <>
      {parts.map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p))}
    </>
  );
}
