// Writes the full page content into dist/index.html, so search engines and slow
// phones get the text before JavaScript loads. Also writes the sitemap.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { business, render, structuredData } from '../.ssr/entry-server.js';

const dist = new URL('../dist/', import.meta.url);
const file = new URL('index.html', dist);
let html = await readFile(file, 'utf8');

function replaceOnce(pattern, value, name) {
  if (!pattern.test(html)) throw new Error(`Missing ${name} in dist/index.html`);
  html = html.replace(pattern, () => value);
}

const jsonLd = JSON.stringify(structuredData()).replace(/</g, '\\u003c');
replaceOnce(/<div id="root"><!--app--><\/div>/, `<div id="root">${render()}</div>`, 'root');
replaceOnce(/<!--structured-data-->/, `<script type="application/ld+json">${jsonLd}</script>`, 'structured-data marker');
await writeFile(file, html);

await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${business.url}</loc></url>
</urlset>
`);
await rm(new URL('../.ssr', import.meta.url), { recursive: true, force: true });
console.log('Prerendered index.html and wrote sitemap.xml');
