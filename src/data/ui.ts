import type { CategoryId, Language } from '../types';

export interface UiText {
  title: string;
  subtitle: string;
  docTitle: string;
  langLabel: string;
  featured: string;
  featuredCta: string;
  featuredHint: string;
  emergencyTitle: string;
  emergencyLead: string;
  fire: string;
  fireWhen: string;
  police: string;
  policeWhen: string;
  call: string;
  open: string;
  opensIn: string;
  categories: Record<CategoryId, string>;
  housingNote: string;
  disclaimer: string;
  checked: (yearMonth: string) => string;
  privacy: string;
  by: string;
}

export const ui: Record<Language, UiText> = {
  de: {
    title: 'Probleme in Berlin melden',
    subtitle: 'Wo man was meldet: Müll, Ampeln, Stromausfall, Bahn, Vermieter und mehr.',
    docTitle: 'report.berlin · Probleme in Berlin melden',
    langLabel: 'Sprache',
    featured: 'Am häufigsten gebraucht',
    featuredCta: 'Jetzt melden',
    featuredHint:
      'Das Ordnungsamt ist für die meisten Alltagsprobleme im öffentlichen Raum zuständig. Die Meldung geht direkt an den richtigen Bezirk.',
    emergencyTitle: 'Notfall?',
    emergencyLead: 'Diese Seite ist für Anliegen ohne Eile. Bei Gefahr sofort anrufen:',
    fire: 'Feuerwehr & Rettungsdienst',
    fireWhen: 'Bei Lebensgefahr, Feuer, Unfall',
    police: 'Polizei',
    policeWhen: 'Bei Straftaten und Gefahr',
    call: 'Anrufen',
    open: 'Website öffnen',
    opensIn: 'öffnet in neuem Tab',
    categories: {
      cityorder: 'Straße & öffentlicher Raum',
      police: 'Polizei & Anzeigen',
      transport: 'Öffentlicher Verkehr',
      utilities: 'Wasser, Strom, Gas, Wärme',
      housing: 'Wohnen',
      other: 'Weitere Beschwerdestellen',
    },
    housingNote: 'Nur für Mieterinnen und Mieter der jeweiligen Gesellschaft.',
    disclaimer:
      'Keine offizielle Seite. Alle Angaben ohne Gewähr; im Zweifel gilt die verlinkte Seite.',
    checked: (ym) => `Links und Nummern zuletzt geprüft: ${formatMonth(ym, 'de')}.`,
    privacy: 'Datenschutz',
    by: 'Ein Projekt von Martin Klein',
  },
  en: {
    title: 'Report problems in Berlin',
    subtitle:
      'Where to report what: rubbish, traffic lights, power cuts, trains, landlords and more.',
    docTitle: 'report.berlin · Report problems in Berlin',
    langLabel: 'Language',
    featured: 'Most often needed',
    featuredCta: 'Report now',
    featuredHint:
      'The public order office handles most everyday problems in public space. Reports go straight to the right district.',
    emergencyTitle: 'Emergency?',
    emergencyLead: 'This page is for things that can wait. If anyone is in danger, call now:',
    fire: 'Fire brigade & ambulance',
    fireWhen: 'Danger to life, fire, accident',
    police: 'Police',
    policeWhen: 'Crimes and danger',
    call: 'Call',
    open: 'Open website',
    opensIn: 'opens in a new tab',
    categories: {
      cityorder: 'Streets & public space',
      police: 'Police & reports',
      transport: 'Public transport',
      utilities: 'Water, power, gas, heating',
      housing: 'Housing',
      other: 'Other complaint offices',
    },
    housingNote: 'Only for tenants of that company.',
    disclaimer:
      'Not an official site. No guarantee for any information; the linked page is always the authority.',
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
