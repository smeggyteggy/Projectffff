import { useState, useEffect } from 'react';
import { translations, TranslationStrings } from '../lib/i18n';

export function useLanguage() {
  const [currentLanguage, setCurrentLanguage] = useState<string>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = localStorage.getItem('clentra-language');
    return saved && (saved === 'en' || saved === 'nl') ? saved : 'en';
  });

  // Force re-render when language changes
  const [forceRender, setForceRender] = useState(0);

  // Use actual translations from the translation system - no hardcoding!
  const t: TranslationStrings = translations[currentLanguage] || translations['en'];


  const switchLanguage = (lang: string) => {
    if (lang === 'en' || lang === 'nl') {
      setCurrentLanguage(lang);
      if (typeof window !== 'undefined') {
        localStorage.setItem('clentra-language', lang);
        const langCode = lang === 'nl' ? 'nl-NL' : 'en-US';
        document.documentElement.lang = langCode;
        // Force re-render by triggering a state change
        window.dispatchEvent(new Event('languagechange'));
      }
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement.lang = currentLanguage === 'nl' ? 'nl-NL' : 'en-US';
      
      // Listen for language change events to force re-render
      const handleLanguageChange = () => {
        // Force component re-render by updating state
        setForceRender(prev => prev + 1);
      };
      
      window.addEventListener('languagechange', handleLanguageChange);
      return () => window.removeEventListener('languagechange', handleLanguageChange);
    }
  }, [currentLanguage]);

  return {
    currentLanguage,
    t,
    switchLanguage,
  };
}
