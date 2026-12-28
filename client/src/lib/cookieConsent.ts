export type OptionalConsentCategory = "functional" | "analytics" | "advertising";

export interface ConsentDraft {
  functional: boolean;
  analytics: boolean;
  advertising: boolean;
}

export interface CookieConsent extends ConsentDraft {
  necessary: true;
  policyVersion: 1;
  updatedAt: string;
}

export const CONSENT_STORAGE_KEY = "mazzgord_cookie_consent_v1";
export const CONSENT_CHANGED_EVENT = "mazzgord:cookie-consent-changed";
export const OPEN_CONSENT_EVENT = "mazzgord:open-cookie-preferences";

const OPTIONAL_STORAGE_KEYS = [
  "theme",
  "mazzgord_chat_messages",
  "mazzgord_chat_session",
];

const DEFAULT_DRAFT: ConsentDraft = {
  functional: false,
  analytics: false,
  advertising: false,
};

export function getDefaultConsentDraft(): ConsentDraft {
  return { ...DEFAULT_DRAFT };
}

export function readCookieConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsent>;
    if (
      parsed.policyVersion !== 1 ||
      parsed.necessary !== true ||
      typeof parsed.functional !== "boolean" ||
      typeof parsed.analytics !== "boolean" ||
      typeof parsed.advertising !== "boolean" ||
      typeof parsed.updatedAt !== "string"
    ) {
      return null;
    }
    return parsed as CookieConsent;
  } catch {
    return null;
  }
}

export function hasCookieConsent(category: OptionalConsentCategory): boolean {
  return readCookieConsent()?.[category] === true;
}

function clearDeniedOptionalStorage(consent: ConsentDraft): void {
  if (typeof window === "undefined") return;

  try {
    if (!consent.functional) {
      for (const key of OPTIONAL_STORAGE_KEYS) window.localStorage.removeItem(key);
    }
    if (!consent.analytics) {
      const analyticsKeys = Object.keys(window.localStorage).filter(
        key => key === "ab_user_id" || key.startsWith("ab_"),
      );
      for (const key of analyticsKeys) window.localStorage.removeItem(key);
    }
  } catch {
    // Storage can be unavailable in private browsing or restricted environments.
  }
}

export function saveCookieConsent(draft: ConsentDraft): CookieConsent {
  const consent: CookieConsent = {
    ...draft,
    necessary: true,
    policyVersion: 1,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
    } catch {
      // Keep the choice for this page view even if persistent storage is blocked.
    }
    clearDeniedOptionalStorage(consent);
    window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT));
  }

  return consent;
}

export function requestCookiePreferences(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
  }
}
