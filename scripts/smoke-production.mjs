const base = process.env.SITE_URL ?? "https://mazzgord.com";
const routes = ["/", "/en"];

function fail(message) {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
}

async function checkRoute(path) {
  const url = new URL(path, base);
  const response = await fetch(url, { redirect: "follow", cache: "no-store" });
  const html = await response.text();
  if (response.status !== 200) fail(`${url} returned HTTP ${response.status}`);
  if (!response.headers.get("content-type")?.includes("text/html")) fail(`${url} did not return HTML`);
  if (!response.headers.get("strict-transport-security")?.includes("max-age=31536000")) fail(`${url} is missing expected HSTS`);
  if (response.headers.get("x-content-type-options") !== "nosniff") fail(`${url} is missing X-Content-Type-Options: nosniff`);
  if (response.headers.get("x-frame-options") !== "DENY") fail(`${url} is missing X-Frame-Options: DENY`);

  const csp = response.headers.get("content-security-policy") ?? "";
  const scriptSrc = csp.split(";").map((part) => part.trim()).find((part) => part.startsWith("script-src")) ?? "";
  const nonceMatch = scriptSrc.match(/'nonce-([^']+)'/);
  if (!nonceMatch) fail(`${url} CSP script-src is missing a nonce`);
  if (scriptSrc.includes("'unsafe-inline'")) fail(`${url} CSP script-src still allows unsafe-inline`);
  if (response.headers.get("cache-control")?.includes("no-store") !== true) fail(`${url} nonce-bearing HTML is cacheable`);
  const nonce = nonceMatch?.[1];
  const scriptTags = [...html.matchAll(/<script\b([^>]*)>/gi)];
  for (const [index, match] of scriptTags.entries()) {
    // External scripts are authorized by their CSP source (for example 'self'); the
    // per-response nonce is required for inline script blocks only.
    if (/\bsrc\s*=\s*["'][^"']+["']/i.test(match[1])) continue;
    const tagNonce = match[1].match(/\bnonce\s*=\s*["']([^"']+)["']/i)?.[1];
    if (nonce && tagNonce !== nonce) fail(`${url} script tag ${index + 1} nonce does not match the CSP`);
  }
  if (scriptTags.length === 0) fail(`${url} returned no script tags to validate`);

  const second = await fetch(url, { redirect: "follow", cache: "no-store" });
  const secondCsp = second.headers.get("content-security-policy") ?? "";
  const secondNonce = secondCsp.split(";").map((part) => part.trim()).find((part) => part.startsWith("script-src"))?.match(/'nonce-([^']+)'/)?.[1];
  if (nonce && secondNonce && nonce === secondNonce) fail(`${url} reused a CSP nonce across responses`);

  if (process.exitCode !== 1) console.log(`PASS: ${url} (HTTP 200, security headers, CSP nonce, no-store)`);
}

for (const route of routes) {
  try {
    await checkRoute(route);
  } catch (error) {
    fail(`${new URL(route, base)} request error: ${error instanceof Error ? error.message : String(error)}`);
  }
}

if (process.exitCode === 1) process.exit(1);
