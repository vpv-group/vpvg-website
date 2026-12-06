// Fetches the newest post on Vincent's Substack and writes it to posts.json, with its cover
// image saved as news-cover.webp, for the "Latest Post" desktop widget. Substack's feed can't be
// read from the browser (no CORS), so the scheduled workflow in .github/workflows/update-posts.yml
// runs this every few hours and commits the files only when they change.
//   node scripts/update-posts.mjs
import { readFile, writeFile } from 'node:fs/promises';

const PUB = 'https://vpvg.substack.com';
const UA = { 'user-agent': 'vpvg-website-latest-post (+https://vpvg.com)' };
const root = new URL('../', import.meta.url);

const res = await fetch(`${PUB}/api/v1/archive?sort=new&limit=1`, { headers: UA });
if (!res.ok) throw new Error(`Substack archive: HTTP ${res.status}`);
const data = await res.json();
const p = (Array.isArray(data) ? data : data.posts || [])[0];
if (!p || !p.title || !p.canonical_url) throw new Error('Substack archive: no post');

const url = new URL(p.canonical_url);
if (url.origin !== PUB || !/^\/p\/[\w-]+$/.test(url.pathname)) throw new Error(`Unexpected post URL ${p.canonical_url}`);

const post = {
  title: String(p.title).trim(),
  subtitle: String(p.subtitle || p.description || '').trim(),
  url: url.href,
  date: p.post_date,
  paid: p.audience === 'only_paid',
  image: null,
};

// Cover, cropped square and converted to WebP by Substack's image CDN, then served from vpvg.com
if (p.cover_image) {
  const img = await fetch(`https://substackcdn.com/image/fetch/w_240,h_240,c_fill,f_webp,q_80/${encodeURIComponent(p.cover_image)}`, { headers: UA });
  const type = img.headers.get('content-type') || '';
  if (img.ok && type.startsWith('image/')) {
    const buf = Buffer.from(await img.arrayBuffer());
    let old = null;
    try { old = await readFile(new URL('news-cover.webp', root)); } catch (e) {}
    if (!old || !old.equals(buf)) await writeFile(new URL('news-cover.webp', root), buf);
    post.image = `/news-cover.webp?v=${p.id}`;
  }
}

const json = JSON.stringify({ latest: post }, null, 2) + '\n';
let prev = '';
try { prev = await readFile(new URL('posts.json', root), 'utf8'); } catch (e) {}
if (json !== prev) { await writeFile(new URL('posts.json', root), json); console.log('Updated:', post.title); }
else console.log('No change:', post.title);
