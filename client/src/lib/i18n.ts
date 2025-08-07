export interface TranslationStrings {
  // Navigation
  home: string;
  services: string;
  about: string;
  contact: string;
  getQuote: string;
  
  // Hero Section
  hero: {
    title: string;
    subtitle: string;
    description: string;
    exploreServices: string;
    getQuote: string;
  };
  
  // Services
  servicesTitle: string;
  servicesSubtitle: string;
  learnMore: string;
  
  construction: {
    title: string;
    services: string[];
  };
  
  cleaning: {
    title: string;
    services: string[];
  };
  
  landscaping: {
    title: string;
    services: string[];
  };
  
  moving: {
    title: string;
    services: string[];
  };
  
  // About
  aboutTitle: string;
  aboutDescription: string;
  
  features: {
    excellence: {
      title: string;
      description: string;
    };
    oneStop: {
      title: string;
      description: string;
    };
    trusted: {
      title: string;
      description: string;
    };
  };
  
  stats: {
    projects: string;
    clients: string;
    years: string;
  };
  
  // Contact
  contactTitle: string;
  contactSubtitle: string;
  contactDescription: string;
  
  form: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    service: string;
    message: string;
    sendMessage: string;
    servicePlaceholder: string;
    messagePlaceholder: string;
  };
  
  services_options: {
    construction: string;
    cleaning: string;
    landscaping: string;
    moving: string;
    multiple: string;
  };
  
  contactInfo: {
    title: string;
    phone: string;
    email: string;
    location: string;
  };
  
  businessHours: {
    title: string;
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  
  urgentService: {
    title: string;
    description: string;
    callNow: string;
  };
  
  // Footer
  companyDescription: string;
  quickLinks: string;
  rights: string;
  licensed: string;
}

