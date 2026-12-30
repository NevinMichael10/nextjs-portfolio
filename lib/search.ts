export function normalizeSearch(value: string) {
  return value
    .normalize("NFKD")
    .replaceAll(/\p{M}+/gu, "")
    .toLowerCase()
    .replaceAll(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function isCloseWord(query: string, word: string) {
  if (query.length < 4 || Math.abs(query.length - word.length) > 1) return false;

  let i = 0;
  while (i < query.length && query[i] === word[i]) i += 1;

  if (query.length > word.length) return query.slice(i + 1) === word.slice(i);
  if (query.length < word.length) return query.slice(i) === word.slice(i + 1);
  if (query.slice(i + 1) === word.slice(i + 1)) return true;

  return query[i] === word[i + 1] && query[i + 1] === word[i] && query.slice(i + 2) === word.slice(i + 2);
}

export function searchScore(item: { title: string; keywords: string }, query: string) {
  if (!query) return 0;

  const title = normalizeSearch(item.title);
  const keywords = normalizeSearch(item.keywords);

  if (title === query) return 1000;
  if (title.startsWith(query)) return 850;
  if (title.includes(query)) return 770;
  if (keywords.includes(query)) return 600;

  const words = [...title.split(" "), ...keywords.split(" ")];
  const parts = query.split(" ");
  let score = 0;

  for (const part of parts) {
    if (title.includes(part)) score += 520;
    else if (keywords.includes(part)) score += 350;
    else if (words.some((word) => isCloseWord(part, word))) score += 180;
    else return 0;
  }

  return score / parts.length;
}
