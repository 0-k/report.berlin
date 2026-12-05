import { useMemo, useRef, useState } from 'react';
import { CATEGORY_ORDER, FEATURED_ID, LAST_CHECKED, services, urlFor } from '../data/services';
import { ui } from '../data/ui';
import { useLang } from '../lang';
import { matches } from '../search';
import EmergencyStrip from './EmergencyStrip';
import LanguageSwitch from './LanguageSwitch';
import ServiceRow from './ServiceRow';
import { CloseIcon, ExternalIcon, SearchIcon } from './icons';

const featured = services.find((s) => s.id === FEATURED_ID);

export default function BerlinReport() {
  const [lang, setLang] = useLang();
  const [query, setQuery] = useState('');
  const resultsRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const t = ui[lang];

  const searching = query.trim() !== '';
  const visible = useMemo(() => services.filter((s) => matches(s, query)), [query]);
  const sections = CATEGORY_ORDER.map((category) => ({
    category,
    items: visible.filter((s) => s.category === category),
  })).filter((s) => s.items.length > 0);

  return (
    <>
      <EmergencyStrip t={t} />

      <header className="mx-auto max-w-5xl px-4 pb-10 pt-6 md:pt-8">
        <div className="flex items-center justify-between gap-4">
          <p className="font-display text-2xl font-extrabold tracking-tight">
            report<span className="text-muted">.berlin</span>
          </p>
          <LanguageSwitch lang={lang} label={t.langLabel} onChange={setLang} />
        </div>

        <h1 className="mt-10 font-display text-[clamp(3.25rem,11vw,7.5rem)] font-extrabold uppercase leading-[0.88] tracking-tight md:mt-14">
          {t.headline}
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{t.lead}</p>

        <div role="search" className="relative mt-7 max-w-2xl">
          <label htmlFor="q" className="sr-only">
            {t.searchLabel}
          </label>
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2" />
          <input
            id="q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            ref={inputRef}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setQuery('');
              if (e.key === 'Enter') {
                // Close the phone keyboard and show the results.
                e.currentTarget.blur();
                resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            placeholder={t.searchPlaceholder}
            autoComplete="off"
            enterKeyHint="search"
            className="h-14 w-full appearance-none border-[3px] border-ink bg-white pl-12 pr-12 text-lg placeholder:text-muted/80 focus:shadow-[6px_6px_0_theme(colors.signal)] focus:outline-none md:h-16 md:text-xl"
          />
          {searching && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label={t.clearSearch}
              className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center hover:bg-signal"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          )}
        </div>

        {featured && (
          <p className="mt-6 max-w-2xl border-l-[6px] border-signal pl-4 leading-relaxed">
            <span className="mr-2 font-display font-extrabold uppercase tracking-wider">
              {t.ruleLabel}
            </span>
            {t.rule}{' '}
            <a
              href={urlFor(featured, lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-semibold underline decoration-signal decoration-[3px] underline-offset-4 hover:bg-signal"
            >
              {t.ruleLink}
              <ExternalIcon className="h-4 w-4" />
              <span className="sr-only"> ({t.opensIn})</span>
            </a>
          </p>
        )}
      </header>

      <div aria-hidden="true" className="tape" />

      <main ref={resultsRef} className="mx-auto max-w-5xl scroll-mt-2 px-4 pb-16">
        {searching ? (
          <p
            aria-live="polite"
            className="pt-6 font-display text-lg font-semibold uppercase tracking-wider text-muted"
          >
            {t.results(visible.length)}
          </p>
        ) : (
          <nav aria-label={t.jumpTo} className="pt-6">
            <ul className="flex flex-wrap gap-2">
              {CATEGORY_ORDER.map((c) => (
                <li key={c}>
                  <a
                    href={`#cat-${c}`}
                    className="block border-2 border-ink px-3 py-1 font-display text-base font-semibold uppercase tracking-wider transition-colors hover:bg-signal"
                  >
                    {t.categoriesShort[c]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {searching && visible.length === 0 && (
          <div className="mt-6 border-[3px] border-ink bg-white p-5">
            <p className="font-display text-2xl font-extrabold uppercase">{t.noResults}</p>
            <p className="mt-1 text-muted">{t.noResultsHint}</p>
          </div>
        )}

        {sections.map(({ category, items }) => (
          <section
            key={category}
            id={`cat-${category}`}
            aria-labelledby={`cat-${category}-title`}
            className="scroll-mt-4 pt-10"
          >
            <h2
              id={`cat-${category}-title`}
              className="flex items-baseline gap-3 border-t-[3px] border-ink pt-3 font-display text-3xl font-extrabold uppercase leading-none tracking-tight md:text-4xl"
            >
              <span
                aria-hidden="true"
                className="text-xl font-semibold tabular-nums text-muted md:text-2xl"
              >
                {String(CATEGORY_ORDER.indexOf(category) + 1).padStart(2, '0')}
              </span>
              {t.categories[category]}
            </h2>
            {category === 'housing' && <p className="mt-2 text-sm text-muted">{t.housingNote}</p>}
            <ul className="divide-y divide-ink/15">
              {items.map((s) => (
                <ServiceRow
                  key={s.id}
                  service={s}
                  lang={lang}
                  t={t}
                  featured={s.id === FEATURED_ID}
                />
              ))}
            </ul>
          </section>
        ))}
      </main>

      <footer className="border-t-[3px] border-ink">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-6 text-sm text-muted">
          <p>{t.disclaimer}</p>
          <p>{t.checked(LAST_CHECKED)}</p>
          <p className="mt-2 text-ink">
            <a
              className="underline underline-offset-2 hover:bg-signal"
              href="https://www.martinklein.co/"
            >
              {t.by}
            </a>
            {' · '}
            <a
              className="underline underline-offset-2 hover:bg-signal"
              href={lang === 'de' ? 'https://www.martinklein.co/datenschutz/' : 'https://www.martinklein.co/privacy/'}
            >
              {t.privacy}
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
