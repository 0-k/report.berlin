import type { Service } from './types';

/** Lower case, no accents or umlauts ("Müll" -> "mull", "Straße" -> "strasse"). */
export function normalize(text: string): string {
  return text.toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function haystack(s: Service): string {
  return normalize(
    [s.name.de, s.name.en, s.desc.de, s.desc.en, s.keywords?.de ?? '', s.keywords?.en ?? ''].join(
      ' '
    )
  );
}

const cache = new WeakMap<Service, string>();

/**
 * Every word of the query must appear somewhere in the entry, in either language,
 * so a German term still finds entries while the page is in English.
 */
export function matches(service: Service, query: string): boolean {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  let text = cache.get(service);
  if (text === undefined) {
    text = haystack(service);
    cache.set(service, text);
  }
  return words.every((w) => text!.includes(w));
}
