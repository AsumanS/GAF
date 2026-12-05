import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ORIGIN, LEGACY_PATH, GOOGLE_VERIFICATION_PATH, validGoogleVerification, defaultDist, inspectHtml, parseSitemap, printReport, report, validatePage, validateProjectBuild, validateRobots } from './validate-seo.mjs';

const PERMANENT = new Set([301, 308]);
const REDIRECT = new Set([301, 302, 303, 307, 308]);
const blockedRobots = (value) => /\b(?:noindex|none|nofollow)\b/i.test(value ?? '');

export async function validateLive({ expectedPaths, snapshots = new Map(), origin = ORIGIN, fetcher = fetch, timeout = 12000 }) {
  const result = report();
  if (!expectedPaths?.length) {
    result.errors.push('A validated local build is required for comparison.');
    return result;
  }
  let requests = 0;
  async function request(url, { body = true } = {}) {
    requests++;
    try {
      const response = await fetcher(url, { method: 'GET', redirect: 'manual', signal: AbortSignal.timeout(timeout) });
      const text = body ? await response.text() : '';
      if (!body) await response.body?.cancel();
      return { status: response.status, headers: response.headers, text };
    } catch (error) {
      result.errors.push(`${url}: HTTP request failed (${error.cause?.code ?? error.message})`);
      return null;
    }
  }
  function check(ok, msg) { if (!ok) result.errors.push(msg); }
  function contentType(response, pattern, url) {
    check(pattern.test(response.headers.get('content-type') ?? ''), `${url}: unexpected Content-Type (${response.headers.get('content-type')})`);
  }
  function indexable(response, url) {
    check(!blockedRobots(response.headers.get('x-robots-tag')), `${url}: restrictive X-Robots-Tag`);
  }
  async function direct(url, pattern, body = true) {
    const r = await request(url, { body });
    if (!r) return null;
    check(r.status === 200, `${url}: expected HTTP 200 without redirect, got ${r.status}`);
    if (r.status !== 200) return null;
    contentType(r, pattern, url);
    indexable(r, url);
    return r;
  }
  async function permanentRedirect(from, to) {
    const r = await request(from, { body: false });
    if (!r) return;
    let location;
    try { location = new URL(r.headers.get('location') ?? '', from).href; } catch { location = ''; }
    check(PERMANENT.has(r.status), `${from}: expected permanent HTTP redirect, got ${r.status}`);
    check(location === to && Boolean(r.headers.get('location')), `${from}: expected direct redirect to ${to}, got ${location || '(missing)'}`);
    // The canonical target is independently checked in the direct URL sweep.
  }
  // Ownership verification is not a content page: do not apply indexability or
  // normal HTML metadata rules to the Google payload.
  const verificationUrl = `${origin}${GOOGLE_VERIFICATION_PATH}`;
  const verification = await request(verificationUrl);
  if (verification) {
    check(verification.status === 200, `${verificationUrl}: Google verification expected HTTP 200 without redirect, got ${verification.status}`);
    if (verification.status === 200) {
      check(validGoogleVerification(verification.text), `${verificationUrl}: invalid Google verification content`);
    }
  }
  const sitemap = await direct(`${origin}/sitemap.xml`, /^(?:application|text)\/xml\b/i);
  if (sitemap) {
    const actualPaths = parseSitemap(sitemap.text, result, origin);
    const actual = new Set(actualPaths);
    const expected = new Set(expectedPaths);
    for (const path of expected) check(actual.has(path), `Live sitemap missing build URL: ${path}`);
    for (const path of actual) check(expected.has(path), `Live sitemap contains URL not in local build: ${path}`);
  }
  const robots = await direct(`${origin}/robots.txt`, /^text\/plain\b/i);
  if (robots) validateRobots(robots.text, result, origin);
  const assets = new Set();
  // Limit simultaneous connections to avoid stressing the origin.
  async function batch(items, operation) {
    for (let i = 0; i < items.length; i += 5) await Promise.all(items.slice(i, i + 5).map(operation));
  }
  await batch(expectedPaths, async (path) => {
    const url = `${origin}${path}`;
    if (path.endsWith('.pdf')) { await direct(url, /^application\/pdf\b/i, false); return; }
    const r = await direct(url, /^text\/html\b/i);
    if (!r) return;
    const snapshot = validatePage(r.text, path, result, { origin });
    const local = snapshots.get(path);
    if (local) {
      check(local.title === snapshot.title && local.description === snapshot.description, `${url}: live title/description differs from local build`);
      // Compare JSON-LD values structurally, ignoring key order.
      const normalize = (value) => Array.isArray(value) ? value.map(normalize) : value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map((key) => [key, normalize(value[key])])) : value;
      check(JSON.stringify(normalize(local.schema)) === JSON.stringify(normalize(snapshot.schema)), `${url}: live JSON-LD differs from local build`);
    }
    for (const tag of inspectHtml(r.text)) {
      if (tag.name === 'meta' && ['og:image', 'twitter:image'].includes(tag.attrs.property ?? tag.attrs.name)) assets.add(tag.attrs.content);
    }
    for (const node of snapshot.schema ?? []) {
      if (node['@type'] === 'Organization') { assets.add(node.logo); assets.add(node.image); }
      if (node['@type'] === 'Article' && node.image) assets.add(node.image);
    }
    if (path !== '/') await permanentRedirect(`${url}/`, url);
  });
  await batch([...assets].filter((url) => typeof url === 'string' && url.startsWith(`${origin}/`)), (url) => direct(url, /^image\//i, false));
  const unknown = await request(`${origin}/__gaf_seo_validation_nonexistent__`);
  if (unknown) check(unknown.status === 404, `Unknown URL: expected HTTP 404, got ${unknown.status}`);
  await permanentRedirect(`${origin}${LEGACY_PATH}`, `${origin}/projects/hidden-works`);
  const host = new URL(origin).host;
  await permanentRedirect(`http://${host}/`, `${origin}/`);
  await permanentRedirect(`https://www.${host}/`, `${origin}/`);
  for (const project of ['hidden-works', 'worlds-imagined']) {
    const url = `${origin}/donate?project=${project}`;
    const r = await request(url);
    if (!r) continue;
    check(!REDIRECT.has(r.status), `${url}: unexpected redirect (project attribution may be lost)`);
    check(r.status === 200, `${url}: expected HTTP 200, got ${r.status}`);
    if (r.status === 200) {
      contentType(r, /^text\/html\b/i, url);
      indexable(r, url);
      validatePage(r.text, '/donate', result, { origin });
    }
  }
  result.counts = { expectedUrls: expectedPaths.length, requests, images: assets.size };
  return result;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const build = validateProjectBuild(process.argv[2] ? resolve(process.argv[2]) : defaultDist);
  if (build.result.errors.length) {
    printReport('Local build prerequisite', build.result);
    process.exitCode = 1;
  } else {
    const result = await validateLive({ expectedPaths: build.paths, snapshots: build.snapshots });
    printReport('Live SEO validation', result);
    if (result.errors.length) process.exitCode = 1;
  }
}
