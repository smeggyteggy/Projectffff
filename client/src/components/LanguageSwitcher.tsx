import { useLanguage } from "@/hooks/useLanguage";
import { useState } from "react";

export default function LanguageSwitcher() {
  const { currentLanguage, switchLanguage } = useLanguage();
  const [isAnimating, setIsAnimating] = useState(false);

  const handleLanguageChange = (lang: string) => {
    if (lang === currentLanguage) return;
    
    setIsAnimating(true);
    switchLanguage(lang);
    
    // Reset animation state after animation completes
    setTimeout(() => {
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full p-1 border border-white/20">
      <button
        onClick={() => handleLanguageChange("en")}
        className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
          currentLanguage === "en"
            ? "text-white bg-clentra-accent shadow-lg scale-105"
            : "text-white/70 hover:text-white hover:bg-white/10"
        } ${isAnimating && currentLanguage === "en" ? "animate-pulse" : ""}`}
        data-testid="lang-en"
      >
        <span className="text-lg">🇺🇸</span>
        <span>EN</span>
      </button>
      <button
        onClick={() => handleLanguageChange("nl")}
        className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
          currentLanguage === "nl"
            ? "text-white bg-clentra-accent shadow-lg scale-105"
            : "text-white/70 hover:text-white hover:bg-white/10"
        } ${isAnimating && currentLanguage === "nl" ? "animate-pulse" : ""}`}
        data-testid="lang-nl"
      >
        <span className="text-lg">🇳🇱</span>
        <span>NL</span>
      </button>
    </div>
  );
}