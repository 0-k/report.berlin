import type { Language, Service } from '../types';
import { telHref, urlFor } from '../data/services';
import { ui } from '../data/ui';

interface ServiceCardProps {
  service: Service;
  lang: Language;
}

export default function ServiceCard({ service, lang }: ServiceCardProps) {
  const t = ui[lang];
  const Icon = service.icon;
  const name = service.name[lang];
  const url = urlFor(service, lang);

  return (
    <article className="flex h-full flex-col rounded-lg border-2 border-gray-200 bg-white p-4 hover:shadow-md transition-shadow">
      <div className="flex flex-1 items-start gap-3">
        <Icon aria-hidden="true" className="w-6 h-6 mt-1 flex-shrink-0 text-blue-600" />
        <div className="flex flex-1 flex-col">
          <h3 className="font-semibold text-lg mb-1">{name}</h3>
          <p className="text-gray-600 text-sm mb-3 flex-1">{service.desc[lang]}</p>
          <div className="flex flex-wrap gap-2">
            {service.hotlines?.map((h) => (
              <a
                key={h.number}
                href={telHref(h.number)}
                aria-label={`${t.call} ${name}${h.label ? ` (${h.label[lang]})` : ''}: ${h.number}`}
                className="inline-block rounded border-2 border-blue-600 px-3 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-50 transition-colors"
              >
                {h.label ? `${h.label[lang]}: ` : ''}
                {h.number}
              </a>
            ))}
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.open}: ${name} (${t.opensIn})`}
                className="inline-block rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
              >
                {t.open} →
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
