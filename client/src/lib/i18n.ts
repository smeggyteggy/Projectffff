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
    description: string;
    services: string[];
  };
  
  cleaning: {
    title: string;
    description: string;
    services: string[];
  };
  
  landscaping: {
    title: string;
    description: string;
    services: string[];
  };
  
  moving: {
    title: string;
    description: string;
    services: string[];
  };

  // Moving service specific translations
  movingProcess: string;
  movingProcessDesc: string;
  assessment: string;
  assessmentDesc: string;
  packing: string;
  packingDesc: string;
  movingDesc: string;
  setup: string;
  setupDesc: string;
  readyToMove: string;
  movingQuoteDesc: string;
  freeMovingQuote: string;

  // Landscaping service specific translations
  yearRoundCare: string;
  seasonalMaintenance: string;
  spring: string;
  gardenCleanup: string;
  plantingPrep: string;
  fertilization: string;
  summer: string;
  irrigationSetup: string;
  lawnCare: string;
  pestControl: string;
  fall: string;
  leafRemoval: string;
  plantProtection: string;
  winterPrep: string;
  winter: string;
  treeCare: string;
  gardenPlanning: string;
  hardscapeMaintenance: string;
  transformOutdoorSpace: string;
  landscapingConsultation: string;
  freeConsultation: string;
  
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
  
  // Missing translation keys
  contactForQuote: string;
  readyToStart: string;
  
  // Footer
  companyDescription: string;
  footerDescription: string;
  quickLinks: string;
  allServices: string;
  rights: string;
  licensed: string;
  rating: string;
  available247: string;
  privacyPolicy: string;
  termsOfService: string;

  // New sections
  projects: string;
  careers: string;
  csr: string;

  // Services Page
  servicesPage: {
    title: string;
    subtitle: string;
    availableServices: string;
    keyFeatures: string;
    construction: {
      description: string;
      features: string[];
    };
    cleaning: {
      description: string;
      features: string[];
    };
    landscaping: {
      description: string;
      features: string[];
    };
    moving: {
      description: string;
      features: string[];
    };
    cta: {
      title: string;
      description: string;
    };
  };

  // About Page
  aboutPage: {
    title: string;
    subtitle: string;
    experience: string;
    badges: {
      certified: string;
      insured: string;
      rated: string;
    };
    story: {
      title: string;
      paragraph1: string;
      paragraph2: string;
      paragraph3: string;
      cta: string;
    };
    achievements: {
      title: string;
      subtitle: string;
      satisfaction: string;
    };
    values: {
      title: string;
      subtitle: string;
      excellence: {
        title: string;
        description: string;
      };
      reliability: {
        title: string;
        description: string;
      };
      customer: {
        title: string;
        description: string;
      };
      innovation: {
        title: string;
        description: string;
      };
    };
    team: {
      title: string;
      subtitle: string;
      founder: {
        role: string;
        description: string;
      };
      operations: {
        role: string;
        description: string;
      };
      construction: {
        role: string;
        description: string;
      };
    };
    cta: {
      title: string;
      description: string;
      services: string;
    };
  };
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
      description: "Professional construction & renovation services",
      services: ["Renovations", "New Construction", "Repairs", "Project Management"]
    },
    
    cleaning: {
      title: "Cleaning",
      description: "Comprehensive cleaning solutions",
      services: ["House Cleaning", "Office Cleaning", "Deep Cleaning", "Window Cleaning"]
    },
    
    landscaping: {
      title: "Landscaping",
      description: "Expert landscaping & garden care",
      services: ["Garden Design", "Lawn Care", "Tree Services", "Maintenance"]
    },
    
    moving: {
      title: "Moving",
      description: "Stress-free relocation services",
      services: ["Local Moving", "Long Distance", "Packing", "Storage"]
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
      years: "10+ Years"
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
      phone: "+31 (6) 86131907",
      email: "info@clentra.nl",
      location: "Operetteweg 21R, 1323 VK, Almere"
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
    allServices: "All Services",
    rating: "Rating",
    licensed: "Licensed & Insured",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",
    footerDescription: "Professional multiservice contractor delivering excellence in construction, cleaning, landscaping, and moving services throughout the Netherlands.",
    available247: "24/7 Available",
    rights: "© 2025 Clentra B.V. All rights reserved.",

    // New sections
    projects: "Projects",
    careers: "Careers",
    csr: "CSR",
    contactForQuote: "Contact us today for a free consultation and detailed quote for your construction needs.",
    readyToStart: "Ready to Start Your Construction Project?",
    ourGallery: "Our Project Gallery",
    viewProject: "View Project",
    qualityFeatures: "Quality Features",
    processTitle: "Our Construction Process",
    processSubtitle: "From initial consultation to project completion, we follow a proven process to ensure exceptional results.",

    servicesPage: {
      title: "Our Professional Services",
      subtitle: "Comprehensive solutions across four key sectors, delivered with expertise and reliability you can trust.",
      availableServices: "Available Services",
      keyFeatures: "Key Features",
      construction: {
        description: "Professional construction services from skilled craftsmen with years of experience in residential and commercial projects.",
        features: [
          "Certified construction professionals",
          "Quality materials and workmanship",
          "Project management from start to finish",
          "Fully insured and licensed work"
        ]
      },
      cleaning: {
        description: "Comprehensive cleaning solutions for homes, offices, and specialized surfaces with eco-friendly products.",
        features: [
          "Eco-friendly cleaning products",
          "Flexible scheduling options",
          "Trained and insured staff",
          "Satisfaction guarantee"
        ]
      },
      landscaping: {
        description: "Transform your outdoor spaces with our expert landscaping and garden maintenance services.",
        features: [
          "Custom garden design",
          "Seasonal maintenance programs",
          "Sustainable practices",
          "Plant care expertise"
        ]
      },
      moving: {
        description: "Stress-free relocation services with careful handling of your belongings and professional packing.",
        features: [
          "Professional packing materials",
          "Careful handling of valuables",
          "Storage solutions available",
          "Timely and reliable service"
        ]
      },
      cta: {
        title: "Ready to Get Started?",
        description: "Contact us today for a free consultation and personalized quote for your project."
      }
    },

    // Moving service specific translations
    movingProcess: "Our Moving Process",
    movingProcessDesc: "We follow a systematic approach to ensure your move is stress-free and efficient.",
    assessment: "Assessment",
    assessmentDesc: "We evaluate your moving needs and provide a detailed plan.",
    packing: "Packing",
    packingDesc: "Professional packing using quality materials to protect your belongings.",
    movingDesc: "Safe transportation of your items to the new location.",
    setup: "Setup",
    setupDesc: "Unpacking and arranging your belongings in your new space.",
    readyToMove: "Ready to Move?",
    movingQuoteDesc: "Contact us today for a personalized moving quote and consultation.",
    freeMovingQuote: "Get Free Moving Quote",

    // Landscaping service specific translations
    yearRoundCare: "Year-Round Garden Care",
    seasonalMaintenance: "Seasonal Maintenance Programs",
    spring: "Spring",
    gardenCleanup: "Garden Cleanup",
    plantingPrep: "Planting Preparation",
    fertilization: "Fertilization",
    summer: "Summer",
    irrigationSetup: "Irrigation Setup",
    lawnCare: "Lawn Care",
    pestControl: "Pest Control",
    fall: "Fall",
    leafRemoval: "Leaf Removal",
    plantProtection: "Plant Protection",
    winterPrep: "Winter Preparation",
    winter: "Winter",
    treeCare: "Tree Care",
    gardenPlanning: "Garden Planning",
    hardscapeMaintenance: "Hardscape Maintenance",
    transformOutdoorSpace: "Transform Your Outdoor Space",
    landscapingConsultation: "Contact us today for expert landscaping consultation and design services.",
    freeConsultation: "Get Free Consultation",

    aboutPage: {
      title: "About Clentra B.V.",
      subtitle: "Your trusted Dutch multiservice contractor with a commitment to excellence, reliability, and customer satisfaction.",
      experience: "Years of Experience",
      badges: {
        certified: "Certified Professional",
        insured: "Fully Insured",
        rated: "5-Star Rated"
      },
      story: {
        title: "Our Story",
        paragraph1: "Founded in the heart of Amsterdam, Clentra B.V. was born from a simple vision: to provide comprehensive, reliable services that meet all of our clients' needs under one roof. What started as a small team of dedicated professionals has grown into a trusted multiservice contractor serving clients throughout the Netherlands.",
        paragraph2: "Our journey began with construction services, but we quickly recognized the need for integrated solutions. Today, we offer construction, cleaning, landscaping, and moving services, all delivered with the same commitment to quality and customer satisfaction that has defined us from the beginning.",
        paragraph3: "With over 500 completed projects and 200+ satisfied clients, we've built our reputation on trust, quality, and reliability. Every member of our team shares our commitment to excellence, ensuring that every project, regardless of size, receives the attention and expertise it deserves.",
        cta: "Partner With Us"
      },
      achievements: {
        title: "Our Achievements",
        subtitle: "Numbers that speak to our commitment to excellence and customer satisfaction.",
        satisfaction: "Customer Satisfaction"
      },
      values: {
        title: "Our Core Values",
        subtitle: "The principles that guide every aspect of our work and define who we are as a company.",
        excellence: {
          title: "Professional Excellence",
          description: "We maintain the highest standards in every project, using quality materials and proven techniques."
        },
        reliability: {
          title: "Trust & Reliability",
          description: "Our clients count on us to deliver on time, within budget, and to their exact specifications."
        },
        customer: {
          title: "Customer Focus",
          description: "Every decision we make is centered around providing exceptional value and service to our clients."
        },
        innovation: {
          title: "Innovation",
          description: "We embrace new technologies and methods to deliver better, more efficient solutions."
        }
      },
      team: {
        title: "Meet Our Team",
        subtitle: "The experienced professionals who make Clentra B.V. your trusted partner for all your service needs.",
        founder: {
          role: "Founder & CEO",
          description: "With over 15 years in the industry, Jan leads our team with a vision for excellence and customer satisfaction."
        },
        operations: {
          role: "Operations Manager",
          description: "Maria ensures smooth operations across all our services, maintaining quality and efficiency."
        },
        construction: {
          role: "Construction Manager",
          description: "Pieter brings 20+ years of construction expertise, leading our building and renovation projects."
        }
      },
      cta: {
        title: "Ready to Work Together?",
        description: "Join the 200+ satisfied clients who trust Clentra B.V. for their service needs.",
        services: "View Services"
      }
    }
  },
  
  nl: {
    home: "Home",
    services: "Diensten",
    about: "Over Ons",
    contact: "Contact",
    getQuote: "Offerte Aanvragen",
    
    hero: {
      title: "Uw All-in-One Partner",
      subtitle: "voor Bouw, Schoonmaak, Tuinonderhoud & Verhuizingen",
      description: "Clentra B.V. is een vertrouwde Nederlandse multidienst aannemer die premium oplossingen levert in vier essentiële sectoren. Professioneel, betrouwbaar en uitgebreide diensten afgestemd op uw behoeften.",
      exploreServices: "Ontdek Diensten",
      getQuote: "Offerte Aanvragen",
    },
    
    servicesTitle: "Onze Professionele Diensten",
    servicesSubtitle: "Uitgebreide oplossingen in vier belangrijke sectoren, geleverd met expertise en betrouwbaarheid waar u op kunt vertrouwen.",
    learnMore: "Meer Informatie",
    
    construction: {
      title: "Bouw",
      description: "Professionele bouw- en renovatiediensten",
      services: ["Renovaties", "Nieuwbouw", "Reparaties", "Projectmanagement"]
    },
    
    cleaning: {
      title: "Schoonmaak",
      description: "Uitgebreide schoonmaakoplossingen",
      services: ["Huisschoonmaak", "Kantoorschoonmaak", "Grondige Reiniging", "Glaswassen"]
    },
    
    landscaping: {
      title: "Tuinonderhoud",
      description: "Deskundige tuinonderhoud & -verzorging",
      services: ["Tuinontwerp", "Gazononderhoud", "Boomverzorging", "Onderhoud"]
    },
    
    moving: {
      title: "Verhuizen",
      description: "Stressvrije verhuisdiensten",
      services: ["Lokale Verhuizing", "Lange Afstand", "Inpakken", "Opslag"]
    },
    
    aboutTitle: "Waarom Kiezen voor Clentra B.V.?",
    aboutDescription: "Als vertrouwde Nederlandse multidienst aannemer zijn we er trots op uitzonderlijke kwaliteit te leveren in al onze dienstensectoren. Onze uitgebreide aanpak betekent dat u één betrouwbare partner krijgt voor al uw behoeften.",
    
    features: {
      excellence: {
        title: "Professionele Excellentie",
        description: "Gecertificeerde professionals met jarenlange ervaring in het leveren van premium kwaliteit werk in alle servicegebieden."
      },
      oneStop: {
        title: "Eén-Stop Oplossing",
        description: "Vier gespecialiseerde diensten onder één dak betekent eenvoudiger coördinatie, betere communicatie en consistente kwaliteit."
      },
      trusted: {
        title: "Vertrouwd & Betrouwbaar",
        description: "Volledig verzekerd en gebonden met bewezen track record van betrouwbaarheid en klanttevredenheid door heel Nederland."
      },
    },
    
    stats: {
      projects: "500+ Projecten",
      clients: "200+ Tevreden Klanten",
      years: "10+ Jaar"
    },
    
    contactTitle: "Krijg Uw Gratis Offerte",
    contactSubtitle: "Klaar om uw project te starten? Neem vandaag contact met ons op voor een gepersonaliseerde offerte en consultatie.",
    contactDescription: "Klaar om uw project te starten? Neem vandaag contact met ons op voor een gepersonaliseerde offerte en consultatie.",
    
    form: {
      firstName: "Voornaam",
      lastName: "Achternaam",
      email: "E-mail",
      phone: "Telefoon",
      service: "Benodigde Dienst",
      message: "Projectdetails",
      sendMessage: "Bericht Versturen",
      servicePlaceholder: "Selecteer een dienst",
      messagePlaceholder: "Beschrijf uw projectvereisten..."
    },
    
    services_options: {
      construction: "Bouw",
      cleaning: "Schoonmaak",
      landscaping: "Tuinonderhoud",
      moving: "Verhuizing & Relocatie",
      multiple: "Meerdere Diensten"
    },
    
    contactInfo: {
      title: "Contactinformatie",
      phone: "+31 (6) 86131907",
      email: "info@clentra.nl",
      location: "Operetteweg 21R, 1323 VK, Almere"
    },
    
    businessHours: {
      title: "Openingstijden",
      weekdays: "Maandag - Vrijdag: 8:00 - 18:00",
      saturday: "Zaterdag: 9:00 - 16:00",
      sunday: "Zondag: Alleen Spoedgevallen"
    },
    
    urgentService: {
      title: "Directe Service Nodig?",
      description: "Voor urgente verzoeken of spoeddiensten, bel ons direct. We zijn er om te helpen!",
      callNow: "Bel Nu"
    },
    
    companyDescription: "Clentra B.V. is uw vertrouwde Nederlandse multidienst aannemer, die premium oplossingen levert voor bouw, schoonmaak, tuinonderhoud en verhuisdiensten. Professioneel, betrouwbaar en uitgebreid.",
    quickLinks: "Snelle Links",
    allServices: "Alle Diensten",
    rating: "Beoordeling",
    licensed: "Gelicentieerd & Verzekerd",
    available247: "24/7 Beschikbaar",
    rights: "© 2025 Clentra B.V. Alle rechten voorbehouden.",

    privacyPolicy: "Privacybeleid",
    termsOfService: "Servicevoorwaarden",
    
    readyToStart: "Klaar om Uw Bouwproject te Starten?",
    contactForQuote: "Neem vandaag contact met ons op voor een gratis consultatie en gedetailleerde offerte voor uw bouwbehoeften.",
    ourGallery: "Onze Projectgalerij",
    viewProject: "Project Bekijken",
    qualityFeatures: "Kwaliteitskenmerken",
    processTitle: "Ons Bouwproces",
    processSubtitle: "Van eerste consultatie tot projectafronding, volgen we een bewezen proces om uitzonderlijke resultaten te garanderen.",
    
    servicesPage: {
      title: "Onze Professionele Diensten",
      subtitle: "Uitgebreide oplossingen in vier belangrijke sectoren, geleverd met expertise en betrouwbaarheid waar u op kunt vertrouwen.",
      availableServices: "Beschikbare Diensten",
      keyFeatures: "Belangrijke Kenmerken",
      construction: {
        description: "Professionele bouwdiensten van ervaren vakmensen met jarenlange ervaring in residentiële en commerciële projecten.",
        features: [
          "Gecertificeerde bouwprofessionals",
          "Kwaliteitsmaterialen en vakmanschap",
          "Projectmanagement van begin tot eind",
          "Volledig verzekerd en gelicentieerd werk"
        ]
      },
      cleaning: {
        description: "Uitgebreide schoonmaakoplossingen voor huizen, kantoren en gespecialiseerde oppervlakken met milieuvriendelijke producten.",
        features: [
          "Milieuvriendelijke schoonmaakproducten",
          "Flexibele planning opties",
          "Getraind en verzekerd personeel",
          "Tevredenheidsgarantie"
        ]
      },
      landscaping: {
        description: "Transformeer uw buitenruimtes met onze deskundige tuinonderhoud en tuinverzorgingsdiensten.",
        features: [
          "Aangepast tuinontwerp",
          "Seizoensgebonden onderhoudsprogramma's",
          "Duurzame praktijken",
          "Plantenverzorging expertise"
        ]
      },
      moving: {
        description: "Stressvrije verhuisdiensten met zorgvuldige behandeling van uw bezittingen en professionele verpakking.",
        features: [
          "Professionele verpakkingsmaterialen",
          "Zorgvuldige behandeling van waardevolle spullen",
          "Opslagoplossingen beschikbaar",
          "Tijdige en betrouwbare service"
        ]
      },
      cta: {
        title: "Klaar om te Beginnen?",
        description: "Neem vandaag contact met ons op voor een gratis consultatie en gepersonaliseerde offerte voor uw project."
      }
    },

    aboutPage: {
      title: "Over Clentra B.V.",
      subtitle: "Uw vertrouwde Nederlandse multidienst aannemer met een toewijding aan excellentie, betrouwbaarheid en klanttevredenheid.",
      experience: "Jaar Ervaring",
      badges: {
        certified: "Gecertificeerd Professional",
        insured: "Volledig Verzekerd",
        rated: "5-Sterren Beoordeeld"
      },
      story: {
        title: "Ons Verhaal",
        paragraph1: "Opgericht in het hart van Amsterdam, werd Clentra B.V. geboren uit een eenvoudige visie: uitgebreide, betrouwbare diensten leveren die alle behoeften van onze klanten onder één dak vervullen. Wat begon als een klein team van toegewijde professionals is uitgegroeid tot een vertrouwde multidienst aannemer die klanten door heel Nederland bedient.",
        paragraph2: "Onze reis begon met bouwdiensten, maar we herkenden al snel de behoefte aan geïntegreerde oplossingen. Vandaag bieden we bouw-, schoonmaak-, tuinonderhoud- en verhuisdiensten, allemaal geleverd met dezelfde toewijding aan kwaliteit en klanttevredenheid die ons vanaf het begin heeft gedefinieerd.",
        paragraph3: "Met meer dan 500 afgeronde projecten en 200+ tevreden klanten hebben we onze reputatie opgebouwd op vertrouwen, kwaliteit en betrouwbaarheid. Elk lid van ons team deelt onze toewijding aan excellentie, waardoor elk project, ongeacht de grootte, de aandacht en expertise krijgt die het verdient.",
        cta: "Partner Met Ons"
      },
      achievements: {
        title: "Onze Prestaties",
        subtitle: "Cijfers die spreken van onze toewijding aan excellentie en klanttevredenheid.",
        satisfaction: "Klanttevredenheid"
      },
      values: {
        title: "Onze Kernwaarden",
        subtitle: "De principes die elk aspect van ons werk begeleiden en definiëren wie we zijn als bedrijf.",
        excellence: {
          title: "Professionele Excellentie",
          description: "We handhaven de hoogste standaarden in elk project, met kwaliteitsmaterialen en bewezen technieken."
        },
        reliability: {
          title: "Vertrouwen & Betrouwbaarheid",
          description: "Onze klanten rekenen op ons om op tijd, binnen budget en volgens hun exacte specificaties te leveren."
        },
        customer: {
          title: "Klantgerichtheid",
          description: "Onze klanten staan centraal in alles wat we doen, van eerste contact tot projectafronding."
        },
        innovation: {
          title: "Innovatie & Kwaliteit",
          description: "We blijven op de hoogte van de nieuwste technieken en materialen om de beste resultaten te garanderen."
        }
      },
      team: {
        title: "Ontmoet Ons Team",
        subtitle: "De professionals achter onze succesvolle projecten",
        founder: {
          role: "Oprichter & CEO",
          description: "Leidt het bedrijf met visie en toewijding aan excellentie in alle servicegebieden."
        },
        operations: {
          role: "Operationeel Manager",
          description: "Zorgt voor soepele projectuitvoering en klanttevredenheid in alle diensten."
        },
        construction: {
          role: "Hoofdaannemer",
          description: "Brengt jarenlange expertise in bouw en renovatie naar elk project."
        }
      },
      cta: {
        title: "Klaar om Samen te Werken?",
        description: "Ontdek waarom honderden klanten Clentra B.V. vertrouwen voor hun project behoeften.",
        services: "Bekijk Onze Diensten"
      }
    },

    // Moving service specific translations (Dutch)
    movingProcess: "Ons Verhuisproces",
    movingProcessDesc: "We volgen een systematische aanpak om ervoor te zorgen dat uw verhuis stressvrij en efficiënt verloopt.",
    assessment: "Beoordeling",
    assessmentDesc: "We evalueren uw verhuisbehoeften en verstrekken een gedetailleerd plan.",
    packing: "Inpakken",
    packingDesc: "Professioneel inpakken met kwaliteitsmaterialen om uw bezittingen te beschermen.",
    movingDesc: "Veilig transport van uw spullen naar de nieuwe locatie.",
    setup: "Inrichting",
    setupDesc: "Uitpakken en arrangeren van uw bezittingen in uw nieuwe ruimte.",
    readyToMove: "Klaar om te Verhuizen?",
    movingQuoteDesc: "Neem vandaag contact met ons op voor een gepersonaliseerde verhuisofferte en consultatie.",
    freeMovingQuote: "Krijg Gratis Verhuisofferte",

    // Landscaping service specific translations (Dutch)
    yearRoundCare: "Jaarrond Tuinverzorging",
    seasonalMaintenance: "Seizoensgebonden Onderhoudsprogramma's",
    spring: "Lente",
    gardenCleanup: "Tuinopruiming",
    plantingPrep: "Plantvoorbereiding",
    fertilization: "Bemesting",
    summer: "Zomer",
    irrigationSetup: "Irrigatie Installatie",
    lawnCare: "Gazonverzorging",
    pestControl: "Ongediertebestrijding",
    fall: "Herfst",
    leafRemoval: "Bladverwijdering",
    plantProtection: "Plantbescherming",
    winterPrep: "Wintervoorbereiding",
    winter: "Winter",
    treeCare: "Boomverzorging",
    gardenPlanning: "Tuinplanning",
    hardscapeMaintenance: "Hardscape Onderhoud",
    transformOutdoorSpace: "Transformeer Uw Buitenruimte",
    landscapingConsultation: "Neem vandaag contact met ons op voor deskundige tuinarchitectuur consultatie en ontwerpservices.",
    freeConsultation: "Krijg Gratis Consultatie",

    // New sections
    projects: "Projecten",
    careers: "Carrières",
    csr: "MVO",
    
    // Footer - missing translation
    footerDescription: "Professionele multidienst aannemer die excellentie levert in bouw, schoonmaak, tuinonderhoud en verhuisdiensten door heel Nederland."
  }
};
