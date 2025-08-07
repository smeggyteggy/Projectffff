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
    emergency: string;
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
    rights: "© 2024 Clentra B.V. All rights reserved.",
    licensed: "Licensed & Insured Contractor - Netherlands"
  },
  da: {
    home: "Hjem",
    services: "Tjenester",
    about: "Om os",
    contact: "Kontakt",
    getQuote: "Få Tilbud",
    
    hero: {
      title: "Din Alt-i-Én Partner",
      subtitle: "til Byggeri, Rengøring, Haveanlæg og Flytning",
      description: "Clentra B.V. er en pålidelig hollandsk multiservice entreprenør, der leverer premium løsninger på tværs af fire væsentlige sektorer. Professionelle, pålidelige og omfattende tjenester skræddersyet til dine behov.",
      exploreServices: "Udforsk Tjenester",
      getQuote: "Få Tilbud",
    },
    
    servicesTitle: "Vores Professionelle Tjenester",
    servicesSubtitle: "Omfattende løsninger på tværs af fire nøglesektorer, leveret med ekspertise og pålidelighed, du kan stole på.",
    learnMore: "Læs Mere",
    
    construction: {
      title: "Byggeri",
      services: [
        "Byggearbejdshjælpere",
        "Renoveringer",
        "Maleri og Flisering",
        "Skræddersyede Løsninger"
      ],
    },
    
    cleaning: {
      title: "Rengøring",
      services: [
        "Kontor og Erhverv",
        "Bolig og Skoler",
        "Solpanel og Glas",
        "Ind-/Udflytningsrengøring"
      ],
    },
    
    landscaping: {
      title: "Haveanlæg",
      services: [
        "Havedesign",
        "Havevedligeholdelse",
        "Sæsonpleje",
        "Skræddersyede Projekter"
      ],
    },
    
    moving: {
      title: "Flytning",
      services: [
        "Boligflytninger",
        "Kontorflytninger",
        "Student- og Seniorflytninger",
        "Pakketjenester"
      ],
    },
    
    aboutTitle: "Hvorfor Vælge Clentra B.V.?",
    aboutDescription: "Som en pålidelig hollandsk multiservice entreprenør er vi stolte af at levere enestående kvalitet på tværs af alle vores servicesektorer. Vores omfattende tilgang betyder, at du får én pålidelig partner til alle dine behov.",
    
    features: {
      excellence: {
        title: "Professionel Ekspertise",
        description: "Certificerede fagfolk med års erfaring i at levere førsteklasses kvalitetsarbejde på tværs af alle serviceområder."
      },
      oneStop: {
        title: "Alt-i-Én Løsning",
        description: "Fire specialiserede tjenester under ét tag betyder lettere koordinering, bedre kommunikation og konsekvent kvalitet."
      },
      trusted: {
        title: "Pålidelig og Troværdig",
        description: "Fuldt forsikret og obligeret med en dokumenteret track record for pålidelighed og kundetilfredshed i hele Holland."
      },
    },
    
    stats: {
      projects: "500+ Projekter",
      clients: "200+ Tilfredse Kunder",
      years: "5+ År"
    },
    
    contactTitle: "Få Dit Gratis Tilbud",
    contactSubtitle: "Klar til at starte dit projekt? Kontakt os i dag for et personligt tilbud og konsultation.",
    
    form: {
      firstName: "Fornavn",
      lastName: "Efternavn",
      email: "E-mail",
      phone: "Telefon",
      service: "Ønsket Tjeneste",
      message: "Projektdetaljer",
      sendMessage: "Send Besked",
      servicePlaceholder: "Vælg en tjeneste",
      messagePlaceholder: "Beskriv venligst dine projektkrav..."
    },
    
    services_options: {
      construction: "Byggeri",
      cleaning: "Rengøring",
      landscaping: "Haveanlæg",
      moving: "Flytning og Relokation",
      multiple: "Flere Tjenester"
    },
    
    contactInfo: {
      title: "Kontaktinformation",
      phone: "+31 20 123 4567",
      email: "info@clentra.nl",
      location: "Amsterdam, Holland"
    },
    
    businessHours: {
      title: "Åbningstider",
      weekdays: "Mandag - Fredag: 08:00 - 18:00",
      saturday: "Lørdag: 09:00 - 16:00",
      sunday: "Søndag: Kun Akutservice"
    },
    
    urgentService: {
      title: "Brug for Øjeblikkelig Service?",
      description: "For hastesager eller akutservice, ring til os direkte. Vi er her for at hjælpe!",
      callNow: "Ring Nu"
    },
    
    companyDescription: "Clentra B.V. er din pålidelige hollandske multiservice entreprenør, der leverer premium løsninger inden for byggeri, rengøring, haveanlæg og flyttetjenester. Professionel, pålidelig og omfattende.",
    quickLinks: "Hurtige Links",
    rights: "© 2024 Clentra B.V. Alle rettigheder forbeholdes.",
    licensed: "Licenseret og Forsikret Entreprenør - Holland"
  }
};
