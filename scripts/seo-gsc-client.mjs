import { createSign } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";

const DEFAULT_GSC_KEYS = [
  process.env.GSC_SERVICE_ACCOUNT_FILE,
  "C:\\Users\\emrea\\Downloads\\Developer_Keys_and_Certs\\pycie-485818-56cf96e72f63.json",
  "C:\\Users\\emrea\\Downloads\\pycie-485818-56cf96e72f63.json",
  "/var/www/pycie-next/data/gsc-service-account.json",
].filter(Boolean);

const TARGET_PROPERTIES = [
  "sc-domain:elegant-invites.com",
  "https://elegant-invites.com/",
  "https://www.elegant-invites.com/",
];
const CANONICAL_SITEMAPS = ["https://elegant-invites.com/sitemap.xml"];
const CANONICAL_SET = new Set(CANONICAL_SITEMAPS);

function b64url(input) {
  return Buffer.from(input).toString("base64url");
}

function signServiceAccountJwt(clientEmail, privateKey) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = b64url(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/webmasters",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const unsigned = `${header}.${payload}`;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned);
  return `${unsigned}.${signer.sign(privateKey, "base64url")}`;
}

async function fetchAccessToken(creds) {
  const assertion = signServiceAccountJwt(creds.client_email, creds.private_key);
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`oauth_failed_${res.status}`);
  const data = await res.json();
  return data.access_token;
}

function isoDaysAgo(days) {
  return new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10);
}

async function isLiveXmlOk(url) {
  try {
    const r = await fetch(url, { method: "GET", signal: AbortSignal.timeout(8_000) });
    if (!r.ok) return false;
    const text = await r.text();
    return text.includes("<urlset") || text.includes("<sitemapindex");
  } catch {
    return false;
  }
}

const NOISE_QUERY_RE = /https?:|\b(jobs?|careers?|vacancy|salary|login|crack|torrent|porn|casino)\b/i;

function isRelevantCtrStriker(q) {
  return q.length >= 6 && q.length <= 58 && !NOISE_QUERY_RE.test(q);
}

