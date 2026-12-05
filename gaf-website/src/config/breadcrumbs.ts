/** Navigation labels and parents follow the existing site structure, not URL segments alone. */
type NavigationPage = {
  name: string;
  parent: string;
  type?: 'AboutPage' | 'ContactPage' | 'CollectionPage';
};

const pages: Record<string, NavigationPage> = {
  '/about': { name: 'About', parent: '/', type: 'AboutPage' },
  '/research': { name: 'Research & Publications', parent: '/' },
  '/library': { name: 'Library', parent: '/', type: 'CollectionPage' },
  '/library/scholarly-articles': {
    name: 'Scholarly Articles',
    parent: '/library',
    type: 'CollectionPage',
  },
  '/research/articles': {
    name: 'Research Articles',
    parent: '/research',
    type: 'CollectionPage',
  },
  '/research/archives': { name: 'From the Archives', parent: '/research' },
  '/research/conversations': { name: 'Scholarly Conversations', parent: '/research' },
  '/research/series': {
    name: 'Publication Series',
    parent: '/research',
    type: 'CollectionPage',
  },
  '/news': { name: 'News & Updates', parent: '/', type: 'CollectionPage' },
  '/projects': { name: 'Projects', parent: '/', type: 'CollectionPage' },
  '/projects/hidden-works': { name: 'Hidden Works', parent: '/projects' },
  '/projects/hidden-works/submit': { name: 'Submit a Hidden Work', parent: '/projects/hidden-works' },
  '/projects/worlds': { name: 'Worlds Imagined: An Atlas of Mythic Cosmologies', parent: '/projects' },
  '/volunteer': { name: 'Volunteer', parent: '/' },
  '/transparency': { name: 'Transparency', parent: '/' },
  '/contact': { name: 'Contact', parent: '/', type: 'ContactPage' },
  '/donate': { name: 'Donate', parent: '/' },
  '/state-charitable-solicitation-disclosures': {
    name: 'State Charitable Solicitation Disclosures',
    parent: '/donate',
  },
  '/privacy': { name: 'Privacy Policy', parent: '/' },
  '/accessibility': { name: 'Accessibility', parent: '/' },
  '/terms': { name: 'Website Terms', parent: '/' },
};

export type Breadcrumb = { name: string; path: string };

export function pageSchemaType(path: string): string {
  return pages[path]?.type ?? 'WebPage';
}

export function navigationBreadcrumbs(path: string, articleTitle?: string): Breadcrumb[] {
  const page = pages[path];
  const isArticle = articleTitle && /^\/research\/articles\/[^/]+$/.test(path);
  if (!page && !isArticle) return [];

  const trail: Breadcrumb[] = [{ name: isArticle ? articleTitle : page.name, path }];
  let parent = isArticle ? '/research/articles' : page.parent;
  const visited = new Set([path]);
  while (parent !== '/') {
    if (visited.has(parent) || !pages[parent]) return [];
    visited.add(parent);
    const entry = pages[parent];
    trail.unshift({ name: entry.name, path: parent });
    parent = entry.parent;
  }
  return [{ name: 'Home', path: '/' }, ...trail];
}
