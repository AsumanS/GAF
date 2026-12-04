import type { APIRoute } from 'astro';
import { articleHref, researchArticles } from '../content/researchArticles';
import { absoluteUrl, site } from '../config/site';

const documentPaths = [
  site.determinationLetterUrl,
  site.irsSearchUrl,
  site.formationDocumentUrl,
  site.bylawsUrl,
  site.conflictOfInterestPolicyUrl,
  site.form990Url,
  site.annualReportUrl,
  site.financialStatementsUrl,
];

const paths = [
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
  ...researchArticles
    .filter((article) => article.status === 'published' && (article.paragraphs?.length ?? 0) > 0)
    .map((article) => articleHref(article)),
  ...documentPaths,
];

export const GET: APIRoute = () => {
  const urls = paths
    .map(
      (path) => `  <url>
    <loc>${absoluteUrl(path)}</loc>
  </url>`,
    )
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
