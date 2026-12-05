import type { Language, Service } from '../types';
import { telHref, urlFor } from '../data/services';
import type { UiText } from '../data/ui';
import { ExternalIcon, PhoneIcon } from './icons';

interface ServiceRowProps {
  service: Service;
  lang: Language;
  t: UiText;
  featured?: boolean;
}

export default function ServiceRow({ service, lang, t, featured = false }: ServiceRowProps) {
  const name = service.name[lang];
  const url = urlFor(service, lang);

  return (
    <li
      id={service.id}
      className="grid gap-x-8 gap-y-3 py-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-start"
    >
      <div className="max-w-2xl">
        <h3 className="text-lg font-semibold leading-snug">
          {name}
          {featured && (
            <span className="ml-2 inline-block -translate-y-px bg-signal px-1.5 align-middle font-display text-xs font-extrabold uppercase tracking-wider">
              {t.featuredTag}
            </span>
          )}
        </h3>
        <p className="mt-1 text-[15px] leading-relaxed text-muted">{service.desc[lang]}</p>
      </div>
      <div className="flex flex-wrap gap-2 md:max-w-sm md:justify-end">
        {service.hotlines?.map((h) => (
          <a
            key={h.number}
            href={telHref(h.number)}
            aria-label={`${t.call} ${name}${h.label ? ` (${h.label[lang]})` : ''}: ${h.number}`}
            className="inline-flex items-center gap-1.5 whitespace-nowrap border-2 border-ink bg-white px-3 py-1.5 text-[15px] font-semibold tabular-nums transition-colors hover:bg-signal"
          >
            <PhoneIcon className="h-4 w-4" />
            {h.label && <span className="font-normal text-muted">{h.label[lang]}</span>}
            {h.number}
          </a>
        ))}
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.open}: ${name} (${t.opensIn})`}
            className="inline-flex items-center gap-1.5 whitespace-nowrap border-2 border-ink bg-ink px-3 py-1.5 text-[15px] font-semibold text-white transition-colors hover:bg-signal hover:text-ink"
          >
            {t.open}
            <ExternalIcon className="h-4 w-4" />
          </a>
        )}
      </div>
    </li>
  );
}
