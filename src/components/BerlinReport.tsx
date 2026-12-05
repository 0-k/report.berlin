import { Building, Droplet, MapPin, Scale, Shield, Train } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { CategoryId } from '../types';
import { CATEGORY_ORDER, FEATURED_ID, LAST_CHECKED, services } from '../data/services';
import { ui } from '../data/ui';
import { useLang } from '../lang';
import ServiceCard from './ServiceCard';
import EmergencyBanner from './EmergencyBanner';
import FeaturedSection from './FeaturedSection';
import LanguageSwitch from './LanguageSwitch';

const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  cityorder: MapPin,
  police: Shield,
  transport: Train,
  utilities: Droplet,
  housing: Building,
  other: Scale,
};

const featured = services.find((s) => s.id === FEATURED_ID);

export default function BerlinReport() {
  const [lang, setLang] = useLang();
  const t = ui[lang];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <header className="mb-8 flex flex-col items-center text-center gap-3">
          <div className="self-end">
            <LanguageSwitch lang={lang} label={t.langLabel} onChange={setLang} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900">{t.title}</h1>
          <p className="text-gray-600 max-w-2xl">{t.subtitle}</p>
        </header>

        <main>
          <EmergencyBanner lang={lang} />

          {featured && <FeaturedSection lang={lang} service={featured} />}

          {CATEGORY_ORDER.map((category) => {
            const Icon = CATEGORY_ICONS[category];
            const items = services.filter((s) => s.category === category && s.id !== FEATURED_ID);
            return (
              <section key={category} aria-labelledby={`cat-${category}`} className="mb-8">
                <h2
                  id={`cat-${category}`}
                  className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <Icon aria-hidden="true" className="w-7 h-7 text-blue-600" />
                  {t.categories[category]}
                </h2>
                {category === 'housing' && (
                  <p className="text-sm text-gray-600 -mt-2 mb-4">{t.housingNote}</p>
                )}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((s) => (
                    <ServiceCard key={s.id} service={s} lang={lang} />
                  ))}
                </div>
              </section>
            );
          })}
        </main>

        <footer className="text-center text-gray-600 text-sm mt-12 space-y-1">
          <p>{t.disclaimer}</p>
          <p>{t.checked(LAST_CHECKED)}</p>
          <p>
            <a className="underline hover:text-gray-900" href="https://www.martinklein.co/">
              {t.by}
            </a>
            {' · '}
            <a className="underline hover:text-gray-900" href="https://www.martinklein.co/privacy/">
              {t.privacy}
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
