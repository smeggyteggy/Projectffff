import { translations, TranslationStrings } from "../lib/i18n";

export function useLanguage() {
  // Simplified - just return English translations and let Google Translate handle the rest
  const t: TranslationStrings = translations;

  const activateGoogleTranslate = () => {
    if (typeof window !== "undefined") {
      const googleTranslateElement = document.getElementById('google_translate_element');
      if (googleTranslateElement) {
        googleTranslateElement.style.display = 'block';
        googleTranslateElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return {
    t,
    activateGoogleTranslate,
  };
}
