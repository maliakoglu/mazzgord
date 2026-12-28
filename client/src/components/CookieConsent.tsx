import { useEffect, useRef, useState } from "react";
import {
  getDefaultConsentDraft,
  OPEN_CONSENT_EVENT,
  readCookieConsent,
  requestCookiePreferences,
  saveCookieConsent,
  type ConsentDraft,
  type OptionalConsentCategory,
} from "@/lib/cookieConsent";

const actionClass =
  "inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-primary px-3 py-2 text-center text-sm font-semibold text-primary hover:bg-primary/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [managing, setManaging] = useState(false);
  const [draft, setDraft] = useState<ConsentDraft>(getDefaultConsentDraft);
  const panelRef = useRef<HTMLElement>(null);
  const preferencesButtonRef = useRef<HTMLButtonElement>(null);
  const focusPanelOnOpen = useRef(false);
  const restoreFocusOnClose = useRef(false);

  useEffect(() => {
    if (!readCookieConsent()) setVisible(true);

    const openPreferences = () => {
      const current = readCookieConsent();
      setDraft(current ? {
        functional: current.functional,
        analytics: current.analytics,
        advertising: current.advertising,
      } : getDefaultConsentDraft());
      focusPanelOnOpen.current = true;
      setManaging(true);
      setVisible(true);
    };

    window.addEventListener(OPEN_CONSENT_EVENT, openPreferences);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, openPreferences);
  }, []);

  useEffect(() => {
    if (visible && focusPanelOnOpen.current) {
      focusPanelOnOpen.current = false;
      panelRef.current?.focus();
    } else if (!visible && restoreFocusOnClose.current) {
      restoreFocusOnClose.current = false;
      preferencesButtonRef.current?.focus();
    }
  }, [visible]);

  const save = (preferences: ConsentDraft) => {
    saveCookieConsent(preferences);
    setDraft(preferences);
    setManaging(false);
    restoreFocusOnClose.current = true;
    setVisible(false);
  };

  const setCategory = (category: OptionalConsentCategory, value: boolean) => {
    setDraft(current => ({ ...current, [category]: value }));
  };

  if (!visible) {
    return (
      <button
        type="button"
        ref={preferencesButtonRef}
        onClick={requestCookiePreferences}
        className="fixed bottom-[76px] left-3 z-[70] inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-lg hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:bottom-4"
      >
        Çerez tercihleri
      </button>
    );
  }

  return (
    <aside
      ref={panelRef}
      role="region"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      aria-live="polite"
      tabIndex={-1}
      className="fixed inset-x-0 bottom-0 z-[100] max-h-[85dvh] overflow-y-auto border-t border-border bg-card text-card-foreground shadow-2xl"
    >
      <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-3xl">
            <h2 id="cookie-consent-title" className="text-lg font-bold text-foreground">
              Çerez ve depolama tercihleri
            </h2>
            <p id="cookie-consent-description" className="mt-1 text-sm leading-6 text-muted-foreground">
              Siteyi çalıştırmak için gerekli depolama her zaman açıktır. Tema ve sohbet geçmişi gibi isteğe bağlı işlevsel depolama için seçiminiz alınır. Analitik ve reklam etiketleri bu sürümde etkin değildir; bu kategorileri seçmeniz GA4, Clarity veya AdSense yüklemez.
            </p>
            <a href="/cerez-politikasi" className="mt-1 inline-block text-sm font-medium text-primary underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              Çerez ve tarayıcı depolama politikası
            </a>
          </div>
        </div>

        {managing && (
          <fieldset className="mt-4 grid gap-3 rounded-lg border border-border p-3 sm:grid-cols-2">
            <legend className="px-1 text-sm font-semibold">Tercihleri yönetin</legend>
            <div className="flex items-start gap-3 rounded-md p-2">
              <input id="consent-necessary" type="checkbox" checked disabled className="mt-1 h-5 w-5 accent-primary" />
              <label htmlFor="consent-necessary" className="text-sm leading-5">
                <span className="block font-semibold">Zorunlu depolama — daima açık</span>
                <span className="text-muted-foreground">Oturum, kimlik doğrulama, ödeme akışı ve güvenlik işlevleri.</span>
              </label>
            </div>
            <ConsentCheckbox
              id="consent-functional"
              checked={draft.functional}
              onChange={value => setCategory("functional", value)}
              title="İşlevsel depolama"
              description="Tema tercihini ve sohbet geçmişini bu tarayıcıda hatırlamak için."
            />
            <ConsentCheckbox
              id="consent-analytics"
              checked={draft.analytics}
              onChange={value => setCategory("analytics", value)}
              title="Analitik"
              description="Bu sürümde harici analitik servisi etkin değil. Seçiminiz GA4 veya Clarity betiği yüklemez."
            />
            <ConsentCheckbox
              id="consent-advertising"
              checked={draft.advertising}
              onChange={value => setCategory("advertising", value)}
              title="Reklam"
              description="Bu sürümde reklam/AdSense betiği etkin değil. Seçiminiz reklam betiği yüklemez."
            />
          </fieldset>
        )}

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <button type="button" className={actionClass} onClick={() => save({ functional: true, analytics: true, advertising: true })}>
            Tüm isteğe bağlıları kabul et
          </button>
          <button type="button" className={actionClass} onClick={() => save({ functional: false, analytics: false, advertising: false })}>
            Yalnızca zorunlular
          </button>
          {managing ? (
            <button type="button" className={actionClass} onClick={() => save(draft)}>
              Tercihleri kaydet
            </button>
          ) : (
            <button type="button" className={actionClass} onClick={() => setManaging(true)} aria-expanded={managing}>
              Tercihleri yönet
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}

function ConsentCheckbox({
  id,
  checked,
  onChange,
  title,
  description,
}: {
  id: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-md p-2">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={event => onChange(event.currentTarget.checked)}
        className="mt-1 h-5 w-5 accent-primary"
      />
      <label htmlFor={id} className="text-sm leading-5">
        <span className="block font-semibold">{title}</span>
        <span className="text-muted-foreground">{description}</span>
      </label>
    </div>
  );
}
