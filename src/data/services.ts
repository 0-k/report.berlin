import type { CategoryId, Language, Service } from '../types';

/**
 * Every link and phone number below was checked on the provider's own page in December 2026.
 * When you change one, update LAST_CHECKED too.
 */
export const LAST_CHECKED = '2026-12';

export const CATEGORY_ORDER: CategoryId[] = [
  'cityorder',
  'police',
  'transport',
  'utilities',
  'housing',
  'other',
];

/** Shown large at the top, and not repeated in its category. */
export const FEATURED_ID = 'ordnungsamt';

export const services: Service[] = [
  // City & public order
  {
    id: 'ordnungsamt',
    category: 'cityorder',
    keywords: {
      de: 'Müll, Sperrmüll, Schlagloch, Gehweg, Straße, Falschparker, Parken, Graffiti, Spielplatz, Lärm, Ruhestörung, Hundekot, Baum, Schrottrad, Autowrack, Ordnungsamt, Wasserrohr, Gully',
      en: 'rubbish, trash, garbage, bulky waste, pothole, pavement, sidewalk, street, road, parking, graffiti, playground, noise, dog poo, tree, abandoned bike, abandoned car, public order',
    },
    name: { de: 'Ordnungsamt-Online', en: 'Ordnungsamt Online (public order office)' },
    desc: {
      de: 'Wilder Müll, Falschparker, Schlaglöcher, kaputte Spielplätze, Graffiti, Lärm. Mit Foto und Standort auf der Karte.',
      en: 'Illegal dumping, parking violations, potholes, broken playgrounds, graffiti, noise. With photo and location on a map.',
    },
    url: 'https://ordnungsamt.berlin.de/frontend/meldungNeu/wo',
  },
  {
    id: 'ampel',
    category: 'cityorder',
    keywords: {
      de: 'Ampel, Lichtsignal, Fußgängerampel, Kreuzung, Signal',
      en: 'traffic light, signal, pedestrian crossing, crossing, junction',
    },
    name: { de: 'Ampelstörung melden', en: 'Report a broken traffic light' },
    desc: {
      de: 'Ausgefallene oder defekte Ampeln, per Adresse oder Ampel-Nummer. Die Senatsverwaltung verweist auf dieses Formular.',
      en: 'Traffic lights that are out or faulty, by address or signal number. The Senate transport department links to this form.',
    },
    url: 'https://infrasignal.de/stoerung-melden-modal',
  },
  {
    id: 'beleuchtung',
    category: 'cityorder',
    keywords: {
      de: 'Laterne, Straßenlaterne, Licht, dunkel, Beleuchtung',
      en: 'street lamp, street light, lamp post, light, dark',
    },
    name: { de: 'Straßenbeleuchtung', en: 'Street lighting' },
    desc: {
      de: 'Defekte Straßenlaternen. Stromnetz Berlin betreibt die öffentliche Beleuchtung im Auftrag des Landes; Meldung per Karte, App oder Telefon.',
      en: 'Broken street lights. Stromnetz Berlin runs public lighting for the city; report on the map, in the app or by phone.',
    },
    url: 'https://www.stromnetz.berlin/technik-und-innovationen/stoerungsmanagement-beleuchtung/',
    hotlines: [{ number: '0800 110 2010' }],
  },
  {
    id: 'wegli',
    category: 'cityorder',
    keywords: {
      de: 'Falschparker, Radweg, Gehweg, zugeparkt, Kennzeichen, App',
      en: 'parking, bike lane, cycle lane, footpath, blocked, licence plate, app',
    },
    name: { de: 'weg.li', en: 'weg.li' },
    desc: {
      de: 'Falschparker auf Geh- und Radwegen mit Foto melden. Die App liest Kennzeichen und Ort aus und schickt die Anzeige an die Bußgeldstelle.',
      en: 'Report cars blocking footpaths and bike lanes with a photo. The app reads the plate and location and sends the report to the fines office.',
    },
    url: 'https://www.weg.li',
  },

  // Police
  {
    id: 'internetwache',
    category: 'police',
    keywords: {
      de: 'Anzeige, Diebstahl, Fahrraddiebstahl, Betrug, Sachbeschädigung, Strafanzeige, Online',
      en: 'police report, theft, stolen bike, fraud, vandalism, crime, online',
    },
    name: { de: 'Internetwache der Polizei', en: 'Police online station' },
    desc: {
      de: 'Online-Anzeige bei der Polizei Berlin, z. B. Diebstahl, Betrug, Sachbeschädigung. Nur wenn keine akute Gefahr besteht.',
      en: 'File a police report online, e.g. theft, fraud, property damage. Only when there is no immediate danger.',
    },
    url: 'https://www.internetwache-polizei-berlin.de',
  },
  {
    id: 'polizeihinweis',
    category: 'police',
    keywords: {
      de: 'anonym, Hinweis, Straftat, Zeuge',
      en: 'anonymous, tip, crime, witness, whistleblower',
    },
    name: { de: 'Anonymer Hinweis an die Polizei', en: 'Anonymous tip to the police' },
    desc: {
      de: 'Hinweise zu Straftaten geben, ohne den eigenen Namen zu nennen (Hinweisgebersystem der Polizei Berlin).',
      en: 'Tell the police about a crime without giving your name (Berlin police whistleblower system, in German).',
    },
    url: 'https://www.bkms-system.net/bkwebanon/report/clientInfo?cin=P5Xcl9&c=-1&language=ger',
  },
  {
    id: 'bussgeldstelle',
    category: 'police',
    keywords: {
      de: 'Parkverstoß, Falschparker, Halteverbot, Bußgeld, Anzeige, E-Mail',
      en: 'parking violation, no stopping, fine, report, email',
    },
    name: {
      de: 'Bußgeldstelle: Parkverstöße anzeigen',
      en: 'Fines office: report parking violations',
    },
    desc: {
      de: 'Halt- und Parkverstöße per E-Mail an anzeige@bowi.berlin.de oder per Post anzeigen; die Seite sagt, welche Angaben nötig sind. Verstöße im fließenden Verkehr: bei der Polizei.',
      en: 'Report stopping and parking violations by email to anzeige@bowi.berlin.de or by post; the page lists what to include. Moving-traffic offences go to the police.',
    },
    url: 'https://www.berlin.de/polizei/aufgaben/bussgeldstelle/anzeigenerstattung/',
  },
  {
    id: 'polizeiabschnitt',
    category: 'police',
    keywords: {
      de: 'Polizei, Wache, Revier, Abschnitt',
      en: 'police, police station, precinct',
    },
    name: { de: 'Polizeiabschnitt finden', en: 'Find your police station' },
    desc: {
      de: 'Den zuständigen Abschnitt für eine Adresse finden, für Anzeigen und Beratung vor Ort.',
      en: 'Find the station responsible for an address, for reports and advice in person.',
    },
    url: 'https://www.berlin.de/polizei/service/so-erreichen-sie-uns/abschnittssuche/',
  },

  // Public transport
  {
    id: 'bvg',
    category: 'transport',
    keywords: {
      de: 'U-Bahn, Bus, Tram, Straßenbahn, Verspätung, Fundsachen, Fundbüro, Anzeige, dreckig, Ticket',
      en: 'u-bahn, subway, underground, metro, bus, tram, delay, lost and found, lost property, dirty, ticket',
    },
    name: { de: 'BVG Kundenservice', en: 'BVG customer service' },
    desc: {
      de: 'U-Bahn, Tram, Bus: Verspätungen, Sauberkeit, defekte Anzeigen, Fundsachen. Chatbot rund um die Uhr, E-Mail an info@bvg.de.',
      en: 'U-Bahn, tram, bus: delays, cleanliness, broken displays, lost property. 24/7 chatbot, email info@bvg.de.',
    },
    url: 'https://www.bvg.de/de/service-und-kontakt/chatbot',
  },
  {
    id: 'sbahn',
    category: 'transport',
    keywords: {
      de: 'S-Bahn, Zug, Verspätung, Störung, dreckig, Schmutz, WhatsApp, Mängel',
      en: 's-bahn, train, delay, disruption, dirty, mess, whatsapp, defect',
    },
    name: { de: 'S-Bahn Berlin', en: 'S-Bahn Berlin' },
    desc: {
      de: 'Störungen, Mängel, Verspätungen: Kundentelefon rund um die Uhr, Formulare nach Thema. Verschmutzte Züge auch per WhatsApp (zuerst „Hallo“ schicken).',
      en: 'Faults, defects, delays: 24/7 customer line and forms by topic. Dirty trains also via WhatsApp (send "Hallo" first).',
    },
    url: { de: 'https://sbahn.berlin/kontakt/', en: 'https://sbahn.berlin/en/contact' },
    hotlines: [
      { number: '030 297 43333', label: { de: 'Kundentelefon', en: 'Customer line' } },
      { number: '030 29 71 29 71', label: { de: 'WhatsApp', en: 'WhatsApp' } },
    ],
  },
  {
    id: 'sbahnnotfall',
    category: 'transport',
    keywords: {
      de: 'Bahnhof, Sicherheit, Belästigung, Hilfe, Notrufsäule',
      en: 'station, security, harassment, help, emergency call point',
    },
    name: { de: 'S-Bahn: Hilfe am Bahnhof', en: 'S-Bahn: help at the station' },
    desc: {
      de: 'Sicherheit und Hilfe am Bahnhof (3-S-Zentrale), Notrufsäulen und weitere Hotlines.',
      en: 'Security and help at stations (3-S centre), emergency call points and other hotlines.',
    },
    url: 'https://sbahn.berlin/fahren/hilfe-fuer-unterwegs/notruf-hotlines/',
    hotlines: [{ number: '030 297 1055' }],
  },
  {
    id: 'aufzuege',
    category: 'transport',
    keywords: {
      de: 'Aufzug, Fahrstuhl, Lift, Rolltreppe, Rollstuhl, Kinderwagen, barrierefrei',
      en: 'lift, elevator, escalator, wheelchair, pram, stroller, step-free, accessible',
    },
    name: { de: 'Aufzugsstörungen (VBB)', en: 'Lift outages (VBB)' },
    desc: {
      de: 'Live-Liste defekter Aufzüge an U- und S-Bahnhöfen, mit voraussichtlichem Ende. Daten von BrokenLifts (Sozialhelden e.V.). Wichtig mit Rollstuhl oder Kinderwagen.',
      en: 'Live list of broken lifts at U-Bahn and S-Bahn stations, with expected repair dates. Data from BrokenLifts (Sozialhelden e.V.). Useful with a wheelchair or pram.',
    },
    url: {
      de: 'https://www.vbb.de/aufzugsstoerungen/',
      en: 'https://www.vbb.de/en/elevator-malfunctions/',
    },
  },
  {
    id: 'bahn',
    category: 'transport',
    keywords: {
      de: 'Deutsche Bahn, Regionalbahn, RE, ICE, Fernverkehr, Zug, Bahnhof',
      en: 'deutsche bahn, regional train, intercity, train, station',
    },
    name: { de: 'Deutsche Bahn', en: 'Deutsche Bahn' },
    desc: {
      de: 'Regional- und Fernverkehr, Bahnhöfe: Kontaktformulare nach Anliegen.',
      en: 'Regional and long-distance trains, stations: help and contact by topic.',
    },
    url: {
      de: 'https://www.bahn.de/kontakt/serviceanliegen/kontaktformular-nahverkehr-zug',
      en: 'https://int.bahn.de/en/help',
    },
  },

  // Utilities
  {
    id: 'wasser',
    category: 'utilities',
    keywords: {
      de: 'Wasser, Rohrbruch, kein Wasser, Abwasser, Gully, Kanal, Überschwemmung, Hydrant',
      en: 'water, burst pipe, no water, sewage, drain, sewer, flooding, hydrant',
    },
    name: { de: 'Berliner Wasserbetriebe', en: 'Berliner Wasserbetriebe (water)' },
    desc: {
      de: 'Rohrbruch, kein Wasser, Abwasser, verstopfte Gullys. Störungsdienst rund um die Uhr, kostenlos.',
      en: 'Burst pipes, no water, sewage, blocked drains. 24/7 fault service, free of charge.',
    },
    url: 'https://www.bwb.de/de/stoerung-melden.php',
    hotlines: [{ number: '0800 292 75 87' }],
  },
  {
    id: 'strom',
    category: 'utilities',
    keywords: {
      de: 'Strom, Stromausfall, kein Strom, Netz',
      en: 'power, power cut, outage, blackout, electricity',
    },
    name: { de: 'Stromnetz Berlin', en: 'Stromnetz Berlin (power)' },
    desc: {
      de: 'Stromausfall und Störungen im Netz. Rund um die Uhr, kostenlos.',
      en: 'Power cuts and grid faults. 24/7, free of charge.',
    },
    url: 'https://www.stromnetz.berlin/technik-und-innovationen/storungsmanagement/',
    hotlines: [{ number: '0800 211 2525' }],
  },
  {
    id: 'gas',
    category: 'utilities',
    keywords: {
      de: 'Gas, Gasgeruch, riecht nach Gas, Leck',
      en: 'gas, gas smell, smells of gas, leak',
    },
    name: { de: 'Gasgeruch / Gasstörung (NBB)', en: 'Gas smell / gas fault (NBB)' },
    desc: {
      de: 'Bei Gasgeruch: kein Licht schalten, Fenster auf, Haus verlassen, von draußen anrufen. NBB betreibt das Berliner Gasnetz.',
      en: 'If you smell gas: no light switches, open windows, leave the building, call from outside. NBB runs the Berlin gas grid.',
    },
    url: 'https://www.nbb-netzgesellschaft.de/ueber-die-nbb/entstoerungsdienst/richtiges-verhalten-im-fall-von-stoerungen/',
    hotlines: [{ number: '030 7872 72' }],
  },
  {
    id: 'bew',
    category: 'utilities',
    keywords: {
      de: 'Heizung, Fernwärme, Wärme, kalt, Warmwasser',
      en: 'heating, district heating, heat, cold, hot water',
    },
    name: { de: 'Fernwärme (BEW)', en: 'District heating (BEW)' },
    desc: {
      de: 'Störungen bei der Fernwärme der Berliner Energie und Wärme.',
      en: 'Faults in district heating supplied by Berliner Energie und Wärme.',
    },
    url: 'https://www.bew.berlin/stoerungen/',
    hotlines: [{ number: '030 267 45 98' }],
  },

  // Housing: the city-owned companies plus the largest private landlord. Only for their own tenants.
  {
    id: 'degewo',
    category: 'housing',
    keywords: {
      de: 'Vermieter, Wohnung, Reparatur, Schaden, Heizung, Mieter',
      en: 'landlord, flat, apartment, repair, damage, heating, tenant',
    },
    name: { de: 'degewo', en: 'degewo' },
    desc: {
      de: 'Mieterservice; Notfälle rund um die Uhr unter derselben Nummer.',
      en: 'Tenant service; emergencies 24/7 on the same number.',
    },
    url: 'https://www.degewo.de/wohnen-service/zentrale-kundenberatung',
    hotlines: [{ number: '030 26485 5000' }],
  },
  {
    id: 'gesobau',
    category: 'housing',
    keywords: {
      de: 'Vermieter, Wohnung, Reparatur, Schaden, Mieter, App',
      en: 'landlord, flat, apartment, repair, damage, tenant, app',
    },
    name: { de: 'GESOBAU', en: 'GESOBAU' },
    desc: {
      de: 'Mieterservice; Schäden auch über die GESOBAU-App melden.',
      en: 'Tenant service; damage can also be reported in the GESOBAU app.',
    },
    url: 'https://www.gesobau.de/mieterservice/',
  },
  {
    id: 'gewobag',
    category: 'housing',
    keywords: {
      de: 'Vermieter, Wohnung, Reparatur, Schaden, Mieter',
      en: 'landlord, flat, apartment, repair, damage, tenant',
    },
    name: { de: 'Gewobag', en: 'Gewobag' },
    desc: { de: 'Kontakte für Mieterinnen und Mieter.', en: 'Contacts for tenants.' },
    url: 'https://www.gewobag.de/ueber-uns/kontakte/fuer-unsere-mieter/',
  },
  {
    id: 'howoge',
    category: 'housing',
    keywords: {
      de: 'Vermieter, Wohnung, Reparatur, Schaden, Mieter',
      en: 'landlord, flat, apartment, repair, damage, tenant',
    },
    name: { de: 'HOWOGE', en: 'HOWOGE' },
    desc: { de: 'Mieterservice und Kontakt.', en: 'Tenant service and contact.' },
    url: 'https://www.howoge.de/mieterservice/kontakt.html',
  },
  {
    id: 'stadtundland',
    category: 'housing',
    keywords: {
      de: 'Vermieter, Wohnung, Reparatur, Notdienst, Mieter',
      en: 'landlord, flat, apartment, repair, emergency, tenant',
    },
    name: { de: 'STADT UND LAND', en: 'STADT UND LAND' },
    desc: {
      de: 'Zentraler Kundenservice, Notdienst und Kleinreparaturen.',
      en: 'Central customer service, emergencies and small repairs.',
    },
    url: 'https://www.stadtundland.de/kontakt-und-zks',
  },
  {
    id: 'wbm',
    category: 'housing',
    keywords: {
      de: 'Vermieter, Wohnung, Reparatur, Schaden, Mieter',
      en: 'landlord, flat, apartment, repair, damage, tenant',
    },
    name: { de: 'WBM', en: 'WBM' },
    desc: {
      de: 'Reparaturservice: Schäden zentral melden.',
      en: 'Repair service: report damage centrally.',
    },
    url: 'https://www.wbm.de/mieterservice/reparaturservice/',
  },
  {
    id: 'vonovia',
    category: 'housing',
    keywords: {
      de: 'Vermieter, Deutsche Wohnen, Wohnung, Reparatur, Mieter',
      en: 'landlord, deutsche wohnen, flat, apartment, repair, tenant',
    },
    name: { de: 'Vonovia', en: 'Vonovia' },
    desc: {
      de: 'Kundenservice des größten privaten Vermieters in Berlin.',
      en: "Customer service of Berlin's largest private landlord.",
    },
    url: 'https://www.vonovia.de/mein-zuhause/kundenservice',
  },

  // Other complaint offices
  {
    id: 'bereitschaftsdienst',
    category: 'other',
    keywords: {
      de: 'Arzt, krank, Wochenende, nachts, Praxis, 116117',
      en: 'doctor, ill, sick, weekend, night, gp, 116117',
    },
    name: { de: 'Ärztlicher Bereitschaftsdienst', en: 'Out-of-hours doctor' },
    desc: {
      de: 'Wenn die Praxis zu hat und es kein Notfall ist. Bei Lebensgefahr immer 112.',
      en: "When your doctor's practice is closed and it is not an emergency. If life is at risk, always 112.",
    },
    hotlines: [{ number: '116117' }],
  },
  {
    id: 'datenschutz',
    category: 'other',
    keywords: {
      de: 'Datenschutz, DSGVO, Daten, Kamera, Videoüberwachung',
      en: 'data protection, gdpr, privacy, data, camera, cctv',
    },
    name: { de: 'Datenschutzbeschwerde', en: 'Data protection complaint' },
    desc: {
      de: 'Beschwerde bei der Berliner Beauftragten für Datenschutz und Informationsfreiheit.',
      en: 'Complaint to the Berlin Commissioner for Data Protection and Freedom of Information.',
    },
    url: 'https://www.datenschutz-berlin.de/buergerinnen-und-buerger/beschwerde/einreichen-einer-beschwerde/',
  },
  {
    id: 'verbraucherzentrale',
    category: 'other',
    keywords: {
      de: 'Verbraucher, Vertrag, Abzocke, Firma, Kündigung, Rundfunkbeitrag, Energie',
      en: 'consumer, contract, scam, company, cancellation, broadcasting fee, energy',
    },
    name: {
      de: 'Verbraucherzentrale Berlin',
      en: 'Verbraucherzentrale Berlin (consumer advice)',
    },
    desc: {
      de: 'Beratung bei Ärger mit Firmen, Verträgen, Energie und Rundfunkbeitrag. Termine online buchen.',
      en: 'Advice on trouble with companies, contracts, energy and the broadcasting fee. Book appointments online.',
    },
    url: 'https://www.verbraucherzentrale-berlin.de/kontakt',
  },
  {
    id: 'lads',
    category: 'other',
    keywords: {
      de: 'Diskriminierung, Rassismus, Benachteiligung, Antidiskriminierung',
      en: 'discrimination, racism, unfair treatment, equal treatment',
    },
    name: { de: 'Diskriminierung melden', en: 'Report discrimination' },
    desc: {
      de: 'Meldestellen bei Diskriminierung, aus dem Berliner Beratungswegweiser der Landesstelle für Gleichbehandlung.',
      en: "Reporting offices for discrimination, from the Berlin equal-treatment office's guide.",
    },
    url: 'https://www.berlin.de/sen/lads/beratung/meldestellen-fuer-diskriminierung-1498255.php',
  },
  {
    id: 'aekb',
    category: 'other',
    keywords: {
      de: 'Arzt, Ärztin, Behandlungsfehler, Patient, Beschwerde',
      en: 'doctor, malpractice, patient, complaint',
    },
    name: {
      de: 'Ärztekammer: Patientenbeschwerden',
      en: 'Medical association: patient complaints',
    },
    desc: {
      de: 'Beschwerden über Ärztinnen und Ärzte und ihre Behandlung.',
      en: 'Complaints about doctors and their treatment.',
    },
    url: 'https://www.aekb.de/patient-innen/patientenbeschwerden',
  },
  {
    id: 'rak',
    category: 'other',
    keywords: {
      de: 'Anwalt, Anwältin, Rechtsanwalt, Beschwerde',
      en: 'lawyer, attorney, complaint',
    },
    name: { de: 'Rechtsanwaltskammer: Beschwerden', en: 'Bar association: complaints' },
    desc: {
      de: 'Beschwerden über Rechtsanwältinnen und Rechtsanwälte.',
      en: 'Complaints about lawyers.',
    },
    url: 'https://www.rak-berlin.de/anwaltssuche/beschwerdeverfahren/',
  },
  {
    id: 'ihk',
    category: 'other',
    keywords: {
      de: 'Ausbildung, Azubi, Betrieb, Lehre',
      en: 'apprenticeship, apprentice, trainee, employer',
    },
    name: { de: 'IHK: Probleme in der Ausbildung', en: 'IHK: problems in an apprenticeship' },
    desc: {
      de: 'Konflikte im Ausbildungsverhältnis an die IHK Berlin melden.',
      en: 'Report conflicts in an apprenticeship to the Berlin Chamber of Commerce.',
    },
    url: 'https://www.ihk.de/berlin/ausbildung/infos-fuer-ausbildungsbetriebe/rund-ums-ausbildungsverhaeltnis/konflikte-in-der-ausbildung/problem-melden-5776624',
  },
  {
    id: 'machmeldung',
    category: 'other',
    keywords: {
      de: 'Übersicht, Meldestelle, sonstiges',
      en: 'overview, reporting office, other',
    },
    name: { de: 'Mach Meldung!', en: 'Mach Meldung!' },
    desc: {
      de: 'Eine weitere Übersicht über Meldestellen in Berlin.',
      en: 'Another overview of reporting offices in Berlin (in German).',
    },
    url: 'https://www.mach-meldung.org/laender/meldestellen-berlin/',
  },
];

export function urlFor(service: Service, lang: Language): string | undefined {
  if (!service.url) return undefined;
  return typeof service.url === 'string' ? service.url : service.url[lang];
}

/** Digits only; a leading area-code 0 becomes +49. Short numbers (110, 116117) stay as they are. */
export function telHref(number: string): string {
  const digits = number.replace(/[^\d+]/g, '');
  if (digits.startsWith('0')) return `tel:+49${digits.slice(1)}`;
  return `tel:${digits}`;
}
