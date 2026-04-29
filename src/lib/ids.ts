import { grammar, kanji, reading, vocab } from '../data/content';

export function favoriteKey(kind: string, id: string) {
  return `${kind}:${id}`;
}

export function parseFavoriteKey(key: string): { kind: string; id: string } | null {
  const i = key.indexOf(':');
  if (i <= 0) return null;
  return { kind: key.slice(0, i), id: key.slice(i + 1) };
}

export function resolveFavoriteLabel(key: string): string {
  const p = parseFavoriteKey(key);
  if (!p) return key;
  if (p.kind === 'vocab') {
    const v = vocab.find((x) => x.id === p.id);
    return v ? `${v.word} (${v.reading})` : key;
  }
  if (p.kind === 'grammar') {
    const g = grammar.find((x) => x.id === p.id);
    return g ? g.titleMy : key;
  }
  if (p.kind === 'reading') {
    const r = reading.find((x) => x.id === p.id);
    return r ? r.titleMy : key;
  }
  if (p.kind === 'kanji') {
    const k = kanji.find((x) => x.id === p.id);
    return k ? k.char : key;
  }
  return key;
}

export function linkForFavorite(key: string): string | null {
  const p = parseFavoriteKey(key);
  if (!p) return null;
  const item =
    p.kind === 'vocab'
      ? vocab.find((x) => x.id === p.id)
      : p.kind === 'grammar'
        ? grammar.find((x) => x.id === p.id)
        : p.kind === 'reading'
          ? reading.find((x) => x.id === p.id)
          : p.kind === 'kanji'
            ? kanji.find((x) => x.id === p.id)
            : null;
  if (!item) return null;
  const lv = item.level;
  if (p.kind === 'vocab') return `/level/${lv}/vocab/${p.id}`;
  if (p.kind === 'grammar') return `/level/${lv}/grammar/${p.id}`;
  if (p.kind === 'reading') return `/level/${lv}/reading/${p.id}`;
  if (p.kind === 'kanji') return `/level/${lv}/kanji/${p.id}`;
  return null;
}
