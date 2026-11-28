import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { origin, publicPaths, render } from '../dist-ssr/entry-server.js';

const output = resolve('dist');
const template = await readFile(resolve(output, 'index.html'), 'utf8');
const manifest = JSON.parse(await readFile(resolve(output, '.vite', 'manifest.json'), 'utf8'));
const caseScript = manifest['src/pages/Case.jsx'].file;
// Netlify matches header rules by URL, including requests that return 404.
// Generate exact paths from Vite's fingerprinted output instead of a wildcard.
const versionedAssets = [...new Set(Object.values(manifest).flatMap(({ file, css = [], assets = [] }) =>
  [file, ...css, ...assets].filter(path => path.startsWith('assets/'))
))].sort();
await writeFile(resolve(output, '_headers'), versionedAssets.map(path =>
  '/' + path + '\n  Cache-Control: public, max-age=31536000, immutable\n'
).join('\n'));
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

function head({ route, meta, alternates, structured }) {
  const a = escape;
  const image = origin + meta.image;
  const canonical = route.kind === 'missing' ? '<meta name="robots" content="noindex" />' : [
    '<link rel="canonical" href="' + a(meta.canonical) + '" />',
    ...[...alternates, ['x-default', alternates[0][1]]].map(([lang, url]) =>
      '<link rel="alternate" hreflang="' + lang + '" href="' + a(url) + '" />'),
  ].join('\n');
  const social = {
    'og:type': 'website', 'og:site_name': 'Santiago Lehnert · Índice Vivo',
    'og:locale': route.lang === 'es' ? 'es_AR' : 'en_US',
    'og:title': meta.title, 'og:description': meta.description,
    'og:image': image, 'og:image:alt': meta.title,
    'og:image:width': 1200, 'og:image:height': 630,
    ...(route.kind !== 'missing' && { 'og:url': meta.canonical }),
  };
  const twitter = {
    'twitter:card': 'summary_large_image', 'twitter:title': meta.title,
    'twitter:description': meta.description, 'twitter:image': image, 'twitter:image:alt': meta.title,
  };
  const tag = (key, name, value) => '<meta ' + key + '="' + name + '" content="' + a(value) + '" />';
  return [
    tag('name', 'description', meta.description), canonical,
    route.kind === 'case' ? '<link rel="modulepreload" href="/' + a(caseScript) + '" />' : '',
    ...Object.entries(social).map(([name, value]) => tag('property', name, value)),
    ...Object.entries(twitter).map(([name, value]) => tag('name', name, value)),
    structured ? '<script type="application/ld+json">' + JSON.stringify(structured).replaceAll('<', '\\u003c') + '</script>' : '',
  ].join('\n    ');
}

for (const path of ['/', ...publicPaths, '/404.html', '/es/404/', '/en/404/']) {
  const page = render(path);
  const file = resolve(output, '.' + (path.endsWith('/') ? path + 'index.html' : path));
  const html = template
    .replace('<html lang="es">', '<html lang="' + page.route.lang + '">')
    .replace(/<title>.*?<\/title>/, () => '<title>' + escape(page.meta.title) + '</title>')
    .replace('<!--route-meta-->', () => head(page))
    .replace('<!--page-->', () => page.main);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

const urls = publicPaths.map(path => '  <url><loc>' + origin + path + '</loc></url>');
await writeFile(resolve(output, 'sitemap.xml'), [
  '<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls, '</urlset>', '',
].join('\n'));
await writeFile(resolve(output, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
console.log('Prerendered ' + publicPaths.length + ' canonical pages, root and localized 404 pages.');
