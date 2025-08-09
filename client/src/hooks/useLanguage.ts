import { useState, useEffect } from 'react';
import { translations, TranslationStrings } from '../lib/i18n';

export function useLanguage() {
  // Always use English as base language since Google Translate will handle translations
  const currentLanguage = 'en';
  
  // Use English translations as base
  const t: TranslationStrings = translations['en'];

  // Keep switchLanguage for compatibility but make it a no-op
  const switchLanguage = (lang: string) => {
    // Google Translate will handle language switching
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement.lang = 'en-US';
    }
  }, []);

  return {
    currentLanguage,
    t,
    switchLanguage,
  };
}
