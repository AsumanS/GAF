import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { absoluteUrl, site } from '../src/config/site';
import { articleHref, researchArticles } from '../src/content/researchArticles';
import { GET as getRobots } from '../src/pages/robots.txt';
import { GET as getSitemap } from '../src/pages/sitemap.xml';

const origin = 'https://goldenarchivefoundation.org';
const staticPaths = [
  '/',
  '/about',
  '/research',
  '/library',
  '/library/scholarly-articles',
  '/research/articles',
  '/research/archives',
  '/research/conversations',
  '/research/series',
  '/news',
  '/projects',
  '/projects/hidden-works',
  '/projects/hidden-works/submit',
  '/projects/worlds',
  '/volunteer',
  '/transparency',
  '/contact',
  '/donate',
  '/state-charitable-solicitation-disclosures',
  '/privacy',
  '/accessibility',
  '/terms',
];
const documents = [
  site.determinationLetterUrl,
  site.irsSearchUrl,
  site.formationDocumentUrl,
  site.bylawsUrl,
  site.conflictOfInterestPolicyUrl,
  site.form990Url,
  site.annualReportUrl,
  site.financialStatementsUrl,
];
const published = researchArticles.filter(
  (article) => article.status === 'published' && (article.paragraphs?.length ?? 0) > 0,
);

async function readSitemap() {
  const response = await getSitemap({} as Parameters<typeof getSitemap>[0]);
  const xml = await response.text();
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]!);
  return { response, xml, urls };
}

describe('technical SEO', () => {
  it('uses the production origin for absolute URLs', () => {
    expect(site.siteUrl).toBe(origin);
    expect(absoluteUrl('/')).toBe(`${origin}/`);
    expect(absoluteUrl('/research')).toBe(`${origin}/research`);
  });

  it('serves a sitemap with the standard XML namespace and no optional frequency or date claims', async () => {
    const { response, xml } = await readSitemap();
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('application/xml; charset=utf-8');
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(xml.trimEnd().endsWith('</urlset>')).toBe(true);
    expect(xml).not.toMatch(/<(?:changefreq|priority|lastmod)\b/);
  });

  it('includes exactly the public HTML routes, published articles and transparency PDFs', async () => {
    const { urls } = await readSitemap();
    const expected = [...staticPaths, ...published.map(articleHref), ...documents].map(
      (path) => `${origin}${path}`,
    );
    expect(urls).toHaveLength(expected.length);
    expect(new Set(urls).size).toBe(urls.length);
    expect([...urls].sort()).toEqual([...expected].sort());
  });

  it('uses absolute canonical HTTPS paths without queries, fragments or non-root trailing slashes', async () => {
    const { urls } = await readSitemap();
    for (const loc of urls) {
      const url = new URL(loc);
      expect(url.origin).toBe(origin);
      expect(url.search).toBe('');
      expect(url.hash).toBe('');
      expect(url.pathname === '/' || !url.pathname.endsWith('/')).toBe(true);
    }
    expect(urls).not.toContain(`${origin}/404`);
    expect(urls).not.toContain(`${origin}/projects/lost-stories`);
  });

  it('excludes articles that are not published or have no body', async () => {
    const { urls } = await readSitemap();
    const excluded = researchArticles.filter((article) => !published.includes(article));
    for (const article of excluded) {
      expect(urls).not.toContain(`${origin}/research/articles/${article.slug}`);
    }
  });

  it('includes all eight public transparency PDFs and verifies the source files exist', async () => {
    const { urls } = await readSitemap();
    expect(documents).toHaveLength(8);
    expect(new Set(documents).size).toBe(8);
    for (const path of documents) {
      expect(path).toMatch(/^\/documents\/transparency\/[^/]+\.pdf$/);
      expect(urls).toContain(`${origin}${path}`);
      expect(existsSync(new URL(`../public${path}`, import.meta.url))).toBe(true);
    }
  });

  it('advertises the production sitemap in robots.txt', async () => {
    const response = await getRobots({} as Parameters<typeof getRobots>[0]);
    const robots = await response.text();
    expect(response.status).toBe(200);
    expect(robots).toBe(`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
  });
});
