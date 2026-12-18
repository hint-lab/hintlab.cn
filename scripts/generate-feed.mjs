// Generate public/feed.xml (RSS 2.0) from data/publications.json.
// Runs in prebuild so GitHub Pages deployments keep the feed current.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const siteUrl = 'https://www.hintlab.cn';
const pubs = JSON.parse(fs.readFileSync(path.join(root, 'data', 'publications.json'), 'utf8'));

const escapeXml = (value) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

const dateOf = (pub) => {
  const raw = pub.publishedDate || `${pub.year || ''}-01`;
  const m = String(raw).match(/^(\d{4})(?:-(\d{1,2}))?/);
  if (!m) return null;
  const year = m[1];
  const month = (m[2] || '01').padStart(2, '0');
  const date = new Date(`${year}-${month}-01T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? null : date;
};

const items = pubs
  .map((p) => ({ pub: p, date: dateOf(p) }))
  .sort((a, b) => (b.date?.getTime() || 0) - (a.date?.getTime() || 0))
  .slice(0, 30);

const latest = new Date();

const itemXml = items
  .map(({ pub, date }) => {
    const url = pub.url || pub.doi || `${siteUrl}/publication/`;
    const authors = Array.isArray(pub.authors) ? pub.authors.join(', ') : '';
    const venue = [pub.journal, pub.abbr].filter(Boolean).join(' · ');
    const desc = [authors, venue].filter(Boolean).join(' — ');
    const pubDate = date ? `\n      <pubDate>${date.toUTCString()}</pubDate>` : '';
    return `    <item>
      <title>${escapeXml(pub.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="false">${escapeXml(pub.id || url)}</guid>${pubDate}
      <description>${escapeXml(desc)}</description>
    </item>`;
  })
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>H!NT Lab · Publications</title>
    <link>${siteUrl}/publication/</link>
    <description>Selected papers and conference output from H!NT Lab, Shanghai University.</description>
    <language>zh-cn</language>
    <lastBuildDate>${latest.toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
${itemXml}
  </channel>
</rss>
`;

fs.mkdirSync(path.join(root, 'public'), { recursive: true });
fs.writeFileSync(path.join(root, 'public', 'feed.xml'), xml);
console.log(`generated public/feed.xml with ${items.length} items`);
