import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = process.cwd();
const port = Number(process.env.PORT || 5173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

const headers = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "content-type"
};

createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host}`);

  if (req.method === "OPTIONS") {
    res.writeHead(204, headers);
    res.end();
    return;
  }

  if (url.pathname === "/api/intelligence") {
    const data = await getLiveIntelligence(url.searchParams);
    res.writeHead(200, { ...headers, "content-type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(data));
    return;
  }

  const requestPath = url.pathname === "/" ? "/index.html" : url.pathname;
  const filePath = normalize(join(root, requestPath));

  if (!filePath.startsWith(root)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  try {
    const body = await readFile(filePath);
    res.writeHead(200, { ...headers, "content-type": types[extname(filePath)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404, { ...headers, "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Real estate predictor running at http://127.0.0.1:${port}`);
});

async function getLiveIntelligence(params) {
  const locality = params.get("locality") || "Whitefield";
  const type = params.get("type") || "plot";
  const sources = sourceDefinitions(locality, type);
  const results = await Promise.allSettled(sources.map(fetchSource));
  const sourceResults = results.map((result, index) => {
    if (result.status === "fulfilled") return result.value;
    return {
      name: sources[index].name,
      url: sources[index].url,
      ok: false,
      rates: [],
      error: result.reason?.message || "Fetch failed"
    };
  });
  const rates = sourceResults.flatMap((source) => source.rates);
  const median = rates.length ? medianNumber(rates) : null;
  const news = await fetchNews(locality);

  return {
    locality,
    type,
    fetchedAt: new Date().toISOString(),
    confidence: confidenceFromRates(rates, sourceResults),
    rate: median
      ? {
          median,
          low: Math.min(...rates),
          high: Math.max(...rates),
          samples: rates.length
        }
      : null,
    sources: sourceResults,
    news
  };
}

function sourceDefinitions(locality, type) {
  const slug = locality.toLowerCase().replace(/\s+/g, "-");
  const query = encodeURIComponent(`${locality} Bangalore ${type === "home" ? "home apartment" : "plot land"} price`);
  return [
    {
      name: "Magicbricks",
      type,
      url:
        type === "home"
          ? `https://www.magicbricks.com/property-for-sale/residential-real-estate?keyword=${query}`
          : `https://www.magicbricks.com/residential-plots-land-for-sale-in-${slug}-bangalore-pppfs`
    },
    {
      name: "Housing.com",
      type,
      url: type === "home" ? `https://housing.com/in/buy/bangalore/${slug}` : `https://housing.com/in/buy/bangalore/plot-${slug}`
    },
    {
      name: "99acres",
      type,
      url: `https://www.99acres.com/search/property/buy/bangalore?keyword=${query}`
    }
  ];
}

async function fetchSource(source) {
  const text = await fetchText(source.url, 7000);
  const rates = extractRates(text, source.type);
  return {
    name: source.name,
    url: source.url,
    ok: true,
    rates,
    count: rates.length
  };
}

async function fetchText(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123 Safari/537.36",
        accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
      }
    });
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
    return await response.text();
  } finally {
    clearTimeout(timer);
  }
}

function extractRates(html, type) {
  const text = decodeHtml(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  ).replace(/\s+/g, " ");

  const rates = [];
  const patterns = [
    /(?:Rs\.?|INR|₹)\s*([\d,.]+)\s*(?:\/|per)\s*sq\.?\s*ft/gi,
    /(?:Rs\.?|INR|₹)\s*([\d,.]+)\s*per\s*sqft/gi,
    /([\d,.]+)\s*(?:Rs\.?|INR|₹)\s*(?:\/|per)\s*sq\.?\s*ft/gi
  ];

  const minRate = type === "agriculture" ? 100 : type === "home" ? 1500 : 800;
  for (const pattern of patterns) {
    for (const match of text.matchAll(pattern)) {
      const value = Number(String(match[1]).replace(/,/g, ""));
      if (Number.isFinite(value) && value >= minRate && value <= 100000) {
        rates.push(Math.round(value));
      }
    }
  }

  return [...new Set(rates)].sort((a, b) => a - b);
}

async function fetchNews(locality) {
  const query = encodeURIComponent(`${locality} Bengaluru real estate metro road airport project`);
  try {
    const xml = await fetchText(`https://news.google.com/rss/search?q=${query}&hl=en-IN&gl=IN&ceid=IN:en`, 7000);
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)]
      .slice(0, 4)
      .map((match) => {
        const block = match[1];
        return {
          source: "Google News",
          title: cleanXml(pickTag(block, "title")),
          url: cleanXml(pickTag(block, "link")),
          date: cleanXml(pickTag(block, "pubDate")).slice(0, 16)
        };
      })
      .filter((item) => item.title && item.url);
  } catch {
    return [
      {
        source: "Market watch",
        title: "Live news fetch was blocked or unavailable. Use source links for the latest corridor news.",
        url: `https://news.google.com/search?q=${query}`,
        date: "Fallback"
      }
    ];
  }
}

function pickTag(block, tag) {
  return block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"))?.[1] || "";
}

function cleanXml(value) {
  return decodeHtml(value.replace(/<!\[CDATA\[/g, "").replace(/\]\]>/g, "").trim());
}

function decodeHtml(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function medianNumber(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : Math.round((sorted[middle - 1] + sorted[middle]) / 2);
}

function confidenceFromRates(rates, sources) {
  const okCount = sources.filter((source) => source.ok).length;
  if (rates.length >= 8 && okCount >= 2) return "High live confidence";
  if (rates.length >= 3) return "Medium live confidence";
  if (okCount > 0) return "Source scanned";
  return "Offline";
}
