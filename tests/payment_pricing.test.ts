import { describe, it, expect } from "vitest";
import { buildPricingCatalogRows, buildPricingLineItem, sumLineItemCents } from "../lib/paymentPricing.js";

const sample = { id: 7, document_name: "Diploma", yeminli_price: 550, noter_price: 2250, apostil_price: 2400, has_apostil_variant: 1 };

describe("public pricing catalog", () => {
  it("creates payment choices for all pricing rows, including only available apostil variants", () => {
    const rows = Array.from({length:63}, (_, i) => ({...sample, id:i+1, has_apostil_variant:i%2}));
    const catalog = buildPricingCatalogRows(rows);
    expect(catalog).toHaveLength(63 * 2 + 31);
    expect(catalog.find(x => x.key === "pricing:1:noter")?.unit_price).toBe(2250);
    expect(catalog.some(x => x.key === "pricing:2:apostil")).toBe(true);
    expect(catalog.some(x => x.key === "pricing:1:apostil")).toBe(false);
  });

  it("uses live public prices and calculates multiple item quantities in kuruş", () => {
    const a = buildPricingLineItem(sample, "yeminli", 2);
    const b = buildPricingLineItem(sample, "noter", 1);
    expect(a.line_total).toBe(1100);
    expect(sumLineItemCents([a,b])).toBe(335000);
  });

  it("rejects apostille where the public pricing row does not offer it", () => {
    expect(() => buildPricingLineItem({...sample,has_apostil_variant:0}, "apostil", 1)).toThrow();
  });

  it("rejects invalid quantities and invalid/unsafe totals", () => {
    expect(() => buildPricingLineItem(sample, "yeminli", 0)).toThrow();
    expect(() => buildPricingLineItem(sample, "yeminli", 1.5)).toThrow();
    expect(() => sumLineItemCents([{line_cents:Number.MAX_SAFE_INTEGER},{line_cents:1}])).toThrow();
  });
});
