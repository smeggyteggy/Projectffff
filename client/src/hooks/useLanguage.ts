import { useState, useEffect } from "react";
import { translations, TranslationStrings } from "../lib/i18n";

export function useLanguage() {
  const [currentLanguage, setCurrentLanguage] = useState<string>(() => {
    if (typeof window === "undefined") return "en";
    const saved = localStorage.getItem("clentra-language");
    return saved && (saved === "en" || saved === "nl") ? saved : "en";
  });

  // Force re-render when language changes
  const [forceRender, setForceRender] = useState(0);
  const [showGoogleTranslateNotification, setShowGoogleTranslateNotification] = useState(false);

  // Use actual translations from the translation system - no hardcoding!
  const t: TranslationStrings =
    translations[currentLanguage] || translations["en"];

  // Check if translation is missing and show Google Translate notification
  const getTranslation = (key: string, fallback?: string): string => {
    try {
      const keys = key.split('.');
      let value: any = t;
      
      for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
          value = value[k];
        } else {
          throw new Error(`Translation missing for key: ${key}`);
        }
      }
      
      if (typeof value === 'string') {
        return value;
      } else {
        throw new Error(`Translation value is not a string for key: ${key}`);
      }
    } catch (error) {
      console.warn(`Translation fallback triggered for key: ${key}`);
      
      // Show Google Translate notification if not already shown
      if (!showGoogleTranslateNotification) {
        setShowGoogleTranslateNotification(true);
        showGoogleTranslateToast();
      }
      
      return fallback || key;
    }
  };

  const showGoogleTranslateToast = () => {
    // Create notification element
    const notification = document.createElement('div');
    notification.id = 'google-translate-notification';
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #2563eb;
      color: white;
      padding: 16px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 10000;
      max-width: 400px;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 14px;
      line-height: 1.4;
    `;
    
    const message = currentLanguage === 'nl' 
      ? 'Some translations are missing. Google Translate is available at the top of the page for additional language support.'
      : 'Sommige vertalingen ontbreken. Google Translate is beschikbaar bovenaan de pagina voor extra taalondersteuning.';
    
    notification.innerHTML = `
      <div style="display: flex; align-items: center; gap: 12px;">
        <div style="flex: 1;">${message}</div>
        <button onclick="this.parentElement.parentElement.remove()" style="background: rgba(255,255,255,0.2); border: none; color: white; padding: 4px 8px; border-radius: 4px; cursor: pointer; font-size: 12px;">✕</button>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 10 seconds
    setTimeout(() => {
      if (document.getElementById('google-translate-notification')) {
        notification.remove();
      }
    }, 10000);
  };

  const activateGoogleTranslate = () => {
    if (typeof window !== "undefined" && window.google && window.google.translate) {
      // Make Google Translate widget visible if hidden
      const googleTranslateElement = document.getElementById('google_translate_element');
      if (googleTranslateElement) {
        googleTranslateElement.style.display = 'block';
        googleTranslateElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const switchLanguage = (lang: string) => {
    if (lang === "en" || lang === "nl") {
      setCurrentLanguage(lang);
      setShowGoogleTranslateNotification(false); // Reset notification state
      
      if (typeof window !== "undefined") {
        localStorage.setItem("clentra-language", lang);
        const langCode = lang === "nl" ? "nl-NL" : "en-US";
        document.documentElement.lang = langCode;
        
        // Remove any existing notification
        const existingNotification = document.getElementById('google-translate-notification');
        if (existingNotification) {
          existingNotification.remove();
        }
        
        // Force complete page reload to ensure all components update
        window.location.reload();
      }
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      document.documentElement.lang =
        currentLanguage === "nl" ? "nl-NL" : "en-US";

      // Listen for language change events to force re-render
      const handleLanguageChange = () => {
        // Force component re-render by updating state
        setForceRender((prev) => prev + 1);
      };

      window.addEventListener("languagechange", handleLanguageChange);
      return () =>
        window.removeEventListener("languagechange", handleLanguageChange);
    }
  }, [currentLanguage]);

  return {
    currentLanguage,
    t,
    getTranslation,
    switchLanguage,
    activateGoogleTranslate,
    showGoogleTranslateNotification,
  };
}