export const translations: Record<string, TranslationStrings> = {
  en: {
    home: "Home",
    services: "Services",
    about: "About",
    contact: "Contact",
    getQuote: "Get Quote",
    
    hero: {
      title: "Your All-in-One Partner",
      subtitle: "for Construction, Cleaning, Landscaping & Relocation",
      description: "Clentra B.V. is a trusted Dutch multiservice contractor delivering premium solutions across four essential sectors. Professional, reliable, and comprehensive services tailored to your needs.",
      exploreServices: "Explore Services",
      getQuote: "Get Quote",
    },
    
    servicesTitle: "Our Professional Services",
    servicesSubtitle: "Comprehensive solutions across four key sectors, delivered with expertise and reliability you can trust.",
    learnMore: "Learn More",
    
    construction: {
      title: "Construction",
      services: [
        "Construction Work Helpers",
        "Renovations",
        "Painting & Tiling",
        "Custom Solutions"
      ],
    },
    
    cleaning: {
      title: "Cleaning",
      services: [
        "Office & Commercial",
        "Residential & Schools",
        "Solar Panel & Glass",
        "Move-in/Move-out"
      ],
    },
    
    landscaping: {
      title: "Landscaping",
      services: [
        "Garden Design",
        "Garden Maintenance",
        "Seasonal Care",
        "Custom Projects"
      ],
    },
    
    moving: {
      title: "Moving",
      services: [
        "Residential Moves",
        "Office Relocations",
        "Student & Senior Moves",
        "Packing Services"
      ],
    },
    
    aboutTitle: "Why Choose Clentra B.V.?",
    aboutDescription: "As a trusted Dutch multiservice contractor, we pride ourselves on delivering exceptional quality across all our service sectors. Our comprehensive approach means you get one reliable partner for all your needs.",
    
    features: {
      excellence: {
        title: "Professional Excellence",
        description: "Certified professionals with years of experience delivering premium quality work across all service areas."
      },
      oneStop: {
        title: "One-Stop Solution",
        description: "Four specialized services under one roof means easier coordination, better communication, and consistent quality."
      },
      trusted: {
        title: "Trusted & Reliable",
        description: "Fully insured and bonded with a proven track record of reliability and customer satisfaction throughout the Netherlands."
      },
    },
    
    stats: {
      projects: "500+ Projects",
      clients: "200+ Happy Clients",
      years: "5+ Years"
    },
    
    contactTitle: "Get Your Free Quote",
    contactSubtitle: "Ready to start your project? Contact us today for a personalized quote and consultation.",
    contactDescription: "Ready to start your project? Contact us today for a personalized quote and consultation.",
    
    form: {
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email",
      phone: "Phone",
      service: "Service Needed",
      message: "Project Details",
      sendMessage: "Send Message",
      servicePlaceholder: "Select a service",
      messagePlaceholder: "Please describe your project requirements..."
    },
    
    services_options: {
      construction: "Construction",
      cleaning: "Cleaning",
      landscaping: "Landscaping",
      moving: "Moving & Relocation",
      multiple: "Multiple Services"
    },
    
    contactInfo: {
      title: "Contact Information",
      phone: "+31 20 123 4567",
      email: "info@clentra.nl",
      location: "Amsterdam, Netherlands"
    },
    
    businessHours: {
      title: "Business Hours",
      weekdays: "Monday - Friday: 8:00 AM - 6:00 PM",
      saturday: "Saturday: 9:00 AM - 4:00 PM",
      sunday: "Sunday: Emergency Only"
    },
    
    urgentService: {
      title: "Need Immediate Service?",
      description: "For urgent requests or emergency services, call us directly. We're here to help!",
      callNow: "Call Now"
    },
    
    companyDescription: "Clentra B.V. is your trusted Dutch multiservice contractor, delivering premium solutions across construction, cleaning, landscaping, and relocation services. Professional, reliable, and comprehensive.",
    quickLinks: "Quick Links",
    rights: "© 2025 Clentra B.V. All rights reserved.",
    licensed: "Licensed & Insured Contractor - Netherlands"
  },
  nl: {
    home: "Home",
    services: "Diensten",
    about: "Over Ons",
    contact: "Contact",
    getQuote: "Offerte Aanvragen",
    
    hero: {
      title: "Uw Alles-in-Één Partner",
      subtitle: "voor Bouw, Schoonmaak, Tuinonderhoud & Verhuizingen",
      description: "Clentra B.V. is een betrouwbare Nederlandse multiservice aannemer die premium oplossingen levert in vier essentiële sectoren. Professioneel, betrouwbaar en uitgebreide diensten op maat voor uw behoeften.",
      exploreServices: "Ontdek Diensten",
      getQuote: "Offerte Aanvragen",
    },
    
    servicesTitle: "Onze Professionele Diensten",
    servicesSubtitle: "Uitgebreide oplossingen in vier kerngebieden, geleverd met expertise en betrouwbaarheid waarop u kunt vertrouwen.",
    learnMore: "Meer Informatie",
    
    construction: {
      title: "Bouw",
      services: [
        "Bouwvakkers",
        "Renovaties",
        "Schilderen & Tegelen",
        "Op Maat Gemaakte Oplossingen"
      ],
    },
    
    cleaning: {
      title: "Schoonmaak",
      services: [
        "Kantoor & Commercieel",
        "Woningen & Scholen",
        "Zonnepanelen & Glas",
        "In-/Uithuisschoonmaak"
      ],
    },
    
    landscaping: {
      title: "Tuinonderhoud",
      services: [
        "Tuinontwerp",
        "Tuinonderhoud",
        "Seizoensverzorging",
        "Op Maat Gemaakte Projecten"
      ],
    },
    
    moving: {
      title: "Verhuizen",
      services: [
        "Woningverhuizingen",
        "Kantoorverhuizingen",
        "Student- & Seniorenverhuizingen",
        "Inpakservice"
      ],
    },
    
    aboutTitle: "Waarom Kiezen voor Clentra B.V.?",
    aboutDescription: "Als betrouwbare Nederlandse multiservice aannemer zijn we trots op het leveren van uitzonderlijke kwaliteit in al onze servicebereiken. Onze uitgebreide aanpak betekent dat u één betrouwbare partner krijgt voor al uw behoeften.",
    
    features: {
      excellence: {
        title: "Professionele Excellentie",
        description: "Gecertificeerde professionals met jaren ervaring in het leveren van premium kwaliteitswerk in alle servicebereiken."
      },
      oneStop: {
        title: "Alles-in-Één Oplossing",
        description: "Vier gespecialiseerde diensten onder één dak betekent eenvoudigere coördinatie, betere communicatie en consistente kwaliteit."
      },
      trusted: {
        title: "Betrouwbaar & Vertrouwd",
        description: "Volledig verzekerd en gebonden met een bewezen track record van betrouwbaarheid en klanttevredenheid door heel Nederland."
      },
    },
    
    stats: {
      projects: "500+ Projecten",
      clients: "200+ Tevreden Klanten",
      years: "5+ Jaar"
    },
    
    contactTitle: "Krijg Uw Gratis Offerte",
    contactSubtitle: "Klaar om uw project te starten? Neem vandaag contact met ons op voor een gepersonaliseerde offerte en consultatie.",
    contactDescription: "Klaar om uw project te starten? Neem vandaag contact met ons op voor een gepersonaliseerde offerte en consultatie.",
    
    form: {
      firstName: "Voornaam",
      lastName: "Achternaam",
      email: "E-mail",
      phone: "Telefoon",
      service: "Gewenste Dienst",
      message: "Projectdetails",
      sendMessage: "Verstuur Bericht",
      servicePlaceholder: "Selecteer een dienst",
      messagePlaceholder: "Beschrijf alstublieft uw projectvereisten..."
    },
    
    services_options: {
      construction: "Bouw",
      cleaning: "Schoonmaak",
      landscaping: "Tuinonderhoud",
      moving: "Verhuizen & Relocatie",
      multiple: "Meerdere Diensten"
    },
    
    contactInfo: {
      title: "Contactinformatie",
      phone: "+31 20 123 4567",
      email: "info@clentra.nl",
      location: "Amsterdam, Nederland"
    },
    
    businessHours: {
      title: "Openingstijden",
      weekdays: "Maandag - Vrijdag: 08:00 - 18:00",
      saturday: "Zaterdag: 09:00 - 16:00",
      sunday: "Zondag: Alleen Spoedgevallen"
    },
    
    urgentService: {
      title: "Directe Service Nodig?",
      description: "Voor urgente verzoeken of spoeddiensten, bel ons direct. We zijn er om te helpen!",
      callNow: "Bel Nu"
    },
    
    companyDescription: "Clentra B.V. is uw betrouwbare Nederlandse multiservice aannemer, die premium oplossingen levert voor bouw, schoonmaak, tuinonderhoud en verhuisdiensten. Professioneel, betrouwbaar en uitgebreid.",
    quickLinks: "Snelle Links",
    rights: "© 2025 Clentra B.V. Alle rechten voorbehouden.",
    licensed: "Gelicenseerd & Verzekerd Aannemer - Nederland"
  }
};
