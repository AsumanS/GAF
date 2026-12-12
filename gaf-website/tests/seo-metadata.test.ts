import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { homeContent } from '../src/content/home';
import { aboutContent } from '../src/content/about';
import { researchContent } from '../src/content/research';
import { libraryContent } from '../src/content/library';
import { scholarlyArticlesContent } from '../src/content/scholarlyArticles';
import { researchArticlesContent, researchArticles } from '../src/content/researchArticles';
import { archivesContent } from '../src/content/archives';
import { conversationsContent } from '../src/content/conversations';
import { publicationSeriesContent } from '../src/content/publicationSeries';
import { hiddenWorksContent } from '../src/content/projects/hidden-works';
import { hiddenWorksSubmitContent } from '../src/content/projects/hidden-works-submit';
import { worldsContent } from '../src/content/projects/worlds';
import { volunteerContent } from '../src/content/volunteer';
import { transparencyContent } from '../src/content/transparency';
import { donateContent } from '../src/content/donate';

const source = (path: string) => readFileSync(resolve(process.cwd(), 'src', path), 'utf8');

describe('approved page SEO metadata', () => {
  it('uses the approved title on all eleven changed routes', () => {
    expect(source('pages/index.astro')).toContain('title="Cultural Heritage Research & Publishing"');
    expect(source('pages/about.astro')).toContain('title="About Our Foundation"');
    expect(source('pages/library.astro')).toContain('title="Cultural Heritage Research Library"');
    expect(source('pages/library/scholarly-articles.astro')).toContain('title="Scholarly Articles on Literature, Mythology, Reading & Critical Thinking"');
    expect(source('pages/research/articles.astro')).toContain('title="Literary & Cultural Heritage Research Articles"');
    expect(source('pages/research/archives.astro')).toContain('title="From the Archives: Manuscripts & Historical Works"');
    expect(source('pages/projects/index.astro')).toContain('title="Cultural Heritage Projects"');
    expect(source('pages/projects/hidden-works/submit.astro')).toContain('title="Submit a Hidden Work: Contest Rules & Eligibility"');
    expect(source('pages/volunteer.astro')).toContain('title="Cultural Heritage Volunteer Opportunities"');
    expect(source('pages/transparency.astro')).toContain('title="Nonprofit Transparency & Governance"');
    expect(source('pages/donate.astro')).toContain('title="Donate to Support Cultural Heritage"');
  });

  it('preserves the approved descriptions for the sixteen non-article pages', () => {
    expect(homeContent.metaDescription).toBe(
      'Golden Archive Foundation is a nonprofit dedicated to cultural heritage preservation, literary rediscovery, research, publishing, and public humanities.',
    );
    expect(aboutContent.metaDescription).toBe(
      'Learn about Golden Archive Foundation, a 501(c)(3) public charity dedicated to cultural heritage, storytelling, arts, research, and charitable service.',
    );
    expect(researchContent.metaDescription).toBe(
      'Explore Golden Archive Foundation’s research on literary history, cultural heritage, historical works, translation, and the transmission of knowledge.',
    );
    expect(libraryContent.metaDescription).toBe(
      'Explore Golden Archive Foundation’s curated research library and discover scholarly articles and resources on literature, mythology, history, and cultural heritage.',
    );
    expect(scholarlyArticlesContent.metaDescription).toBe(
      'Discover selected academic research on world literature, mythology, cultural transmission, cultural memory, reading, and critical thinking.',
    );
    expect(researchArticlesContent.metaDescription).toBe(
      'Read original research articles and critical essays on literary history, cultural heritage, forgotten books, translation, oral traditions, and cultural memory.',
    );
    expect(archivesContent.metaDescription).toBe(
      'A Golden Archive Foundation research initiative dedicated to historical works, manuscripts, early editions, and source-based bibliographic discoveries.',
    );
    expect(conversationsContent.metaDescription).toBe(
      'Explore planned scholarly conversations on literary history, historical books, manuscripts, translation, rare-book collections, and cultural rediscovery.',
    );
    expect(publicationSeriesContent.metaDescription).toBe(
      'Explore thematic research series on literary rediscovery, the literary canon, cultural memory, storytelling, and the transmission of knowledge.',
    );
    expect(source('pages/projects/index.astro')).toContain(
      'description="Discover cultural heritage projects dedicated to overlooked historical works, literary rediscovery, mythic cosmologies, research, and public collaboration."',
    );
    expect(hiddenWorksContent.metaDescription).toBe(
      'Enter the Hidden Works Discovery Contest to identify historically significant public-domain works that have not reached a general U.S. readership in an accessible English edition.',
    );
    expect(hiddenWorksSubmitContent.metaDescription).toBe(
      'Submit a historically significant work first published on or before May 31, 1777. Review the contest rules, eligibility, and submission requirements.',
    );
    expect(worldsContent.metaDescription).toBe(
      'Explore mythic cosmologies, sacred geography, and cultural world models through a collaborative atlas of mythology, research, illustration, and storytelling.',
    );
    expect(volunteerContent.metaDescription).toBe(
      'Contribute your skills to Golden Archive Foundation through potential volunteer opportunities in research, communications, outreach, and organizational support.',
    );
    expect(transparencyContent.metaDescription).toBe(
      'Review Golden Archive Foundation’s 501(c)(3) tax-exempt status, nonprofit governance, financial statements, annual reports, and public organizational records.',
    );
    expect(donateContent.metaDescription).toBe(
      'Support cultural heritage preservation, literary rediscovery, research, publishing, and public humanities through donations to Golden Archive Foundation.',
    );
  });

  it('uses SEO-only descriptions for the five published articles', () => {
    const expected = {
      'brain-rot-is-the-modern-mind-losing-its-edge':
        'Explore brain rot, digital habits, attention, memory, and cognitive performance, and how intellectual displacement may shape the modern human mind.',
      'the-new-human-superpower-critical-thinking':
        'Explore how critical thinking develops, improves learning and judgment, supports collective reasoning, and shapes human thought in the age of artificial intelligence.',
      'the-reality-of-the-found-book':
        'Explore the found-manuscript motif in Don Quixote, The Castle of Otranto, and The Name of the Rose, and how it transforms the reader’s experience of fiction.',
      'where-did-the-seventh-sister-go':
        'Explore the myths of the Pleiades and the missing Seventh Sister across Greek, Indigenous Australian, and Native American storytelling traditions.',
      'the-lost-books-that-were-never-lost':
        'Discover how translation, publishing, cultural transmission, and literary canons shape which historical works become known to readers around the world.',
    };
    for (const [slug, description] of Object.entries(expected)) {
      const article = researchArticles.find((entry) => entry.slug === slug);
      expect(article?.status).toBe('published');
      expect(article?.metaDescription).toBe(description);
      if (slug === 'the-new-human-superpower-critical-thinking' || slug === 'brain-rot-is-the-modern-mind-losing-its-edge') {
        expect(article?.lede).toBeUndefined();
      } else {
        expect(article?.lede).toBeTruthy();
      }
      expect(article?.summary).toBeTruthy();
      expect(article?.metaDescription).not.toBe(article?.lede);
    }
  });

  it('keeps article descriptions separate from the visible lede and summary', () => {
    const page = source('pages/research/articles/[slug].astro');
    expect(page).toContain('description={article.metaDescription ?? article.lede ?? article.summary}');
    expect(page).toContain('title={article.title}');
  });

  it('shares the same title and description with Open Graph and Twitter', () => {
    const seo = source('components/Seo.astro');
    expect(seo).toContain('<title>{pageTitle}</title>');
    expect(seo).toContain('<meta name="description" content={description} />');
    expect(seo).toContain('<meta property="og:title" content={pageTitle} />');
    expect(seo).toContain('<meta property="og:description" content={description} />');
    expect(seo).toContain('<meta name="twitter:title" content={pageTitle} />');
    expect(seo).toContain('<meta name="twitter:description" content={description} />');
  });
});
