import { describe, expect, it } from 'vitest';
import { scholarlyArticleCategories, scholarlyArticles } from '../src/content/scholarlyArticles';
import { brainRotArticleBody } from '../src/content/articles/brainRot';
import { booksAndTexts } from '../src/content/booksAndTexts';
import { librarySections } from '../src/content/library';
import { criticalThinkingArticleBody } from '../src/content/articles/theNewHumanSuperpowerCriticalThinking';

describe('scholarly articles catalog', () => {
  it('includes each critical thinking paper exactly once', () => {
    const category = scholarlyArticleCategories.find((entry) => entry.id === 'critical-thinking');
    expect(category?.label).toBe('Critical Thinking');
    const entries = scholarlyArticles.filter((entry) => entry.categoryId === 'critical-thinking');
    const references = criticalThinkingArticleBody.sources.filter(
      (entry) => entry.url !== 'https://eric.ed.gov/?id=ED315423',
    );
    expect(entries).toHaveLength(34);
    expect(entries.map((entry) => entry.href)).toEqual(references.map((entry) => entry.url));
    expect(new Set(entries.map((entry) => entry.href)).size).toBe(34);
    for (const entry of entries) {
      expect(entry.title).toBeTruthy();
      expect(entry.authors).toBeTruthy();
      expect(entry.publication).toBeTruthy();
      expect(entry.year).toMatch(/^\d{4}$/);
      expect(entry.intro.trim().length).toBeGreaterThan(0);
      expect(new URL(entry.href!).protocol).toBe('https:');
    }
  });

  it('includes the 31 Brain Rot papers with their original titles and links', () => {
    const excluded = new Set([
      'https://www.nimh.nih.gov/health/publications/attention-deficit-hyperactivity-disorder-what-you-need-to-know',
      'https://corp.oup.com/news/brain-rot-named-oxford-word-of-the-year-2024/',
      'https://www.gutenberg.org/ebooks/205',
    ]);
    const references = brainRotArticleBody.sources.filter((entry) => !excluded.has(entry.url));
    const entries = scholarlyArticles.filter((entry) => entry.categoryId === 'brain-rot');
    expect(entries).toHaveLength(31);
    expect(entries.map((entry) => entry.href)).toEqual(references.map((entry) => entry.url));
    expect(entries.map((entry) => entry.title)).toEqual(references.map((entry) => entry.linkedTitle));
    for (const entry of entries) {
      expect(entry.authors).toBeTruthy();
      expect(entry.publication).toBeTruthy();
      expect(entry.year).toMatch(/^\d{4}$/);
      expect(entry.intro.trim().length).toBeGreaterThan(0);
      expect(new URL(entry.href!).protocol).toBe('https:');
    }
    expect(scholarlyArticles.some((entry) => entry.href !== undefined && excluded.has(entry.href))).toBe(false);
  });

  it('lists Walden only in Books & Texts and links the section from Library', () => {
    const source = brainRotArticleBody.sources.find((entry) => entry.url === 'https://www.gutenberg.org/ebooks/205');
    expect(booksAndTexts).toHaveLength(15);
    expect(booksAndTexts[0]?.href).toBe(source?.url);
    expect(booksAndTexts[0]?.title).toBe(source?.linkedTitle);
    expect(librarySections.find((entry) => entry.title === 'Books & Texts')?.href).toBe('/library/books-and-texts');
    const allLinks = [...scholarlyArticles, ...booksAndTexts]
      .map((entry) => entry.href).filter((href): href is string => href !== undefined);
    expect(new Set(allLinks).size).toBe(allLinks.length);
    expect(allLinks).not.toContain('https://eric.ed.gov/?id=ED315423');
  });

  it('includes the remaining research bibliography in the correct catalogs', () => {
    expect(booksAndTexts.filter((entry) => entry.title === "Don Quixote")).toHaveLength(1);
    expect(booksAndTexts.find((entry) => entry.title === "Don Quixote")?.href).toBe("https://www.gutenberg.org/cache/epub/996/pg996-images.html");
    expect(booksAndTexts.filter((entry) => entry.title === "The Castle of Otranto")).toHaveLength(1);
    expect(booksAndTexts.find((entry) => entry.title === "The Castle of Otranto")?.href).toBe("https://jacklynch.net/Texts/otranto.html");
    expect(booksAndTexts.filter((entry) => entry.title === "Gülün Adı (Il nome della rosa)")).toHaveLength(1);
    expect(booksAndTexts.find((entry) => entry.title === "Gülün Adı (Il nome della rosa)")?.href).toBe("https://www.canyayinlari.com/Uploads/Docs/118830/9789750732737.pdf");
    expect(booksAndTexts.filter((entry) => entry.title === "On Literature")).toHaveLength(1);
    expect(booksAndTexts.find((entry) => entry.title === "On Literature")?.href).toBeUndefined();
    expect(booksAndTexts.filter((entry) => entry.title === "Grimm Legacies: The Magic Spell of the Grimms’ Folk and Fairy Tales")).toHaveLength(1);
    expect(booksAndTexts.find((entry) => entry.title === "Grimm Legacies: The Magic Spell of the Grimms’ Folk and Fairy Tales")?.href).toBeUndefined();
    expect(booksAndTexts.filter((entry) => entry.title === "Le avventure di Pinocchio")).toHaveLength(1);
    expect(booksAndTexts.find((entry) => entry.title === "Le avventure di Pinocchio")?.href).toBeUndefined();
    expect(booksAndTexts.filter((entry) => entry.title === "The Sarashina Diary: A Woman’s Life in Eleventh-Century Japan")).toHaveLength(1);
    expect(booksAndTexts.find((entry) => entry.title === "The Sarashina Diary: A Woman’s Life in Eleventh-Century Japan")?.href).toBeUndefined();
    expect(booksAndTexts.filter((entry) => entry.title === "The Book of Dede Korkut: A Turkish Epic")).toHaveLength(1);
    expect(booksAndTexts.find((entry) => entry.title === "The Book of Dede Korkut: A Turkish Epic")?.href).toBe("https://doi.org/10.7560/715011");
    expect(booksAndTexts.filter((entry) => entry.title === "The Library")).toHaveLength(1);
    expect(booksAndTexts.find((entry) => entry.title === "The Library")?.href).toBe("https://www.theoi.com/Text/Apollodorus3.html");
    expect(booksAndTexts.filter((entry) => entry.title === "De Astronomica")).toHaveLength(1);
    expect(booksAndTexts.find((entry) => entry.title === "De Astronomica")?.href).toBe("https://www.theoi.com/Text/HyginusAstronomica.html");
    expect(booksAndTexts.filter((entry) => entry.title === "Fasti")).toHaveLength(1);
    expect(booksAndTexts.find((entry) => entry.title === "Fasti")?.href).toBe("https://open.online.uga.edu/gantzmythsources/chapter/p-215/");
    expect(booksAndTexts.filter((entry) => entry.title === "First Knowledges Astronomy: Sky Country")).toHaveLength(1);
    expect(booksAndTexts.find((entry) => entry.title === "First Knowledges Astronomy: Sky Country")?.href).toBeUndefined();
    expect(booksAndTexts.filter((entry) => entry.title === "Songlines: Tracking the Seven Sisters")).toHaveLength(1);
    expect(booksAndTexts.find((entry) => entry.title === "Songlines: Tracking the Seven Sisters")?.href).toBe("https://www.nma.gov.au/about/publications/songlines");
    expect(booksAndTexts.filter((entry) => entry.title === "Indian Legends of the Pacific Northwest")).toHaveLength(1);
    expect(booksAndTexts.find((entry) => entry.title === "Indian Legends of the Pacific Northwest")?.href).toBe("https://books.google.com/books/about/Indian_Legends_of_the_Pacific_Northwest.html?id=A_tRb9PAyJEC");
    expect(scholarlyArticles.filter((entry) => entry.title === "Reviews of The Castle of Otranto")).toHaveLength(1);
    expect(scholarlyArticles.find((entry) => entry.title === "Reviews of The Castle of Otranto")?.href).toBeUndefined();
    expect(scholarlyArticles.filter((entry) => entry.title === "Against Gothic")).toHaveLength(1);
    expect(scholarlyArticles.find((entry) => entry.title === "Against Gothic")?.href).toBeUndefined();
    expect(scholarlyArticles.filter((entry) => entry.title === "Cervantes as Narrator of Don Quijote")).toHaveLength(1);
    expect(scholarlyArticles.find((entry) => entry.title === "Cervantes as Narrator of Don Quijote")?.href).toBe("https://www.cervantesvirtual.com/obra/cervantes-as-narrator-of-don-quijote/");
    expect(scholarlyArticles.filter((entry) => entry.title === "Review of The Sarashina Diary: A Woman’s Life in Eleventh-Century Japan")).toHaveLength(1);
    expect(scholarlyArticles.find((entry) => entry.title === "Review of The Sarashina Diary: A Woman’s Life in Eleventh-Century Japan")?.href).toBe("https://scholarworks.iu.edu/journals/index.php/tmr/article/view/19162");
    expect(scholarlyArticles.filter((entry) => entry.title === "New Fossils from Jebel Irhoud, Morocco and the Pan-African Origin of Homo sapiens")).toHaveLength(1);
    expect(scholarlyArticles.find((entry) => entry.title === "New Fossils from Jebel Irhoud, Morocco and the Pan-African Origin of Homo sapiens")?.href).toBe("https://doi.org/10.1038/nature22336");
    expect(scholarlyArticles.filter((entry) => entry.title === 'Why Are There Seven Sisters?')).toHaveLength(1);
    const excluded = ['https://wordsworth-editions.com/pinocchio-part-two/', 'https://reporter.anu.edu.au/all-stories/indigenous-songlines-tell-the-story-of-the-night-sky', 'https://www.nps.gov/deto/learn/historyculture/first-stories.htm'];
    for (const href of excluded) {
      expect([...scholarlyArticles, ...booksAndTexts].some((entry) => entry.href === href)).toBe(false);
    }
  });

  it('retains the existing topic groups and unique source links', () => {
    expect(scholarlyArticleCategories.map((entry) => entry.id)).toEqual([
      'literature', 'mythology', 'reading', 'critical-thinking', 'brain-rot',
    ]);
    expect(scholarlyArticles.filter((entry) => entry.categoryId === 'literature')).toHaveLength(8);
    expect(scholarlyArticles.filter((entry) => entry.categoryId === 'mythology')).toHaveLength(7);
    expect(scholarlyArticles.filter((entry) => entry.categoryId === 'reading')).toHaveLength(7);
    expect(scholarlyArticles).toHaveLength(87);
    const links = scholarlyArticles.flatMap((entry) => entry.href ? [entry.href] : []);
    expect(links).toHaveLength(85);
    expect(new Set(links).size).toBe(links.length);
  });
});
