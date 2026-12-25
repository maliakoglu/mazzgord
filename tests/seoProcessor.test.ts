import { describe, expect, it } from "vitest";
import { processResponse } from "../lib/seoProcessor.js";

describe("SEO response processing", () => {
  it("adds a working global GA4 queue and the Google Maps identity URL to homepage metadata", async () => {
    const input = new Response(
      "<!doctype html><html><head><title>Old</title><meta name=\"description\" content=\"Old description\"></head><body><div id=\"root\"></div></body></html>",
      { headers: { "Content-Type": "text/html; charset=utf-8" } },
    );

    const response = await processResponse(input, "/");
    const html = await response.text();

    expect(html).toContain("window.gtag=window.gtag||function(){window.dataLayer.push(arguments)}");

    const structuredData = Array.from(
      html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
      (match) => JSON.parse(match[1]),
    );
    const organization = structuredData.find((item) => item["@id"] === "https://mazzgord.com/#organization");

    expect(organization?.sameAs).toContain("https://maps.google.com/maps?cid=13294791233652996408");
  });
});
