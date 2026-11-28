import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { archive, archivePath, casePath, cv, featured, labels, origin, projects, publicPaths, routeFor, routePath, sectionIds } from '../src/content/site.js';
import cases from '../src/content/cases.json' with { type: 'json' };

async function page(path) {
  return readFile(new URL('../dist' + path + (path.endsWith('/') ? 'index.html' : ''), import.meta.url), 'utf8');
}

test('preserves the former nine projects and publishes Jineteando', () => {
  assert.deepEqual(new Set(projects.map(project => project.id)), new Set([
    'jineteando', 'decision-lab', 'rutabase', 'devise', 'fitbox', 'smash', 'grid', 'roma', 'figueroa', 'privacy',
  ]));
  assert.equal(archive.filter(project => project.featured).length, 1);
  for (const project of projects) {
    assert.match(project.live, /^https:/);
    assert.ok(project.repo);
  }
});

test('publishes independent ES/EN routes and reciprocal alternates', async () => {
  for (const path of publicPaths) {
    const route = routeFor(path);
    const html = await page(path);
    assert.ok(html.includes('<html lang="' + route.lang + '">'), path);
    assert.ok(html.includes('rel="canonical" href="' + origin + path + '"'), path);
    assert.ok(html.includes('hreflang="es" href="' + origin + routePath(route, 'es') + '"'), path);
    assert.ok(html.includes('hreflang="en" href="' + origin + routePath(route, 'en') + '"'), path);
    assert.match(html, /property="og:image" content="https:\/\/[^"]+\/social\/[^"]+\.jpg"/);
    assert.match(html, /name="twitter:card" content="summary_large_image"/);
    assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, path);
  }
});

test('home exposes the complete portfolio and profile precedes project evidence in both languages', async () => {
  for (const lang of ['es', 'en']) {
    const html = await page('/' + lang + '/');
    for (const project of projects) assert.ok(html.includes(project.name), project.name);
    const anchors = ['about','projects','archive','skills','contact'].map(id => html.indexOf('id="' + id + '"'));
    assert.ok(anchors.every((at, i) => at >= 0 && (!i || at > anchors[i - 1])));
    assert.ok(html.includes(labels[lang].studies));
    assert.ok(html.includes(cv));
    assert.equal([...html.matchAll(/<video/g)].length, 0);
    for (const item of archive) assert.ok(html.includes(item.live));
    assert.ok((await page(archivePath(lang))).includes('Devise Latam'));
  }
});

test('all cases expose six chapters, commit links, evidence controls and next case', async () => {
  for (const lang of ['es','en']) for (const entry of featured) {
    const html = await page(casePath(lang, entry));
    for (const id of sectionIds) assert.ok(html.includes('id="' + id + '"'), id);
    assert.ok(html.includes(cases[entry.id].technical.source), entry.id);
    assert.match(cases[entry.id].technical.source, /\/blob\/[0-9a-f]{40}\/.+#L\d+-L\d+$/);
    assert.ok(html.includes('aria-controls="case-view-system"'));
    assert.ok(html.includes('id="next-case"'));
    assert.match(html, /rel="modulepreload" href="\/assets\/Case-[^"]+\.js"/);
  }
});

test('HTML asset, local link and fragment targets exist in the distribution', async () => {
  for (const path of ['/', ...publicPaths, '/404.html', '/en/404/']) {
    const html = await page(path);
    const assets = [...html.matchAll(/(?:href|src)="(\/(?!\/)[^"?#]*)/g)].map(match => match[1]);
    const srcsets = [...html.matchAll(/srcSet="([^"]+)"/gi)].flatMap(match => match[1].split(', ').map(entry => entry.split(' ')[0]));
    for (const asset of new Set([...assets, ...srcsets])) await access(new URL('../dist' + asset + (asset.endsWith('/') ? 'index.html' : ''), import.meta.url));
    const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map(match => match[1]);
    for (const anchor of anchors) assert.ok(html.includes('id="' + anchor + '"'), path + '#' + anchor);
  }
});

test('sitemap, robots, favicon and unchanged CV are actual assets', async () => {
  const xml = await page('/sitemap.xml');
  assert.equal([...xml.matchAll(/<loc>/g)].length, 10);
  for (const path of publicPaths) assert.ok(xml.includes(origin + path));
  assert.match(await page('/robots.txt'), /Sitemap: https:\/\/.+\/sitemap\.xml/);
  assert.match(await page('/favicon.svg'), /^<svg/);
  const pdf = await readFile(new URL('../dist' + cv, import.meta.url));
  assert.equal(pdf.subarray(0,5).toString(), '%PDF-');
  assert.deepEqual(pdf, await readFile(new URL('../public' + cv, import.meta.url)));
  for (const lang of ['es','en']) {
    const missing = await page('/' + lang + '/404/');
    assert.ok(missing.includes(labels[lang].missing));
    assert.ok(missing.includes('content="noindex"'));
  }
});

test('prerendered mobile navigation is native and React-only controls await hydration', async () => {
  for (const lang of ['es', 'en']) {
    const home = await page('/' + lang + '/');
    assert.match(home, /<details class="menu-disclosure"><summary[^>]+aria-controls="mobile-navigation"[\s\S]+?<nav id="mobile-navigation"/);
    assert.equal([...home.matchAll(/<button[^>]+disabled=""[^>]+aria-pressed=/g)].length, 3);
    assert.match(home, /<button[^>]+class="text-button copy-button" disabled=""/);
    assert.ok(home.includes('href="#projects"'));
    assert.ok(home.includes('href="' + cv + '"'));
    for (const project of featured) {
      const html = await page(casePath(lang, project));
      for (const view of ['interface', 'system']) {
        assert.match(html, new RegExp('<button[^>]+disabled=""[^>]+aria-controls="case-view-' + view + '"'));
      }
      assert.match(html, /<button class="button outline" type="button" disabled=""/);
      assert.ok(html.includes(project.live));
    }
  }
});

test('immutable caching is limited to exact URLs of generated Vite assets', async () => {
  const headers = await page('/_headers');
  const paths = headers.trim().split('\n\n').map(rule => {
    const match = rule.match(/^(\/assets\/[\w.-]+-[\w-]{8}\.[\w.]+)\n {2}Cache-Control: public, max-age=31536000, immutable$/);
    assert.ok(match, 'Expected an exact fingerprinted asset path: ' + rule);
    return match[1];
  });
  assert.equal(new Set(paths).size, paths.length);
  assert.ok(paths.some(path => path.endsWith('.css')));
  assert.ok(paths.some(path => path.endsWith('.js')));
  assert.ok(paths.some(path => path.endsWith('.webp')));
  await Promise.all(paths.map(path => page(path)));
});

test('published pages use decorative SVGs hidden from assistive technology instead of emoji glyphs', async () => {
  const glyph = /\p{Extended_Pictographic}|\p{Regional_Indicator}|\p{Emoji_Modifier}|\uFE0E|\uFE0F|\u20E3|\u200D|[\u00D7\u2212]/u;
  for (const path of ['/', ...publicPaths, '/404.html', '/es/404/', '/en/404/']) {
    const html = await page(path);
    assert.doesNotMatch(html, glyph, path);
    const icons = [...html.matchAll(/<svg class="ui-icon"[^>]*>/g)];
    assert.ok(icons.length > 0, path);
    for (const [icon] of icons) {
      assert.match(icon, /stroke="currentColor"/);
      assert.match(icon, /aria-hidden="true"/);
      assert.match(icon, /focusable="false"/);
    }
  }
});
