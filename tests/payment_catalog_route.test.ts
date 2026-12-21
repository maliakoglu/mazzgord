import { describe, it, expect } from "vitest";
import { handlePaymentRoute } from "../routes/payment.js";
import { handleServicesRoute } from "../routes/services.js";

const pricingRows = [
  { id: 21, document_name: "Diploma", yeminli_price: 550, noter_price: 2250, apostil_price: 2400, has_apostil_variant: 1 },
  { id: 22, document_name: "Pasaport", yeminli_price: 450, noter_price: 2150, apostil_price: 2300, has_apostil_variant: 0 },
];

function adminRequest(path: string, body?: unknown) {
  return new Request(`https://mazzgord.com${path}`, {
    method: body === undefined ? "GET" : "POST",
    headers: { Authorization: "Bearer test-admin", "Content-Type": "application/json", Origin: "https://mazzgord.com" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

function makeEnv() {
  const executed: Array<{ sql: string; values: unknown[] }> = [];
  const env = {
    ADMIN_TOKEN: "test-admin",
    DB: {
      prepare(sql: string) {
        return {
          bind(...values: unknown[]) {
            return {
              first: async () => sql.includes("FROM pricing") ? pricingRows.find(r => r.id === values[0]) || null : { id: 987 },
              run: async () => { executed.push({ sql, values }); return { meta: { changes: 1 } }; },
              all: async () => ({ results: sql.includes("FROM pricing") ? pricingRows : [] }),
            };
          },
          all: async () => ({ results: sql.includes("FROM pricing") ? pricingRows : [] }),
        };
      },
    },
  };
  return { env: env as any, executed };
}

describe("catalog-based payment route", () => {
  it("exposes the public pricing rows as selectable variants", async () => {
    const { env } = makeEnv();
    const response = await handleServicesRoute("/api/admin/payment-catalog", adminRequest("/api/admin/payment-catalog"), env);
    const body = await response!.json();
    expect(body.success).toBe(true);
    expect(body.data).toHaveLength(5);
    expect(body.data.find((row: any) => row.key === "pricing:21:noter").unit_price).toBe(2250);
    expect(body.data.some((row: any) => row.key === "pricing:22:apostil")).toBe(false);
  });

  it("calculates total on the server and persists each line snapshot", async () => {
    const { env, executed } = makeEnv();
    const response = await handlePaymentRoute("/api/payment/create", adminRequest("/api/payment/create", {
      customer_name: "Test User", customer_email: "test@example.com",
      items: [{ item_key: "pricing:21:yeminli", quantity: 2 }, { item_key: "pricing:22:noter", quantity: 1 }],
    }), env);
    const body = await response!.json();
    expect(body.success).toBe(true);
    const paymentInsert = executed.find(entry => entry.sql.includes("INSERT INTO payments"));
    expect(paymentInsert?.values[1]).toBe(3250);
    const lines = executed.filter(entry => entry.sql.includes("INSERT INTO payment_line_items"));
    expect(lines).toHaveLength(2);
    expect(lines[0].values[8]).toBe(2);
    expect(lines[0].values[9]).toBe(1100);
    expect(lines[1].values[9]).toBe(2150);
  });

  it("rejects an apostil variant not offered by the pricing row", async () => {
    const { env, executed } = makeEnv();
    const response = await handlePaymentRoute("/api/payment/create", adminRequest("/api/payment/create", {
      customer_name: "Test User", customer_email: "test@example.com",
      items: [{ item_key: "pricing:22:apostil", quantity: 1 }],
    }), env);
    const body = await response!.json();
    expect(response!.status).toBe(400);
    expect(body.success).toBe(false);
    expect(executed.some(entry => entry.sql.includes("INSERT INTO payments"))).toBe(false);
  });
});