export async function runGscTelemetry() {
  const keyPath = DEFAULT_GSC_KEYS.find((p) => existsSync(p));
  if (!keyPath) {
    return { status: "missing_key", propertyFound: false, strikingDistance: [], lowCtrPages: [], ctrStrikers: {}, queryPageRows: [] };
  }

  try {
    const creds = JSON.parse(readFileSync(keyPath, "utf8"));
    const token = await fetchAccessToken(creds);
    const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

    const sitesRes = await fetch("https://www.googleapis.com/webmasters/v3/sites", {
      headers,
      signal: AbortSignal.timeout(10_000),
    });
    const sitesJson = sitesRes.ok ? await sitesRes.json() : { siteEntry: [] };
    const entries = sitesJson.siteEntry ?? [];
    const matched = entries.find((e) => TARGET_PROPERTIES.includes(e.siteUrl));

    if (!matched) {
      return {
        status: "authenticated_awaiting_property",
        authenticatedAs: creds.client_email,
        verifiedPropertiesOnAccount: entries.map((e) => e.siteUrl),
        propertyFound: false,
        actionRequired: `Verify sc-domain:elegant-invites.com in Google Search Console and grant ${creds.client_email} Owner/Full access.`,
        strikingDistance: [],
        lowCtrPages: [],
        ctrStrikers: {},
        queryPageRows: [],
      };
    }

    const encSite = encodeURIComponent(matched.siteUrl);

    const listRes = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encSite}/sitemaps`, {
      headers,
      signal: AbortSignal.timeout(10_000),
    });
    const listJson = listRes.ok ? await listRes.json() : { sitemap: [] };
    const deletedStaleSitemaps = [];
    for (const sm of listJson.sitemap ?? []) {
      if (sm?.path && !CANONICAL_SET.has(sm.path)) {
        const delUrl = `https://www.googleapis.com/webmasters/v3/sites/${encSite}/sitemaps/${encodeURIComponent(sm.path)}`;
        const delRes = await fetch(delUrl, { method: "DELETE", headers, signal: AbortSignal.timeout(10_000) });
        if (delRes.ok) deletedStaleSitemaps.push(sm.path);
      }
    }

    const submittedSitemaps = [];
    for (const targetSm of CANONICAL_SITEMAPS) {
      if (!(await isLiveXmlOk(targetSm))) continue;
      const putUrl = `https://www.googleapis.com/webmasters/v3/sites/${encSite}/sitemaps/${encodeURIComponent(targetSm)}`;
      const putRes = await fetch(putUrl, { method: "PUT", headers, signal: AbortSignal.timeout(10_000) });
      if (putRes.ok) submittedSitemaps.push(targetSm);
    }

    const afterRes = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encSite}/sitemaps`, {
      headers,
      signal: AbortSignal.timeout(10_000),
    });
    const afterJson = afterRes.ok ? await afterRes.json() : { sitemap: [] };
    const activeSitemaps = (afterJson.sitemap ?? []).map((sm) => {
      const web = sm.contents?.find((c) => c.type === "web") ?? sm.contents?.[0];
      return {
        path: sm.path,
        isSitemapsIndex: Boolean(sm.isSitemapsIndex),
        submittedUrls: Number(web?.submitted ?? 0),
        indexedUrls: Number(web?.indexed ?? 0),
        errors: Number(sm.errors ?? 0),
        warnings: Number(sm.warnings ?? 0),
      };
    });

    const saRes = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encSite}/searchAnalytics/query`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        startDate: isoDaysAgo(28),
        endDate: isoDaysAgo(0),
        dataState: "all",
        dimensions: ["query", "page"],
        rowLimit: 1000,
      }),
      signal: AbortSignal.timeout(12_000),
    });
    const saJson = saRes.ok ? await saRes.json() : { rows: [] };
    const rows = saJson.rows ?? [];

    const strikingDistance = rows
      .filter((r) => r.position >= 4 && r.position <= 25 && r.impressions >= 2)
      .sort((a, b) => b.impressions - a.impressions || a.position - b.position)
      .slice(0, 60)
      .map((r) => ({
        query: r.keys[0],
        page: r.keys[1],
        impressions: r.impressions,
        clicks: r.clicks,
        ctr: Number((r.ctr * 100).toFixed(2)),
        position: Number(r.position.toFixed(1)),
      }));

    const lowCtrPages = rows
      .filter((r) => r.position <= 10 && r.impressions >= 5 && r.ctr < 0.03)
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 15)
      .map((r) => ({
        query: r.keys[0],
        page: r.keys[1],
        impressions: r.impressions,
        ctr: Number((r.ctr * 100).toFixed(2)),
        position: Number(r.position.toFixed(1)),
      }));

    const pageAgg = new Map();
    for (const r of rows) {
      const q = r.keys?.[0] ?? "";
      const pageUrl = r.keys?.[1] ?? "";
      if (!q || !pageUrl) continue;
      try {
        const pathname = new URL(pageUrl).pathname || "/";
        const cur = pageAgg.get(pathname) ?? { impressions: 0, clicks: 0, topQuery: "", topImp: 0, topPos: 0 };
        cur.impressions += Number(r.impressions ?? 0);
        cur.clicks += Number(r.clicks ?? 0);
        if (Number(r.impressions ?? 0) > cur.topImp && isRelevantCtrStriker(q)) {
          cur.topImp = Number(r.impressions ?? 0);
          cur.topQuery = q;
          cur.topPos = Number(r.position ?? 0);
        }
        pageAgg.set(pathname, cur);
      } catch {
        // ignore invalid URL
      }
    }

    const ctrStrikers = {};
    for (const [pathname, st] of pageAgg.entries()) {
      const ctrPct = st.impressions > 0 ? (st.clicks / st.impressions) * 100 : 0;
      if (st.topQuery && st.topPos > 0 && st.topPos <= 20 && st.topImp >= 5 && ctrPct < 3.0) {
        ctrStrikers[pathname] = {
          topQuery: st.topQuery,
          impressions: st.impressions,
          clicks: st.clicks,
          ctr: Number(ctrPct.toFixed(2)),
          position: Number(st.topPos.toFixed(1)),
        };
      }
    }

    const queryPageRows = rows.slice(0, 400).map((r) => ({
      query: r.keys?.[0] ?? "",
      page: r.keys?.[1] ?? "",
      impressions: Number(r.impressions ?? 0),
      clicks: Number(r.clicks ?? 0),
      position: Number(r.position ?? 0),
    }));

    return {
      status: "ok",
      authenticatedAs: creds.client_email,
      siteUrl: matched.siteUrl,
      permissionLevel: matched.permissionLevel,
      propertyFound: true,
      deletedStaleSitemaps,
      submittedSitemaps,
      activeSitemaps,
      rowsAnalyzed: rows.length,
      strikingDistance,
      lowCtrPages,
      ctrStrikers,
      queryPageRows,
    };
  } catch (err) {
    return {
      status: "error",
      error: String(err?.message ?? err),
      propertyFound: false,
      strikingDistance: [],
      lowCtrPages: [],
      ctrStrikers: {},
      queryPageRows: [],
    };
  }
}
