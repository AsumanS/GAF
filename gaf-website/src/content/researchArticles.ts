import { brainRotArticleBody } from './articles/brainRot';
import { criticalThinkingArticleBody } from './articles/theNewHumanSuperpowerCriticalThinking';
import { foundBookArticleBody } from './articles/theRealityOfTheFoundBook';
import { lostBooksArticleBody } from './articles/theLostBooksThatWereNeverLost';
import { seventhSisterArticleBody } from './articles/whereDidTheSeventhSisterGo';

export type ArticleCategoryId =
  | 'critical-thinking'
  | 'circulation'
  | 'rediscovery'
  | 'canon'
  | 'memory'
  | 'translation'
  | 'oral-tradition';

export type ArticleMotif =
  'circulation' | 'rediscovery' | 'canon' | 'memory' | 'translation' | 'oral-tradition';

/** Public listings include only `published`. A date does not publish an article. */
export type ArticleStatus = 'draft' | 'planned' | 'unpublished' | 'published';

export type ArticleImage = {
  src: string;
  alt: string;
  /** Visible credit line, such as an artist and rights statement. */
  credit?: string;
};

/** An illustration placed immediately before a paragraph in the article body. */
export type ArticleInlineFigure = {
  beforeParagraph: string;
  src: string;
  alt: string;
  credit?: string;
};

export type ArticleSource = {
  citation: string;
  url?: string;
  /** A title within the citation to render as the link, rather than appending a URL. */
  linkedTitle?: string;
  /** Extra links when a source names more than one. */
  urls?: string[];
  /** Bibliography section. Consecutive sources with the same label stay together. */
  group?: string;
};

export type ResearchArticle = {
  slug: string;
  title: string;
  categoryId: ArticleCategoryId;
  motif: ArticleMotif;
  summary: string;
  /** SEO-only description; does not replace the visible lede or summary. */
  metaDescription?: string;
  status: ArticleStatus;
  /**
   * ISO date (YYYY-MM-DD) once the article is released.
   * Used only to order published articles. Leave empty until a real date is known.
   */
  publishedOn: string;
  /** Optional historical or archival image. The motif is used when this is absent. */
  image?: ArticleImage;
  /** Opt in to this article’s image for social sharing; other pages retain the site default. */
  useArticleImageForSocial?: boolean;
  /** Opening sentence shown under the title and on the article card. */
  lede?: string;
  paragraphs?: string[];
  figures?: ArticleInlineFigure[];
  sources?: ArticleSource[];
  /** Preserve an author-supplied reference heading and list presentation when specified. */
  sourcesHeading?: string;
  unnumberedSources?: boolean;
  featured?: boolean;
};

export const articleCategories: Array<{ id: ArticleCategoryId; label: string }> = [
  { id: 'critical-thinking', label: 'Critical Thinking' },
  { id: 'circulation', label: 'Cultural Circulation' },
  { id: 'rediscovery', label: 'Rediscovery' },
  { id: 'canon', label: 'Literary Canon' },
  { id: 'memory', label: 'Cultural Memory' },
  { id: 'translation', label: 'Translation' },
  { id: 'oral-tradition', label: 'Oral Tradition' },
];

/**
 * Research article records.
 * Planned and draft entries stay here, but only `status: 'published'` is shown publicly.
 */
