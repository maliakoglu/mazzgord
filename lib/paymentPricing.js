export function buildPricingCatalogRows(rows) {
  const catalog = [];
  for (const row of rows || []) {
    catalog.push({ key:`pricing:${row.id}:yeminli`, sku:`PRICE-${row.id}-YEMINLI`, name:`${row.document_name} — Yeminli Tercüme`, unit:"belge", unit_price:Number(row.yeminli_price), kind:"pricing", price_source:"pricing" });
    catalog.push({ key:`pricing:${row.id}:noter`, sku:`PRICE-${row.id}-NOTER`, name:`${row.document_name} — Noter ile toplam`, unit:"belge", unit_price:Number(row.noter_price), kind:"pricing", price_source:"pricing" });
    if (Number(row.has_apostil_variant) === 1) catalog.push({ key:`pricing:${row.id}:apostil`, sku:`PRICE-${row.id}-APOSTIL`, name:`${row.document_name} — Apostil ile toplam`, unit:"belge", unit_price:Number(row.apostil_price), kind:"pricing", price_source:"pricing" });
  }
  return catalog;
}

export function buildPricingLineItem(row, variant, quantity) {
  if (!row || !["yeminli", "noter", "apostil"].includes(variant)) throw new Error("Geçersiz fiyat türü");
  if (variant === "apostil" && Number(row.has_apostil_variant) !== 1) throw new Error("Bu belge için apostil seçeneği yok");
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) throw new Error("Geçersiz miktar");
  const field = variant === "yeminli" ? "yeminli_price" : variant === "noter" ? "noter_price" : "apostil_price";
  const unitCents = Math.round(Number(row[field]) * 100);
  const lineCents = unitCents * quantity;
  if (!Number.isSafeInteger(unitCents) || unitCents < 1 || !Number.isSafeInteger(lineCents)) throw new Error("Geçersiz fiyat");
  const label = variant === "yeminli" ? "Yeminli Tercüme" : variant === "noter" ? "Noter ile toplam" : "Apostil ile toplam";
  return { service_id:null, pricing_id:row.id, pricing_variant:variant, sku:`PRICE-${row.id}-${variant.toUpperCase()}`, name:`${row.document_name} — ${label}`, unit:"belge", unit_price:unitCents/100, quantity, line_total:lineCents/100, line_cents:lineCents };
}

export function sumLineItemCents(lines) {
  return (lines || []).reduce((sum, line) => {
    const cents = line.line_cents ?? Math.round(Number(line.line_total) * 100);
    if (!Number.isSafeInteger(cents) || cents < 1 || !Number.isSafeInteger(sum + cents)) throw new Error("Geçersiz ödeme toplamı");
    return sum + cents;
  }, 0);
}
