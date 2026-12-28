// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { trackEvent } from "@/lib/analytics";
import { saveCookieConsent } from "@/lib/cookieConsent";

vi.mock("@/lib/utm", () => ({
  getPageSource: (pathname: string) => pathname === "/" ? "home" : "service_page",
}));

describe("GA4 event delivery", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, "", "/noter-onayli-tercume");
    window.dataLayer = [];
    window.gtag = vi.fn();
    vi.spyOn(console, "debug").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    delete window.gtag;
    delete window.dataLayer;
  });

  it("does not send or queue an event until analytics consent is granted", () => {
    trackEvent("whatsapp_click", { cta_location: "hero" });

    expect(window.gtag).not.toHaveBeenCalled();
    expect(window.dataLayer).toEqual([]);
  });

  it("sends a custom event through gtag exactly once after consent", () => {
    saveCookieConsent({ functional: false, analytics: true, advertising: false });
    trackEvent("whatsapp_click", { cta_location: "hero" });

    expect(window.gtag).toHaveBeenCalledTimes(1);
    expect(window.gtag).toHaveBeenCalledWith("event", "whatsapp_click", {
      page_path: "/noter-onayli-tercume",
      page_source: "service_page",
      cta_location: "hero",
    });
    expect(window.dataLayer).toEqual([]);
  });

  it("queues the standard gtag command when the tag has not initialized yet", () => {
    saveCookieConsent({ functional: false, analytics: true, advertising: false });
    window.gtag = undefined;
    window.dataLayer = undefined;

    trackEvent("phone_click");

    expect(window.dataLayer).toHaveLength(1);
    expect(window.dataLayer?.[0]).toEqual([
      "event",
      "phone_click",
      {
        page_path: "/noter-onayli-tercume",
        page_source: "service_page",
      },
    ]);
  });
});
