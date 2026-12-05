import type { CategoryId, Language } from '../types';

export interface UiText {
  docTitle: string;
  langLabel: string;
  emergency: string;
  fire: string;
  police: string;
  call: string;
  headline: string;
  lead: string;
  searchLabel: string;
  searchPlaceholder: string;
  clearSearch: string;
  results: (n: number) => string;
  noResults: string;
  noResultsHint: string;
  ruleLabel: string;
  rule: string;
  ruleLink: string;
  featuredTag: string;
  jumpTo: string;
  open: string;
  opensIn: string;
  categories: Record<CategoryId, string>;
  categoriesShort: Record<CategoryId, string>;
  housingNote: string;
  disclaimer: string;
  checked: (yearMonth: string) => string;
  privacy: string;
  by: string;
}

export const ui: Record<Language, UiText> = {
  de: {
    docTitle: 'report.berlin · Probleme in Berlin melden',
    langLabel: 'Sprache',
    emergency: 'Notfall?',
    fire: 'Feuerwehr & Rettung',
    police: 'Polizei',
    call: 'Anrufen',
    headline: 'Was ist kaputt?',
    lead: 'Wo man in Berlin was meldet: geprüfte Links und Störungsnummern, von der Laterne bis zum Vermieter.',
    searchLabel: 'Suchen',
    searchPlaceholder: 'z. B. Laterne, Gas, Aufzug, Sperrmüll',
    clearSearch: 'Suche löschen',
    results: (n) => (n === 1 ? '1 Treffer' : `${n} Treffer`),
    noResults: 'Nichts gefunden.',
    noResultsHint: 'Im Zweifel ist das Ordnungsamt zuständig, oder schau bei „Mach Meldung!“.',
    ruleLabel: 'Faustregel',
    rule: 'Alles auf Straße, Gehweg und Grünfläche, von Sperrmüll bis Schlagloch, geht ans',
    ruleLink: 'Ordnungsamt-Online',
    featuredTag: 'Meistens richtig',
    jumpTo: 'Bereiche',
    open: 'Website',
    opensIn: 'öffnet in neuem Tab',
    categories: {
      cityorder: 'Straße & öffentlicher Raum',
      police: 'Polizei & Anzeigen',
      transport: 'Bus & Bahn',
      utilities: 'Wasser, Strom, Gas, Wärme',
      housing: 'Wohnen',
      other: 'Weitere Beschwerdestellen',
    },
    categoriesShort: {
      cityorder: 'Straße',
      police: 'Polizei',
      transport: 'Bus & Bahn',
      utilities: 'Versorgung',
      housing: 'Wohnen',
      other: 'Weitere',
    },
    housingNote: 'Nur für Mieterinnen und Mieter der jeweiligen Gesellschaft.',
    disclaimer: 'Keine offizielle Seite. Alle Angaben ohne Gewähr; es gilt die verlinkte Seite.',
    checked: (ym) => `Links und Nummern zuletzt geprüft: ${formatMonth(ym, 'de')}.`,
    privacy: 'Datenschutz',
    by: 'Ein Projekt von Martin Klein',
  },
  en: {
    docTitle: 'report.berlin · Report problems in Berlin',
    langLabel: 'Language',
    emergency: 'Emergency?',
    fire: 'Fire & ambulance',
    police: 'Police',
    call: 'Call',
    headline: "What's broken?",
    lead: 'Where to report what in Berlin: checked links and fault hotlines, from street lamps to landlords.',
    searchLabel: 'Search',
    searchPlaceholder: 'e.g. street light, gas, lift, rubbish',
    clearSearch: 'Clear search',
    results: (n) => (n === 1 ? '1 result' : `${n} results`),
    noResults: 'Nothing found.',
    noResultsHint: 'When in doubt, the public order office is responsible, or try "Mach Meldung!".',
    ruleLabel: 'Rule of thumb',
    rule: 'Anything on streets, pavements and green spaces, from dumped furniture to potholes, goes to',
    ruleLink: 'Ordnungsamt Online',
    featuredTag: 'Usually right',
    jumpTo: 'Sections',
    open: 'Website',
    opensIn: 'opens in a new tab',
    categories: {
      cityorder: 'Streets & public space',
      police: 'Police & reports',
      transport: 'Buses & trains',
      utilities: 'Water, power, gas, heating',
      housing: 'Housing',
      other: 'Other complaint offices',
    },
    categoriesShort: {
      cityorder: 'Streets',
      police: 'Police',
      transport: 'Transport',
      utilities: 'Utilities',
      housing: 'Housing',
      other: 'Other',
    },
    housingNote: 'Only for tenants of that company.',
    disclaimer: 'Not an official site. No guarantee; the linked page is always the authority.',
    checked: (ym) => `Links and numbers last checked: ${formatMonth(ym, 'en')}.`,
    privacy: 'Privacy',
    by: 'A project by Martin Klein',
  },
};

function formatMonth(ym: string, lang: Language): string {
  const [y, m] = ym.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
