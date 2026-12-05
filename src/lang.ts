import { useEffect, useState } from 'react';
import type { Language } from './types';
import { ui } from './data/ui';

const STORAGE_KEY = 'lang';

/** ?lang= in the URL wins, then the last choice, then the browser language. */
export function pickLang(): Language {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (fromUrl === 'de' || fromUrl === 'en') return fromUrl;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'de' || stored === 'en') return stored;
  } catch {
    /* storage unavailable */
  }
  return /^de\b/i.test(window.navigator.language || '') ? 'de' : 'en';
}

export function useLang(): [Language, (lang: Language) => void] {
  const [lang, setLangState] = useState<Language>(pickLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = ui[lang].docTitle;
  }, [lang]);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable */
    }
  };

  return [lang, setLang];
}
