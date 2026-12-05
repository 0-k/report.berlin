import { MapPin } from 'lucide-react';
import type { Language, Service } from '../types';
import { urlFor } from '../data/services';
import { ui } from '../data/ui';

interface FeaturedSectionProps {
  lang: Language;
  service: Service;
}

export default function FeaturedSection({ lang, service }: FeaturedSectionProps) {
  const t = ui[lang];
  const name = service.name[lang];
  return (
    <section aria-labelledby="featured-title" className="mb-8">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white shadow-lg">
        <h2 id="featured-title" className="text-2xl font-bold mb-3 flex items-center gap-2">
          <MapPin aria-hidden="true" className="w-7 h-7" />
          {t.featured}
        </h2>
        <div className="bg-white rounded-lg p-5 text-gray-900">
          <h3 className="font-bold text-xl mb-2">{name}</h3>
          <p className="text-gray-600 mb-4">{service.desc[lang]}</p>
          <a
            href={urlFor(service, lang)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.featuredCta}: ${name} (${t.opensIn})`}
            className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-lg transition-colors"
          >
            {t.featuredCta} →
          </a>
          <p className="text-sm text-gray-600 mt-3">{t.featuredHint}</p>
        </div>
      </div>
    </section>
  );
}
