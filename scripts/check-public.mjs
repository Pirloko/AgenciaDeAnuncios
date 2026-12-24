// Con npm run start activo, ejecutar node scripts/check-public.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const base = process.env.TEST_URL || "http://127.0.0.1:3000";
const sitemap = readFileSync(
  new URL("../public/sitemap.xml", import.meta.url),
  "utf8",
);
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(m[1]),
);
assert(
  urls.length && new Set(urls.map((u) => u.pathname)).size === urls.length,
);
for (const url of urls) {
  const res = await fetch(new URL(url.pathname, base), { redirect: "manual" });
  assert.equal(res.status, 200, url.pathname);
  const html = await res.text();
  assert.equal(html.match(/<h1\b/g)?.length, 1, url.pathname);
  assert(
    html.includes('rel="canonical" href="' + url.href.replace(/\/$/, "") + '"'),
    url.pathname,
  );
  assert(!/<meta name="robots" content="[^"]*noindex/.test(html), url.pathname);
  if (url.pathname === "/")
    assert.equal(html.match(/class="pe-row"/g)?.length, 7);
  if (url.pathname === "/skokka-valores")
    assert.match(html, /<table[\s\S]*?\$[0-9.]+[\s\S]*?<\/table>/);
}
console.log(urls.length, "páginas públicas verificadas");
