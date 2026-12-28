// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  CONSENT_STORAGE_KEY,
  hasCookieConsent,
  readCookieConsent,
  saveCookieConsent,
} from "@/lib/cookieConsent";

describe("cookie consent preferences", () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(() => window.localStorage.clear());

  it("defaults to no optional consent", () => {
    expect(readCookieConsent()).toBeNull();
    expect(hasCookieConsent("functional")).toBe(false);
    expect(hasCookieConsent("analytics")).toBe(false);
    expect(hasCookieConsent("advertising")).toBe(false);
  });

  it("stores the user's explicit category choices with necessary storage always enabled", () => {
    const saved = saveCookieConsent({ functional: true, analytics: false, advertising: false });

    expect(saved.necessary).toBe(true);
    expect(saved.functional).toBe(true);
    expect(saved.analytics).toBe(false);
    expect(saved.advertising).toBe(false);
    expect(JSON.parse(localStorage.getItem(CONSENT_STORAGE_KEY) || "null")).toEqual(saved);
    expect(hasCookieConsent("functional")).toBe(true);
  });

  it("removes optional functional and analytics storage when those choices are denied", () => {
    localStorage.setItem("theme", "dark");
    localStorage.setItem("mazzgord_chat_messages", "[]");
    localStorage.setItem("mazzgord_chat_session", "session");
    localStorage.setItem("ab_user_id", "test-user");
    localStorage.setItem("ab_hero_cta_text", "B");
    localStorage.setItem("mazzgord_token", "necessary-account-token");

    saveCookieConsent({ functional: false, analytics: false, advertising: false });

    expect(localStorage.getItem("theme")).toBeNull();
    expect(localStorage.getItem("mazzgord_chat_messages")).toBeNull();
    expect(localStorage.getItem("mazzgord_chat_session")).toBeNull();
    expect(localStorage.getItem("ab_user_id")).toBeNull();
    expect(localStorage.getItem("ab_hero_cta_text")).toBeNull();
    expect(localStorage.getItem("mazzgord_token")).toBe("necessary-account-token");
  });
});
