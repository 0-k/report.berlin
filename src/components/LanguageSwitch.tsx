import type { Language } from '../types';

interface LanguageSwitchProps {
  lang: Language;
  label: string;
  onChange: (lang: Language) => void;
}

const OPTIONS: { value: Language; short: string; long: string }[] = [
  { value: 'de', short: 'DE', long: 'Deutsch' },
  { value: 'en', short: 'EN', long: 'English' },
];

export default function LanguageSwitch({ lang, label, onChange }: LanguageSwitchProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex rounded-lg border-2 border-gray-300 bg-white p-0.5"
    >
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          lang={o.value}
          aria-pressed={lang === o.value}
          aria-label={o.long}
          onClick={() => lang !== o.value && onChange(o.value)}
          className={`px-3 py-1 rounded-md text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${
            lang === o.value ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          {o.short}
        </button>
      ))}
    </div>
  );
}
