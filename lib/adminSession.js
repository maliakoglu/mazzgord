// Kısa ömürlü admin oturum token'ı — HMAC-SHA256 imzalı, varsayılan 8 saat
const enc = new TextEncoder();

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function b64url(bytes) {
  let s = "";
  for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sign(secret, data) {
  const key = await crypto.subtle.importKey(
    "raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return b64url(sig);
}

export async function createAdminSession(env, ttlSeconds = 8 * 3600) {
  if (!env.ADMIN_TOKEN) return null;
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const payload = `admin.${exp}`;
  const sig = await sign(env.ADMIN_TOKEN, payload);
  return `${payload}.${sig}`;
}

export async function verifyAdminSession(env, token) {
  if (!token || !env.ADMIN_TOKEN) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [sub, expStr, sig] = parts;
  if (sub !== "admin") return false;
  const exp = parseInt(expStr, 10);
  if (!Number.isFinite(exp)) return false;
  if (exp < Math.floor(Date.now() / 1000)) return false;
  const expected = await sign(env.ADMIN_TOKEN, `${sub}.${expStr}`);
  return safeEqual(sig, expected);
}
