import { describe, expect, it } from 'vitest';
import { scholarlyArticleCategories, scholarlyArticles } from '../src/content/scholarlyArticles';
import { criticalThinkingArticleBody } from '../src/content/articles/theNewHumanSuperpowerCriticalThinking';

describe('scholarly articles catalog', () => {
  it('includes each critical thinking reference exactly once under the new topic', () => {
    const category = scholarlyArticleCategories.find((entry) => entry.id === 'critical-thinking');
    expect(category?.label).toBe('Critical Thinking');
    const entries = scholarlyArticles.filter((entry) => entry.categoryId === 'critical-thinking');
    const references = criticalThinkingArticleBody.sources;
    expect(entries).toHaveLength(35);
    expect(entries.map((entry) => entry.href)).toEqual(references.map((entry) => entry.url));
    expect(new Set(entries.map((entry) => entry.href)).size).toBe(35);
    for (const entry of entries) {
      expect(entry.title).toBeTruthy();
      expect(entry.authors).toBeTruthy();
      expect(entry.publication).toBeTruthy();
      expect(entry.year).toMatch(/^\d{4}$/);
      expect(entry.intro.trim().length).toBeGreaterThan(0);
      expect(new URL(entry.href).protocol).toBe('https:');
    }
  });

  it('retains the existing topic groups and unique source links', () => {
    expect(scholarlyArticleCategories.map((entry) => entry.id)).toEqual([
      'literature', 'mythology', 'reading', 'critical-thinking',
    ]);
    expect(scholarlyArticles.filter((entry) => entry.categoryId === 'literature')).toHaveLength(4);
    expect(scholarlyArticles.filter((entry) => entry.categoryId === 'mythology')).toHaveLength(6);
    expect(scholarlyArticles.filter((entry) => entry.categoryId === 'reading')).toHaveLength(7);
    expect(scholarlyArticles).toHaveLength(52);
    expect(new Set(scholarlyArticles.map((entry) => entry.href)).size).toBe(52);
  });
});
