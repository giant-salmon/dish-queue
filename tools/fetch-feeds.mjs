// Snapshot every followed show's feed into feeds.json next to the app.
// Runs on GitHub every few hours, because some podcast hosts (NPR, Spreaker)
// refuse feed requests that come straight from a web page.
// Usage: node tools/fetch-feeds.mjs [app/queue.js] [app/feeds.json]
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const [queuePath = "app/queue.js", outPath = "app/feeds.json"] = process.argv.slice(2);
const ctx = {};
vm.runInNewContext(readFileSync(queuePath, "utf8") + "\n;this.FOLLOW = FOLLOW;", ctx);
const follow = Array.isArray(ctx.FOLLOW) ? ctx.FOLLOW : [];

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0" };
const decode = s => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
  if (e[0] === "#") {
    const n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
    return Number.isFinite(n) ? String.fromCodePoint(n) : m;
  }
  return ENTITIES[e.toLowerCase()] ?? m;
});
const text = raw => {
  const cdata = raw.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
  return (cdata ? cdata[1] : decode(raw)).trim();
};
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const tag = (block, name) => {
  const m = block.match(new RegExp("<" + esc(name) + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + esc(name) + ">", "i"));
  return m ? text(m[1]) : "";
};
const attr = (block, name, a) => {
  const m = block.match(new RegExp("<" + esc(name) + "\\b[^>]*?\\s" + a + "\\s*=\\s*[\"']([^\"']*)[\"']", "i"));
  return m ? decode(m[1]) : "";
};
const seconds = s => {
  if (!s) return 0;
  const parts = String(s).trim().split(":").map(Number);
  return parts.some(Number.isNaN) ? 0 : parts.reduce((acc, p) => acc * 60 + p, 0);
};

async function snapshot(f) {
  const res = await fetch(f.feed, {
    headers: { "User-Agent": "DishQueue/1.0 (personal podcast player feed snapshot)", Accept: "application/rss+xml, application/xml, text/xml, */*" },
    signal: AbortSignal.timeout(30000)
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const xml = await res.text();
  const items = [];
  for (const m of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)) {
    const block = m[1];
    const date = new Date(tag(block, "pubDate"));
    const audio = attr(block, "enclosure", "url");
    if (!audio || Number.isNaN(date.getTime())) continue;
    items.push({ title: tag(block, "title"), date: date.toISOString(), seconds: seconds(tag(block, "itunes:duration")), audio });
  }
  items.sort((a, b) => b.date.localeCompare(a.date));
  return items.slice(0, 15);
}

const out = { updated: new Date().toISOString(), feeds: {} };
await Promise.all(follow.map(async f => {
  try {
    const items = await snapshot(f);
    out.feeds[f.feed] = { show: f.show, items };
    console.log(`${f.show}: ${items.length} episodes, newest ${items[0] ? items[0].date.slice(0, 10) : "-"}`);
  } catch (e) {
    out.feeds[f.feed] = { show: f.show, error: String(e.message || e) };
    console.log(`${f.show}: FAILED ${e.message || e}`);
  }
}));
writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log("wrote " + outPath);
