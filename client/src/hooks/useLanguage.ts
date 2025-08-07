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

  // Ensure we always have valid translations
  const t: TranslationStrings = translations[currentLanguage] || translations['en'] || {
    home: 'Home',
    services: 'Services', 
    about: 'About',
    contact: 'Contact',
    getQuote: 'Get Quote',
    hero: {
      title: 'Premium Dutch Contractor Services',
      subtitle: 'Excellence in Construction, Cleaning, Landscaping & Moving',
      description: 'Your trusted partner for professional services across the Netherlands.',
      exploreServices: 'Explore Services',
      getQuote: 'Get Quote',
    },
    servicesTitle: 'Our Services',
    servicesSubtitle: 'Comprehensive solutions for all your needs.',
    aboutTitle: 'About Us',
    aboutDescription: 'Professional services you can trust.',
    contactTitle: 'Contact Us',
    contactSubtitle: 'Get in touch today.',
    contactDescription: 'Ready to start your project?',
    learnMore: 'Learn More',
    construction: { title: 'Construction', services: ['General Construction', 'Renovations'] },
    cleaning: { title: 'Cleaning', services: ['Office Cleaning', 'Home Cleaning'] },
    landscaping: { title: 'Landscaping', services: ['Garden Design', 'Maintenance'] },
    moving: { title: 'Moving', services: ['Residential', 'Commercial'] },
    features: {
      excellence: { title: 'Excellence', description: 'Professional quality' },
      oneStop: { title: 'One Stop', description: 'All services' },
      trusted: { title: 'Trusted', description: 'Reliable service' },
    },
    stats: { projects: '500+', clients: '200+', years: '5+' },
    form: {
      firstName: 'First Name', lastName: 'Last Name', email: 'Email',
      phone: 'Phone', service: 'Service', message: 'Message',
      sendMessage: 'Send', servicePlaceholder: 'Select service',
      messagePlaceholder: 'Your message'
    },
    services_options: {
      construction: 'Construction', cleaning: 'Cleaning',
      landscaping: 'Landscaping', moving: 'Moving', multiple: 'Multiple'
    },
    contactInfo: { title: 'Contact', phone: '+31 6 12345678', email: 'info@clentra.nl', location: 'Netherlands' },
    businessHours: { title: 'Hours', weekdays: 'Mon-Fri: 8-18', saturday: 'Sat: 9-16', sunday: 'Sun: Closed' },
    urgentService: { title: 'Urgent?', description: 'Call us now', callNow: 'Call Now' },
    companyDescription: 'Professional services',
    quickLinks: 'Links',
    rights: '© 2025 Clentra B.V.',
    licensed: 'Licensed & Insured'
  };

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
