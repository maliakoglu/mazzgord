import { describe, expect, it } from "vitest";
import worker from "../worker.js";

async function getSitemap(path: string) {
  const response = await worker.fetch(new Request(`https://mazzgord.com${path}`), {} as never);
  return { response, xml: await response.text() };
}

describe("sitemaps", () => {
  it("lists canonical static pages without invented modification dates", async () => {
    const { response, xml } = await getSitemap("/sitemap-pages.xml");

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toContain("application/xml");
    expect(xml).toContain("<loc>https://mazzgord.com/</loc>");
    expect(xml).toContain("<loc>https://mazzgord.com/denizli-yeminli-tercume</loc>");
    expect(xml.match(/<url>/g)).toHaveLength(28);
    expect(xml).not.toMatch(/<(lastmod|changefreq|priority)>/);
  });

  it("lists blog URLs without using publication dates as modification dates", async () => {
    const { response, xml } = await getSitemap("/sitemap-blog.xml");

    expect(response.status).toBe(200);
    expect(xml).toContain("/blog/yeminli-tercume-fiyatlari-2026");
    expect(xml.match(/<url>/g).length).toBeGreaterThan(0);
    expect(xml).not.toMatch(/<(lastmod|changefreq|priority)>/);
  });
});