export const researchArticles: ResearchArticle[] = [
  {
    slug: 'brain-rot-is-the-modern-mind-losing-its-edge',
    title: 'Brain Rot: Is the Modern Mind Losing Its Edge?',
    categoryId: 'critical-thinking',
    motif: 'memory',
    metaDescription:
      'Explore brain rot, digital habits, attention, memory, and cognitive performance, and how intellectual displacement may shape the modern human mind.',
    summary: 'The expression brain rot has become part of the vocabulary through which contemporary society discusses its intellectual condition.',
    sourcesHeading: 'References',
    status: 'published',
    publishedOn: '2026-12-11',
    featured: true,
    useArticleImageForSocial: true,
    image: {
      src: '/assets/research/brain-rot-is-the-modern-mind-losing-its-edge.webp',
      alt: 'A classical marble bust containing a grand library, surrounded by floating digital screens representing the modern intellectual environment.',
    },
    ...brainRotArticleBody,
  },
  {
    slug: 'the-new-human-superpower-critical-thinking',
    title: 'Critical Thinking: The New Human Superpower',
    categoryId: 'critical-thinking',
    motif: 'memory',
    metaDescription:
      'Explore how critical thinking develops, improves learning and judgment, supports collective reasoning, and shapes human thought in the age of artificial intelligence.',
    summary: 'The accumulation of knowledge and the development of the capacity to think constitute two distinct dimensions of human intellectual advancement.',
    sourcesHeading: 'References',
    unnumberedSources: true,
    status: 'published',
    publishedOn: '2026-12-06',
    featured: true,
    image: {
      src: '/assets/research/the-new-human-superpower-critical-thinking.png',
      alt: 'A classical marble figure contemplating a luminous miniature likeness of himself against a dark blue background.',
    },
    ...criticalThinkingArticleBody,
  },
  {
    slug: 'the-reality-of-the-found-book',
    metaDescription:
      'Explore the found-manuscript motif in Don Quixote, The Castle of Otranto, and The Name of the Rose, and how it transforms the reader’s experience of fiction.',
    title: 'The Reality of the Found Book',
    categoryId: 'rediscovery',
    motif: 'rediscovery',
    summary: foundBookArticleBody.lede,
    status: 'published',
    publishedOn: '2026-11-09',
    featured: true,
    image: {
      src: '/assets/research/the-reality-of-the-found-book.jpg',
      alt: 'Watercolor of an open wooden chest filled with old books, letters, and a wax-sealed envelope, with loose pages and a dried flower in front.',
    },
    ...foundBookArticleBody,
  },
  {
    slug: 'where-did-the-seventh-sister-go',
    metaDescription:
      'Explore the myths of the Pleiades and the missing Seventh Sister across Greek, Indigenous Australian, and Native American storytelling traditions.',
    title: 'Where Did the Seventh Sister Go?',
    categoryId: 'oral-tradition',
    motif: 'oral-tradition',
    summary: seventhSisterArticleBody.lede,
    status: 'published',
    publishedOn: '2026-10-28',
    image: {
      src: '/assets/research/taurus-coelum-stellatum.jpg',
      alt: 'Colored star chart showing the constellation Taurus, the Pleiades on the bull, and Orion raising a club.',
      credit: 'Johann Elert Bode, Public domain, via Wikimedia Commons',
    },
    ...seventhSisterArticleBody,
  },
  {
    slug: 'the-lost-books-that-were-never-lost',
    metaDescription:
      'Discover how translation, publishing, cultural transmission, and literary canons shape which historical works become known to readers around the world.',
    title: 'The Lost Books That Were Never Lost',
    categoryId: 'circulation',
    motif: 'circulation',
    summary: lostBooksArticleBody.lede,
    status: 'published',
    publishedOn: '2026-10-23',
    image: {
      src: '/assets/research/german-popular-stories-cruikshank.jpg',
      alt: 'George Cruikshank illustration from German Popular Stories, showing villagers running from a cottage.',
      credit: 'Taylor, Cruikshank, Public domain, via Wikimedia Commons',
    },
    ...lostBooksArticleBody,
  },
  {
    slug: 'the-book-that-returned-after-a-thousand-years',
    title: 'The Book That Returned After a Thousand Years',
    categoryId: 'rediscovery',
    motif: 'rediscovery',
    summary:
      'How Lucretius’s De rerum natura returned to circulation after centuries out of general view.',
    status: 'planned',
    publishedOn: '',
  },
  {
    slug: 'who-decides-which-books-become-classics',
    title: 'Who Decides Which Books Become Classics?',
    categoryId: 'canon',
    motif: 'canon',
    summary: 'How a literary canon takes shape, and who takes part in deciding which books last.',
    status: 'planned',
    publishedOn: '',
  },
  {
    slug: 'what-civilizations-choose-to-remember',
    title: 'What Civilizations Choose to Remember',
    categoryId: 'memory',
    motif: 'memory',
    summary: 'Cultural memory: what a society preserves, and what it allows to be forgotten.',
    status: 'planned',
    publishedOn: '',
  },
  {
    slug: 'when-translation-changed-the-literary-canon',
    title: 'When Translation Changed the Literary Canon',
    categoryId: 'translation',
    motif: 'translation',
    summary: 'How translations have changed which works enter literary history.',
    status: 'planned',
    publishedOn: '',
  },
  {
    slug: 'before-history-was-written-it-was-told',
    title: 'Before History Was Written, It Was Told',
    categoryId: 'oral-tradition',
    motif: 'oral-tradition',
    summary: 'How stories carried by speech held historical memory before they were written down.',
    status: 'planned',
    publishedOn: '',
  },
];

