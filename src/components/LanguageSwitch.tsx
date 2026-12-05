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
    <div role="group" aria-label={label} className="inline-flex border-2 border-ink bg-white">
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          lang={o.value}
          aria-pressed={lang === o.value}
          aria-label={o.long}
          onClick={() => lang !== o.value && onChange(o.value)}
          className={`px-2.5 py-0.5 font-display text-base font-extrabold tracking-wider transition-colors ${
            lang === o.value ? 'bg-ink text-white' : 'text-ink hover:bg-signal'
          }`}
        >
          {o.short}
        </button>
      ))}
    </div>
  );
}
