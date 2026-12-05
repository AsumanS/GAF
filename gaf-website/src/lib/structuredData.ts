import { absoluteUrl, configuredSocialLinks, site } from '../config/site';
import { navigationBreadcrumbs, pageSchemaType } from '../config/breadcrumbs';
import { articleHref, categoryLabel, type ResearchArticle } from '../content/researchArticles';

type SchemaNode = Record<string, unknown> & { '@type': string; '@id': string };
export type StructuredDataInput = {
  title: string;
  description: string;
  canonicalPath: string;
  article?: ResearchArticle;
  noindex?: boolean;
};

function reference(id: string) {
  return { '@id': id };
}

export function buildStructuredData(input: StructuredDataInput) {
  if (!site.siteUrl || input.noindex) return null;
  const path = input.canonicalPath.replace(/\/$/, '') || '/';
  const article = input.article;
  if (
    article &&
    (article.status !== 'published' || !article.paragraphs?.length || articleHref(article) !== path)
  ) {
    return null;
  }
  const url = absoluteUrl(path);
  const organizationId = `${absoluteUrl('/')}#organization`;
  const websiteId = `${absoluteUrl('/')}#website`;
  const pageId = `${url}#webpage`;
  const sameAs = configuredSocialLinks().map((link) => link.href);

  const organization: SchemaNode = {
    '@type': 'Organization',
    '@id': organizationId,
    name: site.organizationName,
    alternateName: site.shortName,
    legalName: site.organizationName,
    description: site.description,
    url: site.siteUrl,
    email: site.publicEmail || undefined,
    taxID: site.ein || undefined,
    nonprofitStatus: 'https://schema.org/Nonprofit501c3',
    areaServed: { '@type': 'Country', name: 'United States' },
    logo: absoluteUrl('/images/foundation/logo.png'),
    image: absoluteUrl(site.defaultOgImage),
    ...(sameAs.length ? { sameAs } : {}),
    ...(site.mailingAddress
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: site.mailingAddress,
            addressCountry: 'US',
          },
        }
      : {}),
  };
  const graph: SchemaNode[] = [organization];

  if (path === '/') {
    graph.push({
      '@type': 'WebSite',
      '@id': websiteId,
      url: absoluteUrl('/'),
      name: site.organizationName,
      alternateName: site.shortName,
      inLanguage: 'en-US',
      publisher: reference(organizationId),
    });
  }

  const trail = navigationBreadcrumbs(path, article?.title);
  const breadcrumbId = `${url}#breadcrumb`;
  const articleId = `${url}#article`;
  graph.push({
    '@type': pageSchemaType(path),
    '@id': pageId,
    url,
    name:
      input.title === site.organizationName ? input.title : `${input.title} · ${site.organizationName}`,
    description: input.description,
    inLanguage: 'en-US',
    isPartOf: reference(websiteId),
    publisher: reference(organizationId),
    ...(trail.length ? { breadcrumb: reference(breadcrumbId) } : {}),
    ...(article ? { mainEntity: reference(articleId) } : {}),
  });

  if (article) {
    graph.push({
      '@type': 'Article',
      '@id': articleId,
      headline: article.title,
      description: article.metaDescription ?? article.lede ?? article.summary,
      url,
      datePublished: article.publishedOn || undefined,
      image: article.image?.src ? absoluteUrl(article.image.src) : undefined,
      articleSection: categoryLabel(article.categoryId),
      inLanguage: 'en-US',
      publisher: reference(organizationId),
      mainEntityOfPage: reference(pageId),
    });
  }

  if (trail.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: trail.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** Escape HTML script delimiters without altering the decoded JSON content. */
export function serializeStructuredData(data: NonNullable<ReturnType<typeof buildStructuredData>>) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
