import { describe, expect, it } from "vitest";
import { processResponse } from "../lib/seoProcessor.js";

describe("SEO response processing", () => {
  it("does not inject analytics or advertising tags and keeps the Google Maps identity URL", async () => {
    const input = new Response(
      "<!doctype html><html><head><title>Old</title><meta name=\"description\" content=\"Old description\"></head><body><div id=\"root\"></div></body></html>",
      { headers: { "Content-Type": "text/html; charset=utf-8" } },
    );

    const response = await processResponse(input, "/");
    const html = await response.text();

    expect(html).not.toContain("G-3X2GCEQSDJ");
    expect(html).not.toContain("googletagmanager.com/gtag");
    expect(html).not.toContain("clarity.ms/tag");
    expect(html).not.toContain("adsbygoogle.js");
    expect(html).not.toContain("google-adsense-account");

    const structuredData = Array.from(
      html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
      (match) => JSON.parse(match[1]),
    );
    const organization = structuredData.find((item) => item["@id"] === "https://mazzgord.com/#organization");

    expect(organization?.sameAs).toContain("https://maps.google.com/maps?cid=13294791233652996408");
  });

  it("injects one fully named BreadcrumbList for a service page", async () => {
    const input = new Response(
      "<!doctype html><html><head><title>Old</title><meta name=\"description\" content=\"Old description\"></head><body><div id=\"root\"></div></body></html>",
      { headers: { "Content-Type": "text/html; charset=utf-8" } },
    );

    const response = await processResponse(input, "/denizli-yeminli-tercume");
    const html = await response.text();
    const structuredData = Array.from(
      html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
      (match) => JSON.parse(match[1]),
    );
    const breadcrumbs = structuredData.filter((item) => item["@type"] === "BreadcrumbList");

    expect(breadcrumbs).toHaveLength(1);
    expect(breadcrumbs[0].itemListElement.length).toBeGreaterThanOrEqual(2);
    expect(breadcrumbs[0].itemListElement.every((item) => item.name?.trim())).toBe(true);
  });
});
