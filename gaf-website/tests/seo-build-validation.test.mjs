import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { ORIGIN, GOOGLE_VERIFICATION_FILE, GOOGLE_VERIFICATION_PATH, inspectHtml, parseSitemap, report, validateBuild, validatePage, validateRobots } from '../scripts/validate-seo.mjs';
import { validateLive } from '../scripts/validate-live-seo.mjs';

const origin = ORIGIN;
const verificationContent = `google-site-verification: ${GOOGLE_VERIFICATION_FILE}`;
const orgId = `${origin}/#organization`;
const websiteId = `${origin}/#website`;
const articlePath = '/research/articles/example';
const pdfPath = '/documents/transparency/example.pdf';
const image = `${origin}/logo.png`;
const paths = ['/', '/projects/hidden-works', '/donate', articlePath, pdfPath];
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
const xml = (entries = paths) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.map((p) => `<url><loc>${origin}${p}</loc></url>`).join('')}</urlset>`;
function fixture(path, { noindex = false } = {}) {
  const url = `${origin}${path}`;
  const title = 'Title & Test';
  const description = 'A "quoted" description.';
  const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const isArticle = path === articlePath;
  const graph = [
    { '@type': 'Organization', '@id': orgId, url: origin, nonprofitStatus: 'https://schema.org/Nonprofit501c3', logo: image, image },
    ...(path === '/' ? [{ '@type': 'WebSite', '@id': websiteId, url: `${origin}/`, publisher: { '@id': orgId } }] : []),
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, publisher: { '@id': orgId }, isPartOf: { '@id': websiteId }, ...(path !== '/' ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}), ...(isArticle ? { mainEntity: { '@id': `${url}#article` } } : {}) },
    ...(isArticle ? [{ '@type': 'Article', '@id': `${url}#article`, url, description, headline: title, datePublished: '2026-11-09', image, publisher: { '@id': orgId }, mainEntityOfPage: { '@id': `${url}#webpage` } }] : []),
    ...(path !== '/' ? [{ '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: ['/', path].map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p, item: `${origin}${p}` })) }] : []),
  ];
  const meta = (key, value) => `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${escape(value)}">`;
  return `<!doctype html><html><head><title>${escape(title)}</title>${meta('description', description)}${meta('robots', noindex ? 'noindex, nofollow' : 'index, follow')}<link rel="canonical" href="${url}">${meta('og:url', url)}${meta('og:title', title)}${meta('og:description', description)}${meta('og:type', isArticle ? 'article' : 'website')}${meta('og:image', image)}${meta('twitter:title', title)}${meta('twitter:description', description)}${meta('twitter:image', image)}${noindex ? '' : `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`}</head><body><h1>Visible title</h1><!-- <h1>fake</h1> --><script>const x = '<h1>fake</h1>';</script></body></html>`;
}
function withBuild(callback) {
  const dir = mkdtempSync(join(tmpdir(), 'gaf-seo-validator-'));
  const write = (name, text) => { const file = join(dir, name); mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, text); };
  try {
    write('sitemap.xml', xml()); write('robots.txt', robots); write('logo.png', 'image');
    write(GOOGLE_VERIFICATION_FILE, verificationContent);
    for (const path of paths.filter((p) => !p.endsWith('.pdf'))) write(path === '/' ? 'index.html' : `${path.slice(1)}/index.html`, fixture(path));
    write(pdfPath.slice(1), '%PDF-1.7\nfixture');
    write('404.html', fixture('/404', { noindex: true }));
    write('projects/lost-stories/index.html', '<html><head><meta http-equiv="refresh" content="0;url=/projects/hidden-works"></head></html>');
    return callback(dir, write);
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

test('parses expected sitemap and rejects malformed, duplicate, noncanonical and excluded entries', () => {
  const good = report(); assert.deepEqual(parseSitemap(xml(), good), paths); assert.deepEqual(good.errors, []);
  for (const bad of [xml(['/', '/']), xml(['/', '/about/']), xml(['/', '/donate?project=x']), xml(['/', '/404']), xml(['/', '/projects/lost-stories']), xml().replace('<loc>', '<bad>'), xml().replace('http://www.sitemaps.org', 'https://bad.example'), xml().replace('</urlset>', '<url/></urlset>')]) {
    const r = report(); parseSitemap(bad, r); assert.ok(r.errors.length, bad);
  }
});
test('handles HTML entities and ignores markup in comments and scripts', () => {
  const r = report(); const data = validatePage(fixture(articlePath), articlePath, r, { assetExists: () => true });
  assert.deepEqual(r.errors, []); assert.equal(data.title, 'Title & Test'); assert.equal(data.description, 'A "quoted" description.');
  assert.equal(inspectHtml(fixture(articlePath)).filter((tag) => tag.name === 'h1').length, 1);
});
test('detects incorrect canonical, duplicate title, restrictive robots, missing assets and bad schema', () => {
  for (const bad of [fixture('/').replace('rel="canonical"', 'rel="other"'), fixture('/').replace('</title>', '</title><title>Duplicate</title>'), fixture('/').replace('index, follow', 'noindex, nofollow'), fixture('/').replace('application/ld+json', 'text/plain'), fixture('/').replace('"@type":"WebPage"', '"@type":"Other"'), fixture('/').replace('"position":1', '"position":99').replace('"@context":"https://schema.org"', '"@context":"other"')]) {
    const r = report(); validatePage(bad, '/', r); assert.ok(r.errors.length);
  }
  const r = report(); validatePage(fixture('/'), '/', r, { assetExists: () => false }); assert.ok(r.errors.some((e) => e.includes('missing og:image')));
});
test('checks robots and noindex 404 separately', () => {
  const r = report(); validateRobots(robots, r); validatePage(fixture('/404', { noindex: true }), '/404', r, { noindex: true }); assert.deepEqual(r.errors, []);
  validateRobots(robots + 'Disallow: /\n', r); assert.ok(r.errors.length);
});
test('validates complete fixture build including PDF, 404 and legacy redirect', () => withBuild((dir) => {
  const { result, snapshots } = validateBuild(dir); assert.deepEqual(result.errors, []); assert.deepEqual(result.counts, { sitemapUrls: 5, htmlPages: 4, pdfs: 1, articles: 1 }); assert.equal(snapshots.size, 4);
}));
test('detects missing PDFs, unlisted HTML, missing source routes and incorrect redirect target', () => withBuild((dir, write) => {
  rmSync(join(dir, pdfPath.slice(1))); write('orphan/index.html', fixture('/orphan'));
  write('source-pages/extra.astro', '<h1>Extra</h1>');
  write('projects/lost-stories/index.html', '<meta http-equiv="refresh" content="0;url=/wrong">');
  const { result } = validateBuild(dir, { sourcePages: join(dir, 'source-pages') });
  for (const text of ['missing/unreadable PDF', 'generated HTML missing from sitemap', 'source page missing from sitemap', 'incorrect target']) assert.ok(result.errors.some((e) => e.includes(text)), result.errors.join('\n'));
}));
function fakeFetch({ broken = false, verification = 'valid', verificationInSitemap = false } = {}) {
  return async (input, options) => {
    assert.equal(options.redirect, 'manual'); assert.equal(options.method, 'GET');
    const u = new URL(input); const p = u.pathname;
    const redirect = (location, status = 301) => new Response(null, { status, headers: { location } });
    if (u.origin !== origin) return redirect(`${origin}/`);
    if (p === '/projects/lost-stories') return broken ? redirect(`${origin}/wrong`, 302) : redirect(`${origin}/projects/hidden-works`);
    if (p !== '/' && p.endsWith('/')) return redirect(`${origin}${p.slice(0, -1)}`);
    if (p === GOOGLE_VERIFICATION_PATH) {
      if (verification === 'missing') return new Response('not found', { status: 404 });
      if (verification === 'redirect') return redirect(`${origin}/`);
      return new Response(verification === 'invalid' ? '<html>Wrong content</html>' : verificationContent, { headers: { 'content-type': 'text/html' } });
    }
    if (p === '/sitemap.xml') return new Response(xml(verificationInSitemap ? [...paths, GOOGLE_VERIFICATION_PATH] : broken ? paths.slice(0, -1) : paths), { headers: { 'content-type': 'application/xml' } });
    if (p === '/robots.txt') return new Response(robots, { headers: { 'content-type': 'text/plain' } });
    if (p === pdfPath) return new Response('%PDF-1.7', { headers: { 'content-type': 'application/pdf' } });
    if (p === '/logo.png') return new Response('image', { headers: { 'content-type': 'image/png' } });
    if (paths.includes(p)) return new Response(fixture(p), { headers: { 'content-type': 'text/html', ...(broken && p === '/' ? { 'x-robots-tag': 'noindex' } : {}) } });
    return new Response('not found', { status: 404 });
  };
}
test('live validator passes correct status, redirect, canonical, sitemap and asset responses', async () => {
  const result = await validateLive({ expectedPaths: paths, fetcher: fakeFetch() }); assert.deepEqual(result.errors, []); assert.equal(result.counts.expectedUrls, paths.length);
});
test('live validator detects stale sitemap, forbidden indexing, temporary redirect and wrong location', async () => {
  const result = await validateLive({ expectedPaths: paths, fetcher: fakeFetch({ broken: true }) });
  for (const text of ['Live sitemap missing', 'restrictive X-Robots-Tag', 'expected permanent HTTP redirect', 'expected direct redirect']) assert.ok(result.errors.some((e) => e.includes(text)), result.errors.join('\n'));
});
test('live validator rejects stale metadata and handles network failures', async () => {
  const result = await validateLive({ expectedPaths: paths, snapshots: new Map([['/', { title: 'Old', description: 'Old', schema: [] }]]), fetcher: fakeFetch() });
  assert.ok(result.errors.some((e) => e.includes('live title/description differs'))); assert.ok(result.errors.some((e) => e.includes('live JSON-LD differs')));
  const unavailable = await validateLive({ expectedPaths: ['/'], fetcher: async () => { throw new Error('network unavailable'); } }); assert.ok(unavailable.errors.some((e) => e.includes('HTTP request failed')));
});


test('checks source and build Google ownership files without treating them as SEO pages', () => withBuild((dir) => {
  const sourcePublic = mkdtempSync(join(tmpdir(), 'gaf-seo-verification-source-'));
  try {
    const sourceFile = join(sourcePublic, GOOGLE_VERIFICATION_FILE);
    writeFileSync(sourceFile, verificationContent);
    const validate = () => validateBuild(dir, { sourcePublic });
    const valid = validate();
    assert.deepEqual(valid.result.errors, []);
    assert.equal(valid.snapshots.size, paths.length - 1);
    assert.ok(!valid.paths.includes(GOOGLE_VERIFICATION_PATH));
    rmSync(sourceFile);
    assert.ok(validate().result.errors.some((e) => e.includes('public/') && e.includes('missing/unreadable Google verification')));
    writeFileSync(sourceFile, 'wrong');
    assert.ok(validate().result.errors.some((e) => e.includes('public/') && e.includes('invalid Google verification content')));
    writeFileSync(sourceFile, verificationContent + '\n');
    assert.ok(validate().result.errors.some((e) => e.includes('differs between public and dist')));
  } finally { rmSync(sourcePublic, { recursive: true, force: true }); }
}));

test('detects missing or altered build ownership file and excludes only the exact root file', () => withBuild((dir, write) => {
  rmSync(join(dir, GOOGLE_VERIFICATION_FILE));
  assert.ok(validateBuild(dir).result.errors.some((e) => e.includes('dist/') && e.includes('missing/unreadable Google verification')));
  write(GOOGLE_VERIFICATION_FILE, 'incorrect');
  assert.ok(validateBuild(dir).result.errors.some((e) => e.includes('invalid Google verification content')));
  write(GOOGLE_VERIFICATION_FILE, verificationContent);
  write(`nested/${GOOGLE_VERIFICATION_FILE}`, verificationContent);
  assert.ok(validateBuild(dir).result.errors.some((e) => e.includes('/nested/') && e.includes('generated HTML missing from sitemap')));
}));

test('rejects Google verification file and extensionless alias in sitemap', () => {
  for (const path of [GOOGLE_VERIFICATION_PATH, GOOGLE_VERIFICATION_PATH.replace(/\.html$/, '')]) {
    const r = report();
    assert.deepEqual(parseSitemap(xml([...paths, path]), r), paths);
    assert.ok(r.errors.some((e) => e.includes('Google verification file must not be listed')));
  }
});

test('live ownership check rejects missing, redirected or incorrect content and sitemap inclusion', async () => {
  for (const verification of ['missing', 'redirect', 'invalid']) {
    const r = await validateLive({ expectedPaths: paths, fetcher: fakeFetch({ verification }) });
    assert.ok(r.errors.some((e) => e.includes(GOOGLE_VERIFICATION_PATH) && e.includes('Google verification')));
  }
  const r = await validateLive({ expectedPaths: paths, fetcher: fakeFetch({ verificationInSitemap: true }) });
  assert.ok(r.errors.some((e) => e.includes('Google verification file must not be listed')));
});
