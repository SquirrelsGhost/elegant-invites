const HOST = "elegant-invites.com";
const ORIGIN = `https://${HOST}`;
const KEY = "e1a8c4f2b9d70536a4e8c2f1b7d9043e";
const KEY_LOCATION = `${ORIGIN}/elegant-invites-indexnow-key.txt`;

export async function pingIndexNow() {
  let urls = [`${ORIGIN}/`, `${ORIGIN}/templates`, `${ORIGIN}/blog`, `${ORIGIN}/pricing`];
  try {
    const smRes = await fetch(`${ORIGIN}/sitemap.xml`, { signal: AbortSignal.timeout(8_000) });
    if (smRes.ok) {
      const xml = await smRes.text();
      const parsed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter(Boolean);
      if (parsed.length > 0) urls = [...new Set(parsed)].slice(0, 500);
    }
  } catch {
    // fall back to core urls
  }

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: urls,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  return {
    status: `http_${res.status}`,
    httpStatus: res.status,
    submittedCount: urls.length,
  };
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, "/")}` || process.argv[1]?.endsWith("seo-ping.mjs")) {
  const result = await pingIndexNow();
  console.log(JSON.stringify(result, null, 2));
  if (result.httpStatus < 200 || result.httpStatus >= 300) process.exit(1);
}
