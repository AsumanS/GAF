import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ORIGIN = 'https://goldenarchivefoundation.org';
export const LEGACY_PATH = '/projects/lost-stories';
export const GOOGLE_VERIFICATION_FILE = 'google7b879815e1d2f851.html';
export const GOOGLE_VERIFICATION_PATH = `/${GOOGLE_VERIFICATION_FILE}`;
const GOOGLE_VERIFICATION_ROUTE = GOOGLE_VERIFICATION_PATH.replace(/\.html$/, '');
const GOOGLE_VERIFICATION_CONTENT = `google-site-verification: ${GOOGLE_VERIFICATION_FILE}`;

export function validGoogleVerification(content) {
  // Accept the original Google payload with or without a single final newline.
  return [GOOGLE_VERIFICATION_CONTENT, `${GOOGLE_VERIFICATION_CONTENT}\n`, `${GOOGLE_VERIFICATION_CONTENT}\r\n`].includes(content);
}
const ARTICLE_PATH = /^\/research\/articles\/[^/]+$/;
const PAGE_TYPES = new Set(['WebPage', 'AboutPage', 'ContactPage', 'CollectionPage']);
const XML_NS = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const root = fileURLToPath(new URL('../', import.meta.url));

export function report() {
  return { errors: [], warnings: [], counts: {} };
}
function requireThat(result, condition, message) {
  if (!condition) result.errors.push(message);
}
function decode(value) {
  return value.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (all, entity) => {
    const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
    if (entity[0] !== '#') return named[entity.toLowerCase()] ?? all;
    const n = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1));
    return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : all;
  });
}
function canonicalPath(value, origin = ORIGIN) {
  try {
    const u = new URL(value);
    if (u.origin !== origin || u.username || u.password || u.search || u.hash ||
        value !== `${origin}${u.pathname}` || (u.pathname !== '/' && u.pathname.endsWith('/'))) return null;
    return u.pathname;
  } catch { return null; }
}

// Deliberately validate the sitemap format emitted by this project; reject unknown
// markup instead of silently accepting partially parsed XML.
export function parseSitemap(xml, result, origin = ORIGIN) {
  const match = xml.trim().match(/^<\?xml\s+version="1\.0"\s+encoding="UTF-8"\s*\?>\s*<urlset\s+xmlns="([^"]+)"\s*>([\s\S]*?)<\/urlset>$/);
  if (!match || match[1] !== XML_NS) {
    result.errors.push('sitemap.xml: invalid XML envelope or sitemap namespace');
    return [];
  }
  const paths = [];
  const seen = new Set();
  const urlPattern = /\s*<url>\s*<loc>([^<]*)<\/loc>\s*<\/url>/gy;
  let offset = 0;
  const body = match[2];
  while (body.slice(offset).trim()) {
    urlPattern.lastIndex = offset;
    const entry = urlPattern.exec(body);
    if (!entry) { result.errors.push(`sitemap.xml: invalid URL entry at offset ${offset}`); break; }
    offset = urlPattern.lastIndex;
    if (/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/.test(entry[1])) {
      result.errors.push('sitemap.xml: unescaped XML entity'); continue;
    }
    const url = decode(entry[1]);
    const path = canonicalPath(url, origin);
    if (path === GOOGLE_VERIFICATION_PATH || path === GOOGLE_VERIFICATION_ROUTE) {
      result.errors.push(`sitemap.xml: Google verification file must not be listed: ${url}`);
      continue;
    }
    if (!path || /\s/.test(url) || path === '/404' || path === LEGACY_PATH) {
      result.errors.push(`sitemap.xml: noncanonical or excluded URL ${url}`); continue;
    }
    if (seen.has(path)) result.errors.push(`sitemap.xml: duplicate URL ${url}`);
    else { paths.push(path); seen.add(path); }
  }
  requireThat(result, paths.includes('/'), 'sitemap.xml: missing homepage');
  return paths;
}

