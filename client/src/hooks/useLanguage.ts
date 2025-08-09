import { useState, useEffect } from 'react';
import { translations, TranslationStrings } from '../lib/i18n';

export function useLanguage() {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  
  // Use English translations as base - Google Translate will translate the rendered content
  const t: TranslationStrings = translations['en'];

  // Keep switchLanguage for compatibility but make it a no-op since Google Translate handles this
  const switchLanguage = (lang: string) => {
    setCurrentLanguage(lang);
    // Google Translate will handle the actual translation
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement.lang = 'en';
      
      // Listen for Google Translate language changes
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
            const bodyClasses = document.body.className;
            if (bodyClasses.includes('translated-ltr') || bodyClasses.includes('translated-rtl')) {
              // Page is being translated
              console.log('Google Translate is active');
            }
          }
        });
      });
      
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['class']
      });
      
      return () => observer.disconnect();
    }
  }, []);

  return {
    currentLanguage,
    t,
    switchLanguage,
  };
}
