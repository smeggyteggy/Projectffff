import { useState, useEffect } from 'react';
import { translations, TranslationStrings } from '../lib/i18n';

export function useLanguage() {
  const [currentLanguage, setCurrentLanguage] = useState<string>(() => {
    const saved = localStorage.getItem('clentra-language');
    return saved || 'en';
  });

  const t: TranslationStrings = translations[currentLanguage];

  const switchLanguage = (lang: string) => {
    setCurrentLanguage(lang);
    localStorage.setItem('clentra-language', lang);
    // Set proper language codes for HTML lang attribute
    const langCode = lang === 'nl' ? 'nl-NL' : 'en-US';
    document.documentElement.lang = langCode;
  };

  useEffect(() => {
    document.documentElement.lang = currentLanguage;
  }, [currentLanguage]);

  return {
    currentLanguage,
    t,
    switchLanguage,
  };
}
