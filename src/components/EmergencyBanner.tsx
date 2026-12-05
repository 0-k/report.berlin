import { AlertCircle, Phone } from 'lucide-react';
import type { Language } from '../types';
import { ui } from '../data/ui';

export default function EmergencyBanner({ lang }: { lang: Language }) {
  const t = ui[lang];
  const numbers = [
    { number: '112', title: t.fire, when: t.fireWhen },
    { number: '110', title: t.police, when: t.policeWhen },
  ];
  return (
    <section aria-labelledby="emergency-title" className="mb-8">
      <div className="bg-red-600 rounded-lg p-4 md:p-6 text-white shadow-xl border-4 border-red-700">
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle aria-hidden="true" className="w-8 h-8 md:w-10 md:h-10 flex-shrink-0" />
          <div>
            <h2 id="emergency-title" className="text-2xl md:text-3xl font-bold">
              {t.emergencyTitle}
            </h2>
            <p className="text-base md:text-xl mt-1">{t.emergencyLead}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {numbers.map((n) => (
            <a
              key={n.number}
              href={`tel:${n.number}`}
              aria-label={`${t.call} ${n.number}: ${n.title}`}
              className="bg-white text-red-700 p-3 md:p-6 rounded-lg hover:bg-gray-100 transition-colors text-center shadow-lg"
            >
              <Phone aria-hidden="true" className="hidden md:block w-8 h-8 mx-auto mb-2" />
              <div className="text-3xl font-bold mb-1">{n.number}</div>
              <div className="text-sm md:text-lg font-semibold leading-tight">{n.title}</div>
              <div className="hidden md:block text-sm mt-1">{n.when}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
