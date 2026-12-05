import { describe, expect, it } from 'vitest';
import { CATEGORY_ORDER, FEATURED_ID, services, telHref, urlFor } from './services';

describe('services data', () => {
  it('has unique ids', () => {
    const ids = services.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('gives every service text in both languages and a way to get in touch', () => {
    for (const s of services) {
      expect(s.name.de && s.name.en, s.id).toBeTruthy();
      expect(s.desc.de && s.desc.en, s.id).toBeTruthy();
      expect(urlFor(s, 'de') || s.hotlines?.length, s.id).toBeTruthy();
      expect(urlFor(s, 'en') || s.hotlines?.length, s.id).toBeTruthy();
    }
  });

  it('uses only https links', () => {
    for (const s of services) {
      for (const lang of ['de', 'en'] as const) {
        const url = urlFor(s, lang);
        if (url) expect(url, s.id).toMatch(/^https:\/\//);
      }
    }
  });

  it('puts every service in a shown category, and the featured one exists', () => {
    for (const s of services) expect(CATEGORY_ORDER, s.id).toContain(s.category);
    expect(services.some((s) => s.id === FEATURED_ID)).toBe(true);
  });
});

describe('telHref', () => {
  it('turns Berlin numbers into international links', () => {
    expect(telHref('030 7872 72')).toBe('tel:+4930787272');
    expect(telHref('0800 292 75 87')).toBe('tel:+498002927587');
  });

  it('keeps short numbers', () => {
    expect(telHref('116117')).toBe('tel:116117');
    expect(telHref('112')).toBe('tel:112');
  });
});

describe('search', () => {
  it('ignores case, umlauts and ß, and needs every word', async () => {
    const { matches, normalize } = await import('../search');
    expect(normalize('Straße Müll')).toBe('strasse mull');
    const ordnungsamt = services.find((s) => s.id === 'ordnungsamt')!;
    expect(matches(ordnungsamt, 'sperrmull')).toBe(true);
    expect(matches(ordnungsamt, 'pothole')).toBe(true);
    expect(matches(ordnungsamt, 'pothole gas')).toBe(false);
    expect(matches(ordnungsamt, '   ')).toBe(true);
  });

  it('finds the right entry for common searches', async () => {
    const { matches } = await import('../search');
    const ids = (q: string) => services.filter((s) => matches(s, q)).map((s) => s.id);
    expect(ids('gasgeruch')).toEqual(['gas']);
    expect(ids('fahrstuhl')).toContain('aufzuege');
    expect(ids('stromausfall')).toContain('strom');
    expect(ids('street lamp')).toContain('beleuchtung');
  });
});
