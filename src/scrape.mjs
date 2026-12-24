// Firecrawl GrantScope Scraper
// Usage: FIRECRAWL_API_KEY=fc-... node src/scrape.mjs https://example.com/grants
// Without a key it runs in demo mode with sample grant pages, so anyone can test it free.
const url = process.argv[2] || "https://grantscope-live.vercel.app";
const key = process.env.FIRECRAWL_API_KEY;

export function extractGrant(markdown, sourceUrl) {
  const text = markdown.replace(/\s+/g, " ").trim();
  const amount = text.match(/\$\s?[\d,]+(?:\.\d+)?\s?(?:k|K|million|M)?/)?.[0] || "Not stated";
  const deadline = text.match(/(?:deadline|closes|closing)[^.;]{0,60}/i)?.[0] || "No fixed date stated";
  const title = (markdown.match(/^#\s+(.+)$/m)?.[1] || text.slice(0, 80)).trim();
  return { title, amount, deadline, sourceUrl, summary: text.slice(0, 280) };
}

async function scrapeWithFirecrawl(target) {
  const res = await fetch("https://api.firecrawl.dev/v1/scrape", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({ url: target, formats: ["markdown"] })
  });
  if (!res.ok) throw new Error(`Firecrawl ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data.data?.markdown || data.markdown || "";
}

const demo = `# Base Builder Grants\nBuilders can apply for up to $5,000. Deadline: rolling, next cohort announced on the official page. GrantScope tracks Base and Ethereum grant programs with deadlines, amounts and application links.`;

const markdown = key ? await scrapeWithFirecrawl(url) : demo;
console.log(JSON.stringify({ mode: key ? "firecrawl-live" : "demo-no-key", ...extractGrant(markdown, url) }, null, 2));
