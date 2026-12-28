import React, { createContext, useContext, useEffect, useState } from "react";
import { CONSENT_CHANGED_EVENT, hasCookieConsent } from "@/lib/cookieConsent";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme?: () => void;
  switchable: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Theme;
  switchable?: boolean;
}

export function ThemeProvider({
  children,
  defaultTheme = "light",
  switchable = false,
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (switchable && hasCookieConsent("functional")) {
      try {
        const stored = window.localStorage.getItem("theme");
        if (stored === "light" || stored === "dark") return stored;
      } catch {
        return defaultTheme;
      }
    }
    return defaultTheme;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    if (switchable && hasCookieConsent("functional")) {
      try {
        localStorage.setItem("theme", theme);
      } catch {
        // The theme still works for this page view if browser storage is blocked.
      }
    }
  }, [theme, switchable]);

  useEffect(() => {
    const persistIfAllowed = () => {
      if (!switchable || !hasCookieConsent("functional")) return;
      try {
        localStorage.setItem("theme", theme);
      } catch {
        // The theme still works for this page view if browser storage is blocked.
      }
    };
    window.addEventListener(CONSENT_CHANGED_EVENT, persistIfAllowed);
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, persistIfAllowed);
  }, [theme, switchable]);

  const toggleTheme = switchable
    ? () => {
        setTheme(prev => (prev === "light" ? "dark" : "light"));
      }
    : undefined;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, switchable }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
