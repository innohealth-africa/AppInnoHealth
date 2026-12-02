// Health news for the blog's "From trusted health sources" section.
//
// Reads the public RSS feeds below and returns only the headline, date and a
// link back to each publisher's own page. No article text is copied.
// Netlify's CDN keeps the answer for 3 hours, so this runs only a few times a
// day no matter how many people open the blog. No deploys are involved.
//
// The site calls it at /.netlify/functions/news

export type NewsItem = { source: string; title: string; url: string; published: string };

export const FEEDS = [
  { source: "WHO", url: "https://www.who.int/rss-feeds/news-english.xml" },
  { source: "WHO Africa", url: "https://www.afro.who.int/rss/featured-news.xml" },
  { source: "Nigeria Health Watch", url: "https://nigeriahealthwatch.com/feed/" },
];

const PER_SOURCE = 4;
const TOTAL = 12;
const MAX_AGE_DAYS = 60;

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

export function decode(s: string) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .replace(/\s+/g, " ")
    .trim();
}

const tag = (block: string, name: string) => {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i"));
  return m ? decode(m[1]) : "";
};

// WHO puts the real date in the link (…/news/item/27-08-2020-…) and its pubDate
// is sometimes wrong, so prefer the link date when there is one.
function dateOf(link: string, pubDate: string) {
  const m = link.match(/\/(\d{2})-(\d{2})-(\d{4})-/);
  if (m) return new Date(`${m[3]}-${m[2]}-${m[1]}T12:00:00Z`);
  return new Date(pubDate.replace(/ Z$/, " GMT"));
}

// A light check to skip the occasional French item in regional feeds
const looksFrench = (t: string) => /\b(de la|des|pour|dans|santé|avec|une|les)\b/i.test(t);

export function parseFeed(xml: string, source: string, now = Date.now()): NewsItem[] {
  const seen = new Set<string>();
  const items: NewsItem[] = [];
  for (const m of xml.matchAll(/<item\b[\s\S]*?<\/item>/gi)) {
    const block = m[0];
    const title = tag(block, "title");
    const url = tag(block, "link") || tag(block, "guid");
    if (!title || !/^https:\/\//.test(url) || seen.has(url) || looksFrench(title)) continue;
    const d = dateOf(url, tag(block, "pubDate"));
    if (Number.isNaN(d.getTime())) continue;
    const ageDays = (now - d.getTime()) / 86_400_000;
    if (ageDays > MAX_AGE_DAYS || ageDays < -2) continue;
    seen.add(url);
    items.push({ source, title, url, published: d.toISOString() });
  }
  return items.sort((a, b) => b.published.localeCompare(a.published)).slice(0, PER_SOURCE);
}

// Newest first. Each source gives at most PER_SOURCE items, so one busy feed can't fill the list
export function merge(lists: NewsItem[][]): NewsItem[] {
  const all = lists.flat().sort((a, b) => b.published.localeCompare(a.published));
  return all.slice(0, TOTAL);
}

async function fetchFeed(url: string) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        "User-Agent": "InnoHealthAfrica/1.0 (+https://innohealthafrica.org)",
        Accept: "application/rss+xml, application/xml, text/xml",
      },
    });
    if (!res.ok) throw new Error(`${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(t);
  }
}

export default async () => {
  const results = await Promise.allSettled(FEEDS.map((f) => fetchFeed(f.url).then((xml) => parseFeed(xml, f.source))));
  const lists = results.map((r) => (r.status === "fulfilled" ? r.value : []));
  const items = merge(lists);
  const ok = results.filter((r) => r.status === "fulfilled").length;

  return new Response(JSON.stringify({ updated: new Date().toISOString(), items }), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      // Browsers always ask again; Netlify's CDN answers from its cache for 3 hours.
      // If every feed failed, cache only briefly so it tries again soon.
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Netlify-CDN-Cache-Control": ok
        ? "public, durable, s-maxage=10800, stale-while-revalidate=86400"
        : "public, durable, s-maxage=300",
    },
  });
};