export const researchArticlesContent = {
  metaDescription:
    'Read original research articles and critical essays on literary history, cultural heritage, forgotten books, translation, oral traditions, and cultural memory.',
  intro:
    'Golden Archive Foundation publishes research articles on literature, history, cultural heritage, translation, and cultural memory. These essays ask how works travel, how they are remembered, and how a culture decides what is worth keeping.',
  featuredHeading: 'Featured Article',
  latestHeading: 'Latest Articles',
  topicsHeading: 'Topics',
  topicsLabel: 'Article topics',
  allTopicsLabel: 'All topics',
  emptyTopic: 'No other articles are listed under this topic.',
  emptyState:
    'Our first research articles are currently in preparation. This section will feature original studies and critical essays on literary history, cultural heritage, translation, and the transmission of knowledge.',
};

/** Split the display heading without changing the canonical title. */
export function articleHeading(title: string): { title: string; subtitle?: string } {
  const separator = title.indexOf(': ');
  if (separator < 0) return { title };
  const subtitle = title.slice(separator + 2).trim();
  if (!subtitle) return { title };
  return { title: title.slice(0, separator).trim(), subtitle };
}

export function categoryLabel(id: ArticleCategoryId): string {
  return articleCategories.find((category) => category.id === id)?.label ?? id;
}

export type PublicArticleListing = {
  featured?: ResearchArticle;
  latest: ResearchArticle[];
};

/** Newest dated articles first. Undated articles keep the list order. */
export function articlesInDateOrder(articles: ResearchArticle[]): ResearchArticle[] {
  return articles
    .map((article, index) => ({ article, index }))
    .sort((a, b) => {
      const aDate = a.article.publishedOn.trim();
      const bDate = b.article.publishedOn.trim();
      if (aDate && bDate && aDate !== bDate) return bDate.localeCompare(aDate);
      if (aDate && !bDate) return -1;
      if (!aDate && bDate) return 1;
      return a.index - b.index;
    })
    .map(({ article }) => article);
}

/**
 * Public Research Articles listing.
 * Status alone decides visibility. `publishedOn` only orders published articles.
 * Featured is the newest published article explicitly marked featured.
 */
export function publicArticleListing(articles: ResearchArticle[]): PublicArticleListing {
  const published = articlesInDateOrder(
    articles.filter((article) => article.status === 'published'),
  );
  const featured = published.find((article) => article.featured === true);
  return {
    featured,
    latest: published.filter((article) => article.slug !== featured?.slug),
  };
}

/** Split a citation on *italic* markers. Unmarked text stays roman. */
export function citationSegments(citation: string): Array<{ text: string; italic: boolean }> {
  const segments: Array<{ text: string; italic: boolean }> = [];
  const pattern = /\*([^*]+)\*/g;
  let last = 0;
  for (const match of citation.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) segments.push({ text: citation.slice(last, index), italic: false });
    segments.push({ text: match[1] ?? '', italic: true });
    last = index + match[0].length;
  }
  if (last < citation.length) segments.push({ text: citation.slice(last), italic: false });
  return segments;
}

/** Preserve legacy citations; link only explicitly designated source titles. */
export function sourceCitationSegments(
  source: ArticleSource,
): Array<{ text: string; italic: boolean; href?: string }> {
  const title = source.linkedTitle;
  const index = title ? source.citation.indexOf(title) : -1;
  if (!title || !source.url || source.urls?.length || index < 0) {
    return citationSegments(source.citation);
  }
  return [
    ...citationSegments(source.citation.slice(0, index)),
    { text: title, italic: false, href: source.url },
    ...citationSegments(source.citation.slice(index + title.length)),
  ];
}

export function articleHref(
  article: Pick<ResearchArticle, 'slug' | 'status' | 'paragraphs'>,
): string {
  if (article.status === 'published' && (article.paragraphs?.length ?? 0) > 0) {
    return `/research/articles/${article.slug}`;
  }
  return `/research/articles#${article.slug}`;
}

export function formatArticleDate(iso: string): string {
  const value = iso.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
  const [year, month, day] = value.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
