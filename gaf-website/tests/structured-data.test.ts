import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it } from 'vitest';
import { absoluteUrl, site, configuredSocialLinks } from '../src/config/site';
import { articleHref, categoryLabel, researchArticles } from '../src/content/researchArticles';
import { buildStructuredData, serializeStructuredData } from '../src/lib/structuredData';
import { GET as sitemap } from '../src/pages/sitemap.xml';

const organizationId = `${absoluteUrl('/')}#organization`;
const websiteId = `${absoluteUrl('/')}#website`;

function schema(path: string, title = 'Page') {
  const data = buildStructuredData({ title, description: 'Description', canonicalPath: path });
  assert.ok(data);
  return JSON.parse(serializeStructuredData(data)) as {
    '@context': string;
    '@graph': Array<Record<string, any>>;
  };
}

function node(data: ReturnType<typeof schema>, type: string) {
  const result = data['@graph'].find((entry) => entry['@type'] === type);
  assert.ok(result, `Missing schema node ${type}`);
  return result;
}

const published = researchArticles.filter(
  (article) => article.status === 'published' && (article.paragraphs?.length ?? 0) > 0,
);

describe('structured data', () => {
  it('uses standard Organization vocabulary and the configured organization facts', () => {
    const data = schema('/');
    assert.equal(data['@context'], 'https://schema.org');
    const org = node(data, 'Organization');
    assert.equal(org['@id'], organizationId);
    assert.equal(org.name, site.organizationName);
    assert.equal(org.legalName, site.organizationName);
    assert.equal(org.description, site.description);
    assert.equal(org.taxID, site.ein);
    assert.equal(org.nonprofitStatus, 'https://schema.org/Nonprofit501c3');
    assert.equal(org.logo, absoluteUrl('/images/foundation/logo.png'));
    assert.ok(existsSync(resolve('public/images/foundation/logo.png')));
    assert.deepEqual(org.sameAs, configuredSocialLinks().map((link) => link.href));
    if (!site.mailingAddress) assert.equal('address' in org, false);
    assert.equal(data['@graph'].some((entry) => entry['@type'] === 'NonProfitOrganization'), false);
  });

  it('defines the WebSite on the home page and references it on other pages', () => {
    const home = schema('/', site.organizationName);
    const website = node(home, 'WebSite');
    assert.equal(website['@id'], websiteId);
    assert.equal(website.name, site.organizationName);
    assert.equal(website.url, absoluteUrl('/'));
    assert.deepEqual(website.publisher, { '@id': organizationId });
    const page = node(home, 'WebPage');
    assert.deepEqual(page.isPartOf, { '@id': websiteId });
    assert.equal(page.name, site.organizationName);
    assert.equal(home['@graph'].some((entry) => entry['@type'] === 'BreadcrumbList'), false);
    const about = schema('/about');
    assert.deepEqual(node(about, 'AboutPage').isPartOf, { '@id': websiteId });
    assert.equal(about['@graph'].some((entry) => entry['@type'] === 'WebSite'), false);
  });

  it('uses page types and existing title and description values', () => {
    const about = node(schema('/about', 'About Our Foundation'), 'AboutPage');
    assert.equal(about.name, `About Our Foundation · ${site.organizationName}`);
    assert.equal(about.description, 'Description');
    assert.equal(about.url, absoluteUrl('/about'));
    node(schema('/contact'), 'ContactPage');
    node(schema('/library/scholarly-articles'), 'CollectionPage');
    node(schema('/research/articles'), 'CollectionPage');
    node(schema('/research/archives'), 'WebPage');
    node(schema('/research/conversations'), 'WebPage');
  });

  it('generates linked Article and WebPage nodes for all published articles', () => {
    assert.ok(published.length > 0);
    for (const article of published) {
      const path = articleHref(article);
      const url = absoluteUrl(path);
      const description = article.metaDescription ?? article.lede ?? article.summary;
      const data = buildStructuredData({ title: article.title, description, canonicalPath: path, article });
      assert.ok(data);
      const parsed = JSON.parse(serializeStructuredData(data)) as ReturnType<typeof schema>;
      const entry = node(parsed, 'Article');
      const page = node(parsed, 'WebPage');
      assert.equal(entry['@id'], `${url}#article`);
      assert.equal(entry.headline, article.title);
      assert.equal(entry.description, description);
      assert.equal(entry.url, url);
      assert.equal(entry.datePublished, article.publishedOn);
      assert.equal(entry.articleSection, categoryLabel(article.categoryId));
      if (article.image?.src) {
        assert.equal(entry.image, absoluteUrl(article.image.src));
        assert.ok(existsSync(resolve('public', article.image.src.slice(1))));
      }
      assert.deepEqual(entry.publisher, { '@id': organizationId });
      assert.deepEqual(entry.mainEntityOfPage, { '@id': `${url}#webpage` });
      assert.deepEqual(page.mainEntity, { '@id': `${url}#article` });
      assert.equal('author' in entry, false);
      assert.equal('dateModified' in entry, false);
      const breadcrumb = node(parsed, 'BreadcrumbList');
      assert.deepEqual(breadcrumb.itemListElement.map((item: { name: string }) => item.name), [
        'Home', 'Research & Publications', 'Research Articles', article.title,
      ]);
    }
  });

  it('excludes drafts, empty articles, mismatched canonicals and noindex pages', () => {
    const article = published[0];
    const input = { title: article.title, description: article.summary, canonicalPath: articleHref(article) };
    for (const status of ['planned', 'draft', 'unpublished'] as const) {
      assert.equal(buildStructuredData({ ...input, article: { ...article, status } }), null);
    }
    assert.equal(buildStructuredData({ ...input, article: { ...article, paragraphs: [] } }), null);
    assert.equal(buildStructuredData({ ...input, canonicalPath: '/wrong', article }), null);
    assert.equal(buildStructuredData({ ...input, noindex: true }), null);
  });

  it('uses navigation hierarchy rather than guessing path segments', () => {
    const cases = [
      ['/projects/hidden-works/submit', ['/', '/projects', '/projects/hidden-works', '/projects/hidden-works/submit']],
      ['/library/scholarly-articles', ['/', '/library', '/library/scholarly-articles']],
      ['/state-charitable-solicitation-disclosures', ['/', '/donate', '/state-charitable-solicitation-disclosures']],
    ] as const;
    for (const [path, expected] of cases) {
      const data = schema(path);
      const trail = node(data, 'BreadcrumbList');
      assert.deepEqual(trail.itemListElement.map((item: { item: string }) => item.item), expected.map(absoluteUrl));
      assert.deepEqual(trail.itemListElement.map((item: { position: number }) => item.position), expected.map((_, i) => i + 1));
      assert.deepEqual(node(data, path.startsWith('/library') ? 'CollectionPage' : 'WebPage').breadcrumb, { '@id': trail['@id'] });
    }
  });

  it('covers every HTML canonical in the existing sitemap, with unique graph IDs', async () => {
    const response = await (sitemap as () => Response)();
    const xml = await response.text();
    const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
    for (const path of paths.filter((path) => !path.endsWith('.pdf'))) {
      const article = published.find((entry) => articleHref(entry) === path);
      const raw = buildStructuredData({ title: article?.title ?? 'Page', description: 'Description', canonicalPath: path, article });
      assert.ok(raw);
      const graph = raw['@graph'];
      const ids = graph.map((entry) => entry['@id']);
      assert.equal(new Set(ids).size, ids.length);
      assert.ok(ids.includes(`${absoluteUrl(path)}#webpage`));
      assert.equal(graph.some((entry) => entry['@type'] === 'BreadcrumbList'), path !== '/');
    }
  });

  it('escapes closing script tags without changing decoded JSON values', () => {
    const description = '</script><script>alert(1)</script>';
    const data = buildStructuredData({ title: 'Page', description, canonicalPath: '/' });
    assert.ok(data);
    const json = serializeStructuredData(data);
    assert.equal(json.includes('<'), false);
    assert.equal(node(JSON.parse(json), 'WebPage').description, description);
  });
});
