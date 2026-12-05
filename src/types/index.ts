export type Language = 'de' | 'en';

/** A text in both languages. */
export type Localized = Record<Language, string>;

export type CategoryId = 'cityorder' | 'police' | 'transport' | 'utilities' | 'housing' | 'other';

export interface Hotline {
  /** Number as shown, e.g. "0800 292 75 87". The tel: link is derived from it. */
  number: string;
  /** What the number is for, if the card has more than one way to get in touch. */
  label?: Localized;
}

export interface Service {
  id: string;
  category: CategoryId;
  /** Comma-separated search words (synonyms people might type), per language. */
  keywords?: Localized;
  name: Localized;
  desc: Localized;
  /** One URL for both languages, or one per language. */
  url?: string | Localized;
  hotlines?: Hotline[];
}
