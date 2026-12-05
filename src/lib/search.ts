import { SEARCH_INDEX, type SearchIndexEntry } from '@/data/searchIndex';

export interface SearchResult extends SearchIndexEntry {
  /** Ranking score (higher = better). */
  score: number;
  /** Index in the entry title where the query first matches, or -1. */
  matchIndex: number;
}

/** Lowercase, strip diacritics, collapse whitespace. */
export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function wordsOf(value: string): string[] {
  return value.split(/[^a-z0-9]+/).filter(Boolean);
}

/**
 * Score one entry against a normalized query.
 * Returns 0 when there is no match at all.
 *
 * Tiers (best first):
 *  100 exact title            90 title prefix
 *   80 title word prefix      75 exact keyword
 *   70 keyword prefix         65 keyword word prefix
 *   55 category prefix        40 title substring
 *   30 keyword substring
 */
function scoreEntry(entry: SearchIndexEntry, query: string): number {
  const title = normalizeText(entry.title);
  const category = normalizeText(entry.category);
  const keywords = entry.keywords.map(normalizeText);

  if (title === query) return 100;
  if (title.startsWith(query)) return 90;
  if (wordsOf(title).some((w) => w.startsWith(query))) return 80;
  if (keywords.some((k) => k === query)) return 75;
  if (keywords.some((k) => k.startsWith(query))) return 70;
  if (keywords.some((k) => wordsOf(k).some((w) => w.startsWith(query)))) return 65;
  if (category.startsWith(query) || wordsOf(category).some((w) => w.startsWith(query))) return 55;
  if (title.includes(query)) return 40;
  if (keywords.some((k) => k.includes(query))) return 30;
  return 0;
}

/** Multi-word fallback: every query token must prefix-match some word
 *  in the entry's title or keywords. Returns a modest score or 0. */
function scoreAllTokens(entry: SearchIndexEntry, tokens: string[]): number {
  const haystack = [
    ...wordsOf(normalizeText(entry.title)),
    ...entry.keywords.flatMap((k) => wordsOf(normalizeText(k))),
  ];
  const allMatch = tokens.every((t) => haystack.some((w) => w.startsWith(t)));
  return allMatch ? 50 : 0;
}

/**
 * Search the static index. Deterministic: ties break by shorter title,
 * then by original index order. Returns at most `limit` unique results.
 */
export function searchPages(rawQuery: string, limit = 8): SearchResult[] {
  const query = normalizeText(rawQuery);
  if (!query) return [];

  const tokens = query.split(' ');
  const scored: Array<SearchResult & { order: number }> = [];

  SEARCH_INDEX.forEach((entry, order) => {
    let score = scoreEntry(entry, query);
    if (score === 0 && tokens.length > 1) {
      score = scoreAllTokens(entry, tokens);
    }
    if (score > 0) {
      scored.push({
        ...entry,
        score,
        matchIndex: normalizeText(entry.title).indexOf(query),
        order,
      });
    }
  });

  scored.sort(
    (a, b) =>
      b.score - a.score || a.title.length - b.title.length || a.order - b.order,
  );

  const seen = new Set<string>();
  const results: SearchResult[] = [];
  for (const item of scored) {
    if (seen.has(item.url)) continue;
    seen.add(item.url);
    const { order: _order, ...result } = item;
    results.push(result);
    if (results.length >= limit) break;
  }
  return results;
}
