import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import {
  articleHeading,
  citationSegments,
  publicArticleListing,
  researchArticles,
  sourceCitationSegments,
  type ResearchArticle,
} from '../src/content/researchArticles';

function article(
  overrides: Partial<ResearchArticle> & Pick<ResearchArticle, 'slug'>,
): ResearchArticle {
  return {
    title: overrides.slug,
    categoryId: 'canon',
    motif: 'canon',
    summary: 'Summary.',
    status: 'published',
    publishedOn: '',
    ...overrides,
  };
}

describe('public research article listing', () => {
  it('separates subtitles without changing canonical article titles', () => {
    expect(articleHeading(researchArticles[0]!.title)).toEqual({
      title: 'Brain Rot',
      subtitle: 'Is the Modern Mind Losing Its Edge?',
    });
    expect(articleHeading(researchArticles[1]!.title)).toEqual({
      title: 'Critical Thinking',
      subtitle: 'The New Human Superpower',
    });
    expect(articleHeading('The Reality of the Found Book')).toEqual({
      title: 'The Reality of the Found Book',
    });
    expect(articleHeading('Title: Subtitle: Detail')).toEqual({
      title: 'Title',
      subtitle: 'Subtitle: Detail',
    });
  });

  it('publishes the completed articles with the newest one featured', () => {
    const published = researchArticles.filter((entry) => entry.status === 'published');
    expect(published.map((entry) => entry.slug)).toEqual([
      'brain-rot-is-the-modern-mind-losing-its-edge',
      'the-new-human-superpower-critical-thinking',
      'the-reality-of-the-found-book',
      'where-did-the-seventh-sister-go',
      'the-lost-books-that-were-never-lost',
    ]);
    expect(published[0]?.publishedOn).toBe('2026-12-11');
    expect(published[0]?.sources).toHaveLength(34);
    expect(published[0]?.paragraphs?.filter((p) => p.startsWith('## '))).toHaveLength(6);
    expect(published[0]?.paragraphs?.filter((p) => !p.startsWith('## '))).toHaveLength(27);
    expect(published[0]?.image?.src).toBe('/assets/research/brain-rot-is-the-modern-mind-losing-its-edge.webp');
    expect(published[0]?.useArticleImageForSocial).toBe(true);
    expect(published[1]?.paragraphs?.length).toBeGreaterThan(0);
    expect(published[1]?.publishedOn).toBe('2026-12-06');
    expect(published[1]?.sources).toHaveLength(35);
    expect(published[1]?.paragraphs?.filter((p) => p.startsWith('## '))).toHaveLength(8);
    expect(published[1]?.paragraphs?.filter((p) => !p.startsWith('## '))).toHaveLength(27);
    expect(published[1]?.image?.src).toBe(
      '/assets/research/the-new-human-superpower-critical-thinking.png',
    );
    expect(published[2]?.publishedOn).toBe('2026-11-09');
    expect(published[3]?.publishedOn).toBe('2026-10-28');
    expect(published[4]?.publishedOn).toBe('2026-10-23');

    const listing = publicArticleListing(researchArticles);
    expect(listing.featured?.slug).toBe('brain-rot-is-the-modern-mind-losing-its-edge');
    expect(listing.latest.map((entry) => entry.slug)).toEqual([
      'the-new-human-superpower-critical-thinking',
      'the-reality-of-the-found-book',
      'where-did-the-seventh-sister-go',
      'the-lost-books-that-were-never-lost',
    ]);

    const hidden = researchArticles.filter((entry) => entry.status !== 'published');
    expect(hidden).toHaveLength(5);
    expect(hidden.every((entry) => entry.status === 'planned')).toBe(true);
  });

  it('preserves the approved critical thinking manuscript without editorial changes', () => {
    const entry = researchArticles.find((article) => article.slug === 'the-new-human-superpower-critical-thinking')!;
    expect(entry.lede).toBeUndefined();
    expect(entry.sourcesHeading).toBe('References');
    expect(entry.unnumberedSources).toBe(true);
    expect(entry.title).toBe('Critical Thinking: The New Human Superpower');
    const plain = (text: string) => citationSegments(text).map((part) => part.text).join('');
    const original = [
      // Keep the original approved manuscript title for the existing integrity hash.
      'The New Human Superpower: Critical Thinking',
      ...entry.paragraphs!.map((part) => plain(part.startsWith('## ') ? part.slice(3) : part)),
      entry.sourcesHeading,
      ...entry.sources!.map((source) => plain(source.citation) + ' ' + source.url),
    ];
    expect(original).toHaveLength(72);
    expect(createHash('sha256').update(JSON.stringify(original), 'utf8').digest('hex')).toBe(
      'be60f6d0ce362e6af83a2df87152057b12dc1df30f446a55c10735ca4745af07',
    );
  });

  it('preserves the supplied Brain Rot manuscript and clickable reference titles', () => {
    const entry = researchArticles.find((article) => article.slug === 'brain-rot-is-the-modern-mind-losing-its-edge')!;
    expect(entry.lede).toBeUndefined();
    expect(entry.sourcesHeading).toBe('References');
    expect(entry.unnumberedSources).toBeUndefined();
    const plain = (text: string) => citationSegments(text).map((part) => part.text).join('');
    const original = [
      entry.title,
      ...entry.paragraphs!.map((part) => plain(part.startsWith('## ') ? part.slice(3) : part)),
      entry.sourcesHeading,
      ...entry.sources!.map((source) => plain(source.citation) + ' ' + source.url),
    ];
    expect(original).toHaveLength(69);
    expect(createHash('sha256').update(JSON.stringify(original), 'utf8').digest('hex')).toBe(
      'd0838fb3b99c895acc7b21a6ffd8eb1b62f631f463d993ea06d1e5d774a3f383',
    );
    for (const source of entry.sources!) {
      const segments = sourceCitationSegments(source);
      expect(segments.map((segment) => segment.text).join('')).toBe(plain(source.citation));
      const linked = segments.filter((segment) => segment.href);
      expect(linked).toEqual([{ text: source.linkedTitle, italic: false, href: source.url }]);
    }
    expect(sourceCitationSegments({ citation: 'Legacy *journal*', url: 'https://example.org' })).toEqual(
      citationSegments('Legacy *journal*'),
    );
  });

  it('does not treat a publication date as publication status', () => {
    const listing = publicArticleListing([
      article({
        slug: 'dated-draft',
        status: 'draft',
        publishedOn: '2026-10-01',
        featured: true,
      }),
      article({
        slug: 'dated-planned',
        status: 'planned',
        publishedOn: '2026-09-01',
      }),
      article({
        slug: 'dated-unpublished',
        status: 'unpublished',
        publishedOn: '2026-08-01',
      }),
    ]);

    expect(listing).toEqual({ featured: undefined, latest: [] });
  });

  it('shows one published article once', () => {
    const only = article({ slug: 'only', publishedOn: '2026-01-01' });
    const featuredOnly = article({
      slug: 'featured-only',
      publishedOn: '2026-01-01',
      featured: true,
    });

    expect(publicArticleListing([only])).toEqual({ featured: undefined, latest: [only] });
    expect(publicArticleListing([featuredOnly])).toEqual({
      featured: featuredOnly,
      latest: [],
    });
  });

  it('features only a published featured article and orders the rest newest first', () => {
    const older = article({ slug: 'older', publishedOn: '2024-01-01', categoryId: 'memory' });
    const newer = article({ slug: 'newer', publishedOn: '2026-06-01', categoryId: 'translation' });
    const featured = article({
      slug: 'featured',
      publishedOn: '2025-03-01',
      featured: true,
      categoryId: 'circulation',
    });
    const draftFeatured = article({
      slug: 'draft-featured',
      status: 'draft',
      publishedOn: '2026-12-01',
      featured: true,
    });

    const listing = publicArticleListing([older, draftFeatured, newer, featured]);

    expect(listing.featured?.slug).toBe('featured');
    expect(listing.latest.map((entry) => entry.slug)).toEqual(['newer', 'older']);
  });

  it('chooses the newest published featured article when more than one is marked', () => {
    const olderFeatured = article({
      slug: 'older-featured',
      publishedOn: '2024-05-01',
      featured: true,
    });
    const newerFeatured = article({
      slug: 'newer-featured',
      publishedOn: '2026-05-01',
      featured: true,
    });

    const listing = publicArticleListing([olderFeatured, newerFeatured]);

    expect(listing.featured?.slug).toBe('newer-featured');
    expect(listing.latest.map((entry) => entry.slug)).toEqual(['older-featured']);
  });
});