// Scan the HTML tags needed by this validator. Quoted attributes, comments and
// raw script/style/title contents are handled without treating their contents as tags.
export function inspectHtml(html) {
  const tags = [];
  const token = /<!--[\s\S]*?-->|<(![^>]*|\/?[a-z][\w:-]*)(?=\s|\/?>)(?:"[^"]*"|'[^']*'|[^'"<>])*?>/gi;
  let match;
  let inHead = false;
  while ((match = token.exec(html))) {
    const raw = match[0];
    if (raw.startsWith('<!')) continue;
    const name = match[1].toLowerCase();
    if (name === 'head') inHead = true;
    if (name === '/head') inHead = false;
    if (name.startsWith('/')) continue;
    const attrs = {};
    const attrText = raw.slice(1 + name.length, -1);
    const pattern = /([^\s=<>"'\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
    let attr;
    while ((attr = pattern.exec(attrText))) attrs[attr[1].toLowerCase()] = decode(attr[2] ?? attr[3] ?? attr[4] ?? '');
    const tag = { name, attrs, inHead, text: '' };
    tags.push(tag);
    if (['script', 'style', 'title', 'textarea'].includes(name)) {
      const end = new RegExp(`</${name}\\s*>`, 'gi');
      end.lastIndex = token.lastIndex;
      const closing = end.exec(html);
      tag.text = html.slice(token.lastIndex, closing ? closing.index : html.length);
      token.lastIndex = closing ? end.lastIndex : html.length;
    }
  }
  return tags;
}

export function validatePage(html, path, result, { origin = ORIGIN, assetExists, noindex = false } = {}) {
  const tags = inspectHtml(html);
  const head = tags.filter((t) => t.inHead);
  const getMeta = (key) => head.filter((t) => t.name === 'meta' && (t.attrs.name ?? t.attrs.property ?? '').toLowerCase() === key);
  const one = (values, label) => {
    requireThat(result, values.length === 1 && Boolean(values[0]?.trim()), `${path}: expected one nonempty ${label}`);
    return values[0] ?? '';
  };
  const meta = (key) => one(getMeta(key).map((t) => t.attrs.content ?? ''), key);
  const title = one(head.filter((t) => t.name === 'title').map((t) => decode(t.text)), 'title');
  const description = meta('description');
  const robots = meta('robots').toLowerCase().split(',').map((x) => x.trim()).filter(Boolean);
  requireThat(result, noindex ? robots.includes('noindex') && robots.includes('nofollow') && !robots.includes('index') && !robots.includes('follow') : robots.includes('index') && robots.includes('follow') && !robots.includes('noindex') && !robots.includes('nofollow') && !robots.includes('none'), `${path}: incorrect robots directives`);
  requireThat(result, tags.filter((t) => t.name === 'h1').length === 1, `${path}: expected one H1`);
  const ldTags = tags.filter((t) => t.name === 'script' && t.attrs.type?.toLowerCase() === 'application/ld+json');
  if (noindex) {
    requireThat(result, ldTags.length === 0, `${path}: unexpected JSON-LD on noindex page`);
    return { title, description };
  }
  const url = `${origin}${path}`;
  const canonical = one(head.filter((t) => t.name === 'link' && t.attrs.rel?.toLowerCase().split(/\s+/).includes('canonical')).map((t) => t.attrs.href ?? ''), 'canonical link');
  requireThat(result, canonical === url, `${path}: canonical mismatch (${canonical})`);
  requireThat(result, meta('og:url') === url, `${path}: og:url mismatch`);
  requireThat(result, meta('og:title') === title, `${path}: og:title differs from title`);
  requireThat(result, meta('og:description') === description, `${path}: og:description differs from description`);
  requireThat(result, meta('twitter:title') === title, `${path}: twitter:title differs from title`);
  requireThat(result, meta('twitter:description') === description, `${path}: twitter:description differs from description`);
  const isArticle = ARTICLE_PATH.test(path);
  requireThat(result, meta('og:type') === (isArticle ? 'article' : 'website'), `${path}: incorrect og:type`);
  function checkAsset(value, label) {
    const asset = typeof value === 'string' ? canonicalPath(value, origin) : null;
    requireThat(result, Boolean(asset), `${path}: invalid ${label} URL (${value})`);
    if (asset && assetExists) requireThat(result, assetExists(asset), `${path}: missing ${label} asset ${asset}`);
  }
  checkAsset(meta('og:image'), 'og:image');
  checkAsset(meta('twitter:image'), 'twitter:image');
  const schemaNodes = [];
  requireThat(result, ldTags.length > 0, `${path}: missing JSON-LD`);
  for (const tag of ldTags) {
    try {
      const data = JSON.parse(tag.text);
      if (data?.['@context'] !== 'https://schema.org' || !Array.isArray(data['@graph'])) throw new Error('expected Schema.org @graph');
      schemaNodes.push(...data['@graph']);
    } catch (error) { result.errors.push(`${path}: invalid JSON-LD (${error.message})`); }
  }
  const graph = schemaNodes.filter((n) => n && typeof n === 'object' && !Array.isArray(n));
  const ids = graph.map((n) => n['@id']);
  requireThat(result, graph.length === schemaNodes.length && ids.every((id) => typeof id === 'string' && id.startsWith(`${origin}/`)) && new Set(ids).size === ids.length, `${path}: invalid or duplicate JSON-LD IDs`);
  function nodes(type) { return graph.filter((n) => n['@type'] === type); }
  function count(type, expected) {
    const found = nodes(type);
    requireThat(result, found.length === expected, `${path}: expected ${expected} ${type} node(s), found ${found.length}`);
    return found[0];
  }
  const orgId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;
  const org = count('Organization', 1);
  const web = count('WebSite', path === '/' ? 1 : 0);
  const article = count('Article', isArticle ? 1 : 0);
  const breadcrumb = count('BreadcrumbList', path === '/' ? 0 : 1);
  const pages = graph.filter((n) => PAGE_TYPES.has(n['@type']));
  requireThat(result, pages.length === 1, `${path}: expected one WebPage-family node`);
  const page = pages[0];
  const expectedType = path === '/about' ? 'AboutPage' : path === '/contact' ? 'ContactPage' : ['/library', '/library/scholarly-articles', '/research/articles', '/research/series', '/news', '/projects'].includes(path) ? 'CollectionPage' : 'WebPage';
  requireThat(result, page?.['@type'] === expectedType, `${path}: unexpected WebPage type`);
  requireThat(result, nodes('NonProfitOrganization').length === 0, `${path}: obsolete organization type`);
  if (org) {
    requireThat(result, org['@id'] === orgId && org.url === origin && org.nonprofitStatus === 'https://schema.org/Nonprofit501c3', `${path}: invalid Organization identity`);
    checkAsset(org.logo, 'organization logo');
    checkAsset(org.image, 'organization image');
  }
  if (web) requireThat(result, web['@id'] === websiteId && web.url === `${origin}/` && web.publisher?.['@id'] === orgId, `${path}: invalid WebSite relationship`);
  if (page) requireThat(result, page['@id'] === `${url}#webpage` && page.url === url && page.name === title && page.description === description && page.publisher?.['@id'] === orgId && page.isPartOf?.['@id'] === websiteId, `${path}: invalid WebPage metadata or relationships`);
  if (article) {
    requireThat(result, article['@id'] === `${url}#article` && article.url === url && article.description === description && article.publisher?.['@id'] === orgId && article.mainEntityOfPage?.['@id'] === page?.['@id'] && page?.mainEntity?.['@id'] === article['@id'], `${path}: invalid Article metadata or relationships`);
    requireThat(result, typeof article.headline === 'string' && article.headline.trim() && /^\d{4}-\d{2}-\d{2}$/.test(article.datePublished ?? ''), `${path}: missing Article headline or publication date`);
    if (article.image) checkAsset(article.image, 'article image');
  }
  if (breadcrumb) {
    const list = breadcrumb.itemListElement;
    requireThat(result, breadcrumb['@id'] === `${url}#breadcrumb` && page?.breadcrumb?.['@id'] === breadcrumb['@id'], `${path}: invalid breadcrumb relationship`);
    requireThat(result, Array.isArray(list) && list.length >= 2 && list.every((item, i) => item?.['@type'] === 'ListItem' && item.position === i + 1 && typeof item.name === 'string' && item.name.trim() && canonicalPath(item.item, origin)) && list[0].item === `${origin}/` && list.at(-1).item === url, `${path}: invalid breadcrumb list`);
  }
  return { title, description, schema: graph, canonical };
}

export function validateRobots(text, result, origin = ORIGIN) {
  const lines = text.split(/\r?\n/).map((l) => l.replace(/\s+#.*$/, '').trim()).filter((l) => l && !l.startsWith('#'));
  requireThat(result, lines.some((l) => /^user-agent:\s*\*$/i.test(l)), 'robots.txt: missing wildcard user agent');
  requireThat(result, lines.some((l) => /^allow:\s*\/$/i.test(l)), 'robots.txt: missing Allow: /');
  requireThat(result, !lines.some((l) => /^disallow:\s*\S/i.test(l)), 'robots.txt: unexpected Disallow directive');
  const sitemaps = lines.filter((l) => /^sitemap:/i.test(l)).map((l) => l.slice(l.indexOf(':') + 1).trim());
  requireThat(result, sitemaps.length === 1 && sitemaps[0] === `${origin}/sitemap.xml`, 'robots.txt: incorrect sitemap declaration');
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(dir, entry.name);
    return entry.isDirectory() ? walk(path) : entry.isFile() ? [path] : [];
  });
}
function routeForFile(file, dir) {
  const rel = relative(dir, file).split(sep).join('/');
  return rel === 'index.html' ? '/' : `/${rel.replace(/\/index\.html$/, '').replace(/\.html$/, '')}`;
}
function checkGoogleVerification(dir, label, result) {
  try {
    const content = readFileSync(resolve(dir, GOOGLE_VERIFICATION_FILE), 'utf8');
    requireThat(result, validGoogleVerification(content), `${label}/${GOOGLE_VERIFICATION_FILE}: invalid Google verification content`);
    return content;
  } catch (error) {
    result.errors.push(`${label}/${GOOGLE_VERIFICATION_FILE}: missing/unreadable Google verification file (${error.code})`);
    return undefined;
  }
}

export function validateBuild(dist, { sourcePages, sourceDocuments, sourcePublic, origin = ORIGIN } = {}) {
  const result = report();
  const snapshots = new Map();
  const sourceVerification = sourcePublic ? checkGoogleVerification(sourcePublic, 'public', result) : undefined;
  if (!existsSync(dist)) { result.errors.push(`Missing build directory: ${dist}. Run npm run build first.`); return { result, paths: [], snapshots }; }
  const read = (name) => {
    try { return readFileSync(resolve(dist, name), 'utf8'); }
    catch (error) { result.errors.push(`${name}: ${error.message}`); return ''; }
  };
  const builtVerification = checkGoogleVerification(dist, 'dist', result);
  if (sourceVerification !== undefined && builtVerification !== undefined) {
    requireThat(result, sourceVerification === builtVerification, 'Google verification file differs between public and dist');
  }
  const paths = parseSitemap(read('sitemap.xml'), result, origin);
  validateRobots(read('robots.txt'), result, origin);
  const htmlPaths = paths.filter((p) => !p.endsWith('.pdf'));
  const pdfPaths = paths.filter((p) => p.endsWith('.pdf'));
  const assetExists = (p) => existsSync(resolve(dist, `.${p}`));
  const built = new Map();
  for (const file of walk(dist).filter((f) => f.endsWith('.html'))) {
    // This exact root-level Google ownership file is not a content page.
    if (file === resolve(dist, GOOGLE_VERIFICATION_FILE)) continue;
    const path = routeForFile(file, dist);
    if (built.has(path)) result.errors.push(`${path}: duplicate generated HTML routes`);
    built.set(path, file);
  }
  for (const path of htmlPaths) {
    const file = built.get(path);
    if (!file) { result.errors.push(`${path}: missing generated HTML`); continue; }
    snapshots.set(path, validatePage(readFileSync(file, 'utf8'), path, result, { origin, assetExists }));
  }
  for (const path of built.keys()) {
    if (!['/404', LEGACY_PATH].includes(path) && !htmlPaths.includes(path)) result.errors.push(`${path}: generated HTML missing from sitemap`);
  }
  if (sourcePages) {
    for (const file of walk(sourcePages).filter((f) => f.endsWith('.astro') && !relative(sourcePages, f).includes('['))) {
      const path = routeForFile(file.replace(/\.astro$/, '.html'), sourcePages);
      if (path !== '/404' && !htmlPaths.includes(path)) result.errors.push(`${path}: source page missing from sitemap`);
    }
  }
  if (sourceDocuments) {
    for (const file of walk(sourceDocuments).filter((f) => f.endsWith('.pdf'))) {
      const path = `/documents/transparency/${relative(sourceDocuments, file).split(sep).join('/')}`;
      requireThat(result, pdfPaths.includes(path), `${path}: public transparency PDF missing from sitemap`);
    }
  }
  for (const path of pdfPaths) {
    try { requireThat(result, readFileSync(resolve(dist, `.${path}`)).subarray(0, 5).toString() === '%PDF-', `${path}: invalid PDF header`); }
    catch (error) { result.errors.push(`${path}: missing/unreadable PDF (${error.code})`); }
  }
  const notFound = built.get('/404');
  if (notFound) validatePage(readFileSync(notFound, 'utf8'), '/404', result, { origin, noindex: true });
  else result.errors.push('Missing generated 404 page');
  // Astro may emit a static redirect page. Its HTTP status is verified by the live validator.
  if (built.has(LEGACY_PATH)) {
    const redirect = inspectHtml(readFileSync(built.get(LEGACY_PATH), 'utf8')).find((t) => t.name === 'meta' && t.attrs['http-equiv']?.toLowerCase() === 'refresh');
    if (redirect) {
      const target = redirect.attrs.content?.match(/;\s*url\s*=\s*['"]?([^'"]+)['"]?\s*$/i)?.[1];
      requireThat(result, target === '/projects/hidden-works' || target === `${origin}/projects/hidden-works`, 'Legacy static redirect: incorrect target');
    } else result.warnings.push('Legacy redirect page has no meta refresh; verify server redirect during live validation.');
  }
  result.counts = { sitemapUrls: paths.length, htmlPages: htmlPaths.length, pdfs: pdfPaths.length, articles: htmlPaths.filter((p) => ARTICLE_PATH.test(p)).length };
  return { result, paths, snapshots };
}

export function printReport(label, result) {
  console.log(`${label}: ${result.errors.length ? 'FAIL' : 'PASS'}`);
  console.log(JSON.stringify(result.counts));
  for (const warning of result.warnings) console.warn(`WARNING: ${warning}`);
  for (const error of result.errors) console.error(`ERROR: ${error}`);
  console.log(`${result.errors.length} error(s), ${result.warnings.length} warning(s)`);
}
export const defaultDist = resolve(root, 'dist');
export function validateProjectBuild(dist = defaultDist) {
  return validateBuild(dist, { sourcePages: resolve(root, 'src/pages'), sourceDocuments: resolve(root, 'public/documents/transparency'), sourcePublic: resolve(root, 'public') });
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { result } = validateProjectBuild(process.argv[2] ? resolve(process.argv[2]) : defaultDist);
  printReport('Static SEO validation', result);
  if (result.errors.length) process.exitCode = 1;
}
