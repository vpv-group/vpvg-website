// Fetches the newest post on Vincent's Substack and writes it to posts.json, with its cover
// image saved as news-cover.webp, for the "Latest Post" desktop widget. Substack's feed can't be
// read from the browser (no CORS), so the scheduled workflow in .github/workflows/update-posts.yml
// runs this every few hours and commits the files only when they change.
//   node scripts/update-posts.mjs
import { readFile, writeFile } from 'node:fs/promises';

const PUB = 'https://vpvg.substack.com';
const UA = { 'user-agent': 'vpvg-website-latest-post (+https://vpvg.com)' };
const root = new URL('../', import.meta.url);

// The RSS feed is Substack's interface for automated readers (its JSON API refuses GitHub's runners)
const res = await fetch(`${PUB}/feed`, { headers: { ...UA, accept: 'application/rss+xml, application/xml' } });
if (!res.ok) throw new Error(`Substack feed: HTTP ${res.status}`);
const xml = await res.text();
const item = (xml.match(/<item>([\s\S]*?)<\/item>/) || [])[1];
if (!item) throw new Error('Substack feed: no post');
const ent = (t) => t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const tag = (name) => {
  const m = item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  if (!m) return '';
  const v = m[1].trim(), cdata = v.match(/^<!\[CDATA\[([\s\S]*)\]\]>$/);
  return cdata ? cdata[1].trim() : ent(v);
};
const p = {
  title: tag('title'),
  subtitle: tag('description'),
  link: tag('link'),
  date: new Date(tag('pubDate')),
  cover: ent((item.match(/<enclosure[^>]*\burl="([^"]+)"/) || [])[1] || ''),
};
if (!p.title || !p.link) throw new Error('Substack feed: post without a title or link');

const url = new URL(p.link);
if (url.origin !== PUB || !/^\/p\/[\w-]+$/.test(url.pathname)) throw new Error(`Unexpected post URL ${p.link}`);
const slug = url.pathname.slice(3);

const post = {
  title: p.title,
  subtitle: p.subtitle,
  url: url.href,
  date: isNaN(p.date) ? null : p.date.toISOString(),
  image: null,
};

// Cover, cropped square and converted to WebP by Substack's image CDN, then served from vpvg.com
if (p.cover) {
  const img = await fetch(`https://substackcdn.com/image/fetch/w_240,h_240,c_fill,f_webp,q_80/${encodeURIComponent(p.cover)}`, { headers: UA });
  const type = img.headers.get('content-type') || '';
  if (img.ok && type.startsWith('image/')) {
    const buf = Buffer.from(await img.arrayBuffer());
    let old = null;
    try { old = await readFile(new URL('news-cover.webp', root)); } catch (e) {}
    if (!old || !old.equals(buf)) await writeFile(new URL('news-cover.webp', root), buf);
    post.image = `/news-cover.webp?v=${slug.replace(/\W/g, '')}`;
  }
}

const json = JSON.stringify({ latest: post }, null, 2) + '\n';
let prev = '';
try { prev = await readFile(new URL('posts.json', root), 'utf8'); } catch (e) {}
if (json !== prev) { await writeFile(new URL('posts.json', root), json); console.log('Updated:', post.title); }
else console.log('No change:', post.title);
