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
  ourGallery: string;
  viewProject: string;

  // Main Service Category Translations
  cleaningService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
    };
    overview: {
      title: string;
      description: string;
    };
  };

  constructionService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
    };
    overview: {
      title: string;
      description: string;
    };
  };

  landscapingService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
    };
    overview: {
      title: string;
      description: string;
    };
  };

  movingService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
    };
    overview: {
      title: string;
      description: string;
    };
  };

  // Common buttons
  commonButtons: {
    getQuote: string;
    callNow: string;
    learnMore: string;
  };
  qualityFeatures: string;
  processTitle: string;
  processSubtitle: string;

  // CSR Page
  csrPage: {
    hero: {
      badge: string;
      title: string;
      description: string;
      learnImpact: string;
    };
    framework: {
      title: string;
      subtitle: string;
      environmental: {
        title: string;
        description: string;
        initiatives: string[];
      };
      community: {
        title: string;
        description: string;
        initiatives: string[];
      };
      employee: {
        title: string;
        description: string;
        initiatives: string[];
      };
      ethical: {
        title: string;
        description: string;
        initiatives: string[];
      };
    };
    environmental: {
      title: string;
      subtitle: string;
      wasteReduction: {
        title: string;
        description: string;
        impact: string;
      };
      waterConservation: {
        title: string;
        description: string;
        impact: string;
      };
      greenLandscaping: {
        title: string;
        description: string;
        impact: string;
      };
      renewableEnergy: {
        title: string;
        description: string;
        impact: string;
      };
    };
    community: {
      title: string;
      subtitle: string;
      projects: {
        garden: {
          title: string;
          description: string;
          impact: string;
        };
        housing: {
          title: string;
          description: string;
          impact: string;
        };
        schools: {
          title: string;
          description: string;
          impact: string;
        };
      };
    };
    goals: {
      title: string;
      subtitle: string;
      carbonNeutral: {
        title: string;
        description: string;
        target: string;
      };
      sustainableMaterials: {
        title: string;
        description: string;
        target: string;
      };
      zeroWaste: {
        title: string;
        description: string;
        target: string;
      };
      communityInvestment: {
        title: string;
        description: string;
        target: string;
      };
      progress: string;
    };
    serviceImpact: {
      title: string;
      subtitle: string;
      construction: {
        title: string;
        description: string;
      };
      cleaning: {
        title: string;
        description: string;
      };
      landscaping: {
        title: string;
        description: string;
      };
      moving: {
        title: string;
        description: string;
      };
    };
    cta: {
      title: string;
      description: string;
      startProject: string;
      viewServices: string;
    };
  };

  // Careers Page
  careersPage: {
    hero: {
      badge: string;
      title: string;
      description: string;
      applyNow: string;
    };
    values: {
      title: string;
      subtitle: string;
      excellence: {
        title: string;
        description: string;
      };
      collaboration: {
        title: string;
        description: string;
      };
      growth: {
        title: string;
        description: string;
      };
      customerFocus: {
        title: string;
        description: string;
      };
    };
    benefits: {
      title: string;
      subtitle: string;
      salary: {
        title: string;
        description: string;
      };
      health: {
        title: string;
        description: string;
      };
      career: {
        title: string;
        description: string;
      };
      workLife: {
        title: string;
        description: string;
      };
      vehicle: {
        title: string;
        description: string;
      };
      training: {
        title: string;
        description: string;
      };
    };
    positions: {
      title: string;
      subtitle: string;
      constructionManager: {
        title: string;
        department: string;
        type: string;
        description: string;
        requirements: string[];
      };
      cleaningSpecialist: {
        title: string;
        department: string;
        type: string;
        description: string;
        requirements: string[];
      };
      landscapeDesigner: {
        title: string;
        department: string;
        type: string;
        description: string;
        requirements: string[];
      };
      movingCoordinator: {
        title: string;
        department: string;
        type: string;
        description: string;
        requirements: string[];
      };
      customerService: {
        title: string;
        department: string;
        type: string;
        description: string;
        requirements: string[];
      };
      qualityInspector: {
        title: string;
        department: string;
        type: string;
        description: string;
        requirements: string[];
      };
      location: string;
      requirements: string;
      applyPosition: string;
    };
    application: {
      title: string;
      subtitle: string;
      email: {
        title: string;
        description: string;
      };
      phone: {
        title: string;
        description: string;
      };
      visitOffice: string;
    };
  };

  // Projects Page
  projectsPage: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
    };
    categories: {
      title: string;
      subtitle: string;
      construction: {
        title: string;
        count: string;
        description: string;
      };
      cleaning: {
        title: string;
        count: string;
        description: string;
      };
      landscaping: {
        title: string;
        count: string;
        description: string;
      };
      moving: {
        title: string;
        count: string;
        description: string;
      };
    };
    featured: {
      title: string;
      subtitle: string;
      projects: {
        officeRenovation: {
          title: string;
          category: string;
          location: string;
          description: string;
          services: string[];
        };
        gardenDesign: {
          title: string;
          category: string;
          location: string;
          description: string;
          services: string[];
        };
        relocation: {
          title: string;
          category: string;
          location: string;
          description: string;
          services: string[];
        };
        hospitalCleaning: {
          title: string;
          category: string;
          location: string;
          description: string;
          services: string[];
        };
        residential: {
          title: string;
          category: string;
          location: string;
          description: string;
          services: string[];
        };
        shopping: {
          title: string;
          category: string;
          location: string;
          description: string;
          services: string[];
        };
      };
    };
    cta: {
      title: string;
      description: string;
      startProject: string;
      viewServices: string;
    };
  };

  // Individual Service Pages

  // Bathroom Remodel Service
  bathroomRemodelService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      modern: {
        title: string;
        description: string;
      };
      plumbing: {
        title: string;
        description: string;
      };
      waterproof: {
        title: string;
        description: string;
      };
      fixtures: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // House Cleaning Service
  houseCleaningService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      thorough: {
        title: string;
        description: string;
      };
      flexible: {
        title: string;
        description: string;
      };
      trusted: {
        title: string;
        description: string;
      };
      supplies: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Office Cleaning Service
  officeCleaningService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      professional: {
        title: string;
        description: string;
      };
      schedule: {
        title: string;
        description: string;
      };
      health: {
        title: string;
        description: string;
      };
      customized: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Deep Cleaning Service
  deepCleaningService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      comprehensive: {
        title: string;
        description: string;
      };
      detailed: {
        title: string;
        description: string;
      };
      equipment: {
        title: string;
        description: string;
      };
      satisfaction: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Move In/Out Cleaning Service
  moveInOutCleaningService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      thorough: {
        title: string;
        description: string;
      };
      flexible: {
        title: string;
        description: string;
      };
      efficient: {
        title: string;
        description: string;
      };
      guarantee: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // School Cleaning Service
  schoolCleaningService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      safe: {
        title: string;
        description: string;
      };
      schedule: {
        title: string;
        description: string;
      };
      health: {
        title: string;
        description: string;
      };
      experienced: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Disinfecting Service
  disinfectingService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      medical: {
        title: string;
        description: string;
      };
      certified: {
        title: string;
        description: string;
      };
      safe: {
        title: string;
        description: string;
      };
      thorough: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Floor Cleaning Service
  floorCleaningService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      specialized: {
        title: string;
        description: string;
      };
      equipment: {
        title: string;
        description: string;
      };
      restoration: {
        title: string;
        description: string;
      };
      maintenance: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Glass Washing Service
  glassWashingService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      crystal: {
        title: string;
        description: string;
      };
      safety: {
        title: string;
        description: string;
      };
      equipment: {
        title: string;
        description: string;
      };
      reliable: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Solar Panel Cleaning Service
  solarPanelCleaningService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      efficiency: {
        title: string;
        description: string;
      };
      specialized: {
        title: string;
        description: string;
      };
      safe: {
        title: string;
        description: string;
      };
      maintenance: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Housekeeping Service
  housekeepingService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      regular: {
        title: string;
        description: string;
      };
      trustworthy: {
        title: string;
        description: string;
      };
      customized: {
        title: string;
        description: string;
      };
      reliable: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Painting Service
  paintingService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      quality: {
        title: string;
        description: string;
      };
      color: {
        title: string;
        description: string;
      };
      preparation: {
        title: string;
        description: string;
      };
      cleanup: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Renovations Service
  renovationsService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      comprehensive: {
        title: string;
        description: string;
      };
      design: {
        title: string;
        description: string;
      };
      quality: {
        title: string;
        description: string;
      };
      timeline: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Construction Work Helpers Service
  constructionWorkHelpersService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      skilled: {
        title: string;
        description: string;
      };
      flexible: {
        title: string;
        description: string;
      };
      reliable: {
        title: string;
        description: string;
      };
      safety: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Garden Design Service
  gardenDesignService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      custom: {
        title: string;
        description: string;
      };
      seasonal: {
        title: string;
        description: string;
      };
      expert: {
        title: string;
        description: string;
      };
      plants: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Garden Maintenance Service
  gardenMaintenanceService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      regular: {
        title: string;
        description: string;
      };
      expert: {
        title: string;
        description: string;
      };
      irrigation: {
        title: string;
        description: string;
      };
      seasonal: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Moving Services
  localResidentialMovesService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      local: {
        title: string;
        description: string;
      };
      equipment: {
        title: string;
        description: string;
      };
      handling: {
        title: string;
        description: string;
      };
      timing: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  officeBusinessRelocationsService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      minimal: {
        title: string;
        description: string;
      };
      coordination: {
        title: string;
        description: string;
      };
      equipment: {
        title: string;
        description: string;
      };
      planning: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  packingFurnitureService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      professional: {
        title: string;
        description: string;
      };
      materials: {
        title: string;
        description: string;
      };
      assembly: {
        title: string;
        description: string;
      };
      protection: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  seniorRelocationService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      compassionate: {
        title: string;
        description: string;
      };
      coordination: {
        title: string;
        description: string;
      };
      support: {
        title: string;
        description: string;
      };
      gentle: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  studentMovesService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      affordable: {
        title: string;
        description: string;
      };
      flexible: {
        title: string;
        description: string;
      };
      quick: {
        title: string;
        description: string;
      };
      storage: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Landscaping Services  
  landscapingOthersService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      comprehensive: {
        title: string;
        description: string;
      };
      design: {
        title: string;
        description: string;
      };
      maintenance: {
        title: string;
        description: string;
      };
      expertise: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Cleaning Services
  cleaningOthersService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      specialized: {
        title: string;
        description: string;
      };
      equipment: {
        title: string;
        description: string;
      };
      flexible: {
        title: string;
        description: string;
      };
      quality: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
    };
  };

  // Construction Services
  constructionOthersService: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      getQuote: string;
      callNow: string;
    };
    overview: {
      title: string;
      description: string;
    };
    services: string[];
    features: {
      expertise: {
        title: string;
        description: string;
      };
      quality: {
        title: string;
        description: string;
      };
      licensed: {
        title: string;
        description: string;
      };
      timeline: {
        title: string;
        description: string;
      };
    };
    process: {
      title: string;
      subtitle: string;
    };
    cta: {
      title: string;
      description: string;
      getQuote: string;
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

    // Home Page Sections
    homePage: {
      whyChoose: {
        title: "Why Choose Clentra?",
        subtitle: "Discover what makes us the preferred choice for multiservice solutions",
        reliableService: {
          title: "Reliable Service",
          description: "On-time delivery and consistent quality"
        }
      },
      testimonials: {
        title: "What Our Clients Say",
        subtitle: "Don't just take our word for it - hear from our satisfied customers across the Netherlands",
        clients: {
          maria: {
            name: "Maria van der Berg",
            role: "Homeowner",
            text: "Clentra transformed our home with their excellent construction work. Professional, reliable, and the quality exceeded our expectations!"
          },
          jan: {
            name: "Jan Bakker",
            role: "Business Owner",
            text: "Their cleaning service is outstanding. My office has never looked better. The team is thorough and always on time."
          },
          sophie: {
            name: "Sophie de Vries",
            role: "Property Manager",
            text: "From moving to landscaping, Clentra handles all our property needs. One call, multiple services - it's that simple!"
          },
          erik: {
            name: "Erik Jansen",
            role: "Homeowner",
            text: "Their landscaping team created our dream garden. Beautiful design, quality work, and excellent customer service throughout."
          },
          lisa: {
            name: "Lisa Vermeer",
            role: "Restaurant Owner",
            text: "Helped us relocate our restaurant efficiently. Professional moving service with care for our equipment. Highly recommended!"
          }
        }
      },
      trustedPartner: {
        title: "Your Trusted Partner Since 2015",
        subtitle: "With over 10 years of experience serving clients across the Netherlands, Clentra B.V. has built a reputation for excellence, reliability, and customer satisfaction.",
        features: {
          licensed: {
            title: "Fully Licensed & Insured",
            description: "Complete protection for your peace of mind"
          },
          rated: {
            title: "5-Star Rated Service",
            description: "Consistently excellent customer satisfaction"
          },
          experienced: {
            title: "Experienced Professionals",
            description: "Years of expertise across all service areas"
          },
          guarantee: {
            title: "Satisfaction Guarantee",
            description: "We stand behind our work 100%"
          }
        },
        buttons: {
          getFreeQuote: "Get Free Quote",
          viewServices: "View Our Services"
        }
      }
    },

    // Contact Page Sections
    contactPage: {
      contactMethods: {
        callUs: {
          title: "Call Us Now",
          subtitle: "Speak directly with our team",
          phone: "+31 (6) 86131907"
        },
        emailUs: {
          title: "Email Us",
          subtitle: "Send us your project details",
          email: "info@clentra.nl"
        },
        location: {
          title: "Our Location",
          subtitle: "Visit our office or service area",
          address: "Operetteweg 21R, 1323 VK, Almere"
        }
      },
      whyChoose: {
        title: "Why Choose Clentra Complete Section",
        subtitle: "Your reliable partner for all multiservice needs",
        features: {
          licensed: "Licensed & Insured",
          rated: "5-Star Rated",
          experienced: "10+ Years Experience",
          guarantee: "100% Satisfaction Guarantee"
        }
      },
      professionalServices: {
        title: "Our Professional Services",
        subtitle: "Comprehensive solutions across four key sectors"
      }
    },

    // Main Service Category Translations
    cleaningService: {
      hero: {
        badge: "Professional Cleaning Services",
        title: "Cleaning Services",
        subtitle: "Comprehensive cleaning solutions for homes, offices, and commercial spaces across the Netherlands."
      },
      overview: {
        title: "Professional Cleaning Solutions",
        description: "From regular house cleaning to specialized commercial services, we provide reliable and thorough cleaning solutions tailored to your needs."
      }
    },

    constructionService: {
      hero: {
        badge: "Professional Construction Services",
        title: "Construction Services", 
        subtitle: "Complete construction and renovation solutions for residential and commercial projects across the Netherlands."
      },
      overview: {
        title: "Quality Construction Solutions",
        description: "From kitchen renovations to complete home remodeling, we deliver high-quality construction services with expert craftsmanship and attention to detail."
      }
    },

    landscapingService: {
      hero: {
        badge: "Professional Landscaping Services",
        title: "Landscaping Services",
        subtitle: "Beautiful outdoor spaces and professional garden maintenance services across the Netherlands."
      },
      overview: {
        title: "Transform Your Outdoor Space",
        description: "Create and maintain stunning outdoor environments with our comprehensive landscaping and garden care services."
      }
    },

    movingService: {
      hero: {
        badge: "Professional Moving Services", 
        title: "Moving Services",
        subtitle: "Reliable and efficient moving services for residential and commercial relocations across the Netherlands."
      },
      overview: {
        title: "Stress-Free Moving Solutions",
        description: "Professional moving services designed to make your relocation smooth and hassle-free, whether local or long-distance."
      }
    },

    // Common Buttons
    commonButtons: {
      getFreeQuote: "Get Free Quote",
      learnMore: "Learn More",
      callNow: "Call Now",
      emailUs: "Email Us",
      getQuote: "Get Quote",
      viewServices: "View Services",
      getStarted: "Get Started",
      contactUs: "Contact Us",
      requestQuote: "Request Quote",
      exploreServices: "Explore Services"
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

    csrPage: {
      hero: {
        badge: "Corporate Social Responsibility",
        title: "Building a Better Future",
        description: "Our commitment to environmental sustainability, community development, and ethical business practices drives everything we do at Clentra B.V.",
        learnImpact: "Learn About Our Impact"
      },
      framework: {
        title: "Our CSR Framework",
        subtitle: "Our corporate social responsibility strategy is built on four fundamental pillars that guide our commitment to sustainable and ethical business practices",
        environmental: {
          title: "Environmental Responsibility",
          description: "Commitment to sustainable practices and reducing our environmental footprint",
          initiatives: [
            "Use of eco-friendly cleaning products",
            "Sustainable construction materials",
            "Waste reduction and recycling programs",
            "Energy-efficient operations"
          ]
        },
        community: {
          title: "Community Engagement",
          description: "Supporting local communities and contributing to societal well-being",
          initiatives: [
            "Local charity partnerships",
            "Community service projects",
            "Educational workshops",
            "Youth development programs"
          ]
        },
        employee: {
          title: "Employee Welfare",
          description: "Ensuring the health, safety, and development of our workforce",
          initiatives: [
            "Comprehensive health benefits",
            "Safety training programs",
            "Professional development opportunities",
            "Work-life balance initiatives"
          ]
        },
        ethical: {
          title: "Ethical Business Practices",
          description: "Operating with integrity, transparency, and fairness in all our dealings",
          initiatives: [
            "Fair labor practices",
            "Transparent pricing",
            "Supplier code of conduct",
            "Anti-corruption policies"
          ]
        }
      },
      environmental: {
        title: "Environmental Initiatives",
        subtitle: "We actively work to minimize our environmental impact through innovative practices and sustainable solutions",
        wasteReduction: {
          title: "Waste Reduction",
          description: "Comprehensive recycling and waste minimization across all operations",
          impact: "75% waste reduction achieved in 2024"
        },
        waterConservation: {
          title: "Water Conservation",
          description: "Efficient water use in landscaping and cleaning services",
          impact: "30% reduction in water consumption"
        },
        greenLandscaping: {
          title: "Green Landscaping",
          description: "Native plant species and sustainable garden design practices",
          impact: "500+ native plants installed annually"
        },
        renewableEnergy: {
          title: "Renewable Energy",
          description: "Solar panel installations and energy-efficient equipment",
          impact: "25% of operations powered by renewable energy"
        }
      },
      community: {
        title: "Community Impact Projects",
        subtitle: "We believe in giving back to the communities we serve through meaningful projects that create lasting positive impact",
        projects: {
          garden: {
            title: "Almere Community Garden",
            description: "Created and maintain a community garden providing fresh produce to local families in need",
            impact: "200+ families benefited"
          },
          housing: {
            title: "Senior Housing Renovation",
            description: "Pro-bono renovation services for senior citizen housing facilities",
            impact: "3 facilities renovated"
          },
          schools: {
            title: "School Cleaning Initiative",
            description: "Free deep cleaning services for local schools during pandemic recovery",
            impact: "15 schools supported"
          }
        }
      },
      goals: {
        title: "2030 Sustainability Goals",
        subtitle: "We've set ambitious targets to ensure our continued commitment to environmental and social responsibility",
        carbonNeutral: {
          title: "Carbon Neutral by 2030",
          description: "Achieve net-zero carbon emissions across all operations",
          target: "2030"
        },
        sustainableMaterials: {
          title: "100% Sustainable Materials",
          description: "Use only certified sustainable materials in construction projects",
          target: "2027"
        },
        zeroWaste: {
          title: "Zero Waste to Landfill",
          description: "Divert all waste from landfills through recycling and reuse",
          target: "2026"
        },
        communityInvestment: {
          title: "Local Community Investment",
          description: "Invest 5% of annual profits in local community projects",
          target: "Achieved"
        },
        progress: "Progress"
      },
      serviceImpact: {
        title: "CSR Across Our Services",
        subtitle: "Environmental and social responsibility is integrated into every aspect of our business operations",
        construction: {
          title: "Sustainable Construction",
          description: "Eco-friendly materials and energy-efficient building practices"
        },
        cleaning: {
          title: "Green Cleaning",
          description: "Non-toxic, biodegradable cleaning products and water conservation"
        },
        landscaping: {
          title: "Native Landscaping",
          description: "Indigenous plants and sustainable irrigation systems"
        },
        moving: {
          title: "Eco-Friendly Moving",
          description: "Reusable packing materials and optimized routing for reduced emissions"
        }
      },
      cta: {
        title: "Partner with Us for a Sustainable Future",
        description: "Choose Clentra B.V. for services that not only meet your needs but also contribute to a better world for future generations.",
        startProject: "Start Sustainable Project",
        viewServices: "View Our Services"
      }
    },

    careersPage: {
      hero: {
        badge: "Join Our Team",
        title: "Careers at Clentra B.V.",
        description: "Build your career with the Netherlands' leading multiservice contractor. Join our team of professionals delivering excellence across construction, cleaning, landscaping, and moving services.",
        applyNow: "Apply Now"
      },
      values: {
        title: "Our Values",
        subtitle: "At Clentra B.V., we foster a culture of excellence, collaboration, and continuous growth",
        excellence: {
          title: "Excellence in Everything",
          description: "We strive for the highest quality in every project and interaction"
        },
        collaboration: {
          title: "Team Collaboration",
          description: "We believe in the power of teamwork and mutual support"
        },
        growth: {
          title: "Professional Growth",
          description: "We invest in our employees' development and career advancement"
        },
        customerFocus: {
          title: "Customer Focus",
          description: "Our clients' satisfaction drives everything we do"
        }
      },
      benefits: {
        title: "Employee Benefits",
        subtitle: "We offer comprehensive benefits and a supportive work environment that helps our team members thrive",
        salary: {
          title: "Competitive Salary",
          description: "Market-competitive wages with performance bonuses"
        },
        health: {
          title: "Health Insurance",
          description: "Comprehensive health and dental coverage"
        },
        career: {
          title: "Career Growth",
          description: "Clear advancement paths and skill development"
        },
        workLife: {
          title: "Work-Life Balance",
          description: "Flexible hours and generous vacation time"
        },
        vehicle: {
          title: "Company Vehicle",
          description: "Vehicle provided for relevant positions"
        },
        training: {
          title: "Training Programs",
          description: "Ongoing professional development and certification"
        }
      },
      positions: {
        title: "Open Positions",
        subtitle: "Discover exciting career opportunities across our various departments and find your perfect role",
        constructionManager: {
          title: "Construction Project Manager",
          department: "Construction",
          type: "Full-time",
          description: "Lead construction projects from planning to completion. Manage teams, coordinate with clients, and ensure quality delivery.",
          requirements: [
            "5+ years construction management experience",
            "Project management certification preferred",
            "Strong leadership and communication skills",
            "Knowledge of Dutch building regulations"
          ]
        },
        cleaningSpecialist: {
          title: "Senior Cleaning Specialist",
          department: "Cleaning Services",
          type: "Full-time",
          description: "Provide high-quality cleaning services for commercial and residential clients. Train junior staff and maintain quality standards.",
          requirements: [
            "3+ years professional cleaning experience",
            "Knowledge of cleaning chemicals and safety",
            "Attention to detail and reliability",
            "Valid driver's license"
          ]
        },
        landscapeDesigner: {
          title: "Landscape Designer",
          department: "Landscaping",
          type: "Full-time",
          description: "Design and implement landscape projects. Work with clients to create beautiful and functional outdoor spaces.",
          requirements: [
            "Degree in Landscape Architecture or related field",
            "Portfolio of previous work",
            "Knowledge of plants and landscaping materials",
            "CAD software proficiency"
          ]
        },
        movingCoordinator: {
          title: "Moving Services Coordinator",
          department: "Moving Services",
          type: "Full-time",
          description: "Coordinate moving services, manage logistics, and ensure smooth relocations for residential and commercial clients.",
          requirements: [
            "2+ years logistics or coordination experience",
            "Excellent organizational skills",
            "Customer service orientation",
            "Physical ability to handle moving equipment"
          ]
        },
        customerService: {
          title: "Customer Service Representative",
          department: "Administration",
          type: "Full-time",
          description: "Handle customer inquiries, schedule services, and provide excellent customer support across all service departments.",
          requirements: [
            "High school diploma or equivalent",
            "Excellent communication skills",
            "Proficiency in Dutch and English",
            "Computer literacy and phone skills"
          ]
        },
        qualityInspector: {
          title: "Quality Control Inspector",
          department: "Quality Assurance",
          type: "Part-time",
          description: "Inspect completed work across all departments to ensure quality standards are met and maintained.",
          requirements: [
            "Previous inspection or quality control experience",
            "Detail-oriented with strong analytical skills",
            "Knowledge of industry standards",
            "Reliable transportation"
          ]
        },
        location: "Almere, Netherlands",
        requirements: "Requirements:",
        applyPosition: "Apply for Position"
      },
      application: {
        title: "How to Apply",
        subtitle: "Ready to join our team? Get in touch with us today to start your career at Clentra B.V.",
        email: {
          title: "Email Application",
          description: "Send your CV and cover letter directly to our HR team"
        },
        phone: {
          title: "Call Us",
          description: "Speak directly with our hiring team about opportunities"
        },
        visitOffice: "Visit Our Office"
      }
    },

    movingService: {
      hero: {
        badge: "Professional Moving Services",
        title: "Moving Services",
        subtitle: "Stress-free moving services across the Netherlands. Professional, reliable, and affordable relocation solutions.",
        getQuote: "Get Moving Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Our Moving Services",
        description: "Whether you're moving across town or across the country, our professional team ensures your belongings arrive safely and on time.",
        getQuote: "Get Quote",
        learnMore: "Learn More"
      },
      services: [
        "Residential Moving",
        "Commercial Relocation",
        "Local & Long Distance",
        "Packing Services",
        "Storage Solutions",
        "Furniture Assembly",
        "International Moves",
        "Same-Day Service"
      ],
      features: {
        insured: {
          title: "Fully Insured",
          description: "Comprehensive insurance coverage for your belongings"
        },
        professional: {
          title: "Professional Team",
          description: "Experienced movers trained in safe handling techniques"
        },
        flexible: {
          title: "Flexible Scheduling",
          description: "Moving services available 7 days a week including evenings"
        },
        support: {
          title: "Dedicated Support",
          description: "Personal moving coordinator for smooth coordination"
        }
      },
      serviceTypes: {
        residential: {
          title: "Residential Moving",
          description: "Complete home relocation services for families"
        },
        office: {
          title: "Office Relocation",
          description: "Professional business moving with minimal downtime"
        },
        packing: {
          title: "Packing Services",
          description: "Expert packing to protect your valuable items"
        },
        storage: {
          title: "Storage Solutions",
          description: "Secure storage facilities for short and long term"
        }
      },
      process: {
        title: "Our Moving Process",
        subtitle: "We follow a systematic approach to ensure your move is stress-free and efficient."
      },
      cta: {
        title: "Ready to Move?",
        description: "Contact us today for a personalized moving quote and consultation.",
        getQuote: "Get Free Moving Quote"
      }
    },

    constructionService: {
      hero: {
        badge: "Premium Construction Services",
        title: "Construction Services",
        subtitle: "Professional construction and renovation services for residential and commercial projects in the Netherlands.",
        getQuote: "Get Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Our Construction Services",
        description: "From small renovations to major construction projects, our experienced team delivers exceptional results with attention to detail and craftsmanship.",
        specializedServices: "Specialized Services:",
        kitchenRenovation: "Kitchen Renovation",
        bathroomRemodel: "Bathroom Remodel",
        getStarted: "Get Started",
        learnMore: "Learn More"
      },
      services: [
        "Kitchen Renovations",
        "Bathroom Remodeling",
        "Home Extensions",
        "Roofing & Repairs",
        "Flooring Installation",
        "Interior Painting",
        "Electrical Work",
        "Plumbing Services"
      ],
      features: {
        licensed: {
          title: "Licensed & Insured",
          description: "Fully licensed contractors with comprehensive insurance coverage"
        },
        quality: {
          title: "Quality Guaranteed",
          description: "We stand behind our work with a satisfaction guarantee"
        },
        onTime: {
          title: "On-Time Completion",
          description: "Projects completed on schedule and within budget"
        },
        expert: {
          title: "Expert Team",
          description: "Skilled craftsmen with years of experience"
        }
      },
      gallery: {
        title: "Our Project Gallery",
        projects: {
          kitchen: {
            title: "Modern Kitchen Renovation",
            description: "Complete kitchen transformation with modern appliances"
          },
          bathroom: {
            title: "Bathroom Remodel",
            description: "Luxury bathroom renovation with premium fixtures"
          },
          extension: {
            title: "Home Extension",
            description: "Beautiful home extension adding extra living space"
          },
          commercial: {
            title: "Commercial Project",
            description: "Professional office renovation project"
          }
        }
      },
      process: {
        title: "Our Construction Process",
        subtitle: "From initial consultation to project completion, we follow a proven process to ensure exceptional results."
      },
      cta: {
        title: "Ready to Start Your Construction Project?",
        description: "Contact us today for a free consultation and detailed quote for your construction needs.",
        getQuote: "Get Free Construction Quote"
      }
    },

    cleaningService: {
      hero: {
        badge: "Professional Cleaning Services",
        title: "Cleaning Services",
        subtitle: "Comprehensive cleaning solutions for homes, offices, and specialized surfaces with eco-friendly products.",
        getQuote: "Get Cleaning Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Our Cleaning Services",
        description: "Professional cleaning services for residential and commercial properties. We use eco-friendly products and proven techniques for exceptional results.",
        getQuote: "Get Quote",
        learnMore: "Learn More"
      },
      services: [
        "House Cleaning",
        "Office Cleaning",
        "Deep Cleaning",
        "Window Cleaning",
        "Carpet Cleaning",
        "Post-Construction Cleanup",
        "Move-in/Move-out Cleaning",
        "Disinfection Services"
      ],
      features: {
        ecoFriendly: {
          title: "Eco-Friendly Products",
          description: "Safe, biodegradable cleaning products that protect your health and environment"
        },
        flexible: {
          title: "Flexible Scheduling",
          description: "Cleaning services available at times that work for your schedule"
        },
        trained: {
          title: "Trained & Insured Staff",
          description: "Professional cleaners who are fully trained and insured"
        },
        guarantee: {
          title: "Satisfaction Guarantee",
          description: "We guarantee your satisfaction with our cleaning services"
        }
      },
      serviceTypes: {
        residential: {
          title: "Residential Cleaning",
          description: "Regular and one-time house cleaning services"
        },
        commercial: {
          title: "Commercial Cleaning",
          description: "Office and business cleaning solutions"
        },
        deep: {
          title: "Deep Cleaning",
          description: "Thorough deep cleaning for special occasions"
        },
        specialty: {
          title: "Specialty Cleaning",
          description: "Specialized cleaning for carpets, windows, and more"
        }
      },
      process: {
        title: "Our Cleaning Process",
        subtitle: "We follow a detailed cleaning checklist to ensure consistent, high-quality results every time."
      },
      cta: {
        title: "Ready for a Spotless Space?",
        description: "Contact us today for professional cleaning services tailored to your needs.",
        getQuote: "Get Free Cleaning Quote"
      }
    },

    landscapingService: {
      hero: {
        badge: "Expert Landscaping Services",
        title: "Landscaping Services",
        subtitle: "Transform your outdoor spaces with our expert landscaping and garden maintenance services throughout the Netherlands.",
        getQuote: "Get Landscaping Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Our Landscaping Services",
        description: "Create and maintain beautiful outdoor spaces with our comprehensive landscaping services. From design to installation to ongoing maintenance.",
        getQuote: "Get Quote",
        learnMore: "Learn More"
      },
      services: [
        "Garden Design",
        "Lawn Care",
        "Tree Services",
        "Maintenance",
        "Irrigation Systems",
        "Seasonal Cleanup",
        "Plant Installation",
        "Hardscape Design"
      ],
      features: {
        custom: {
          title: "Custom Garden Design",
          description: "Tailored landscape designs that match your vision and lifestyle"
        },
        seasonal: {
          title: "Seasonal Maintenance Programs",
          description: "Year-round care programs to keep your landscape looking its best"
        },
        sustainable: {
          title: "Sustainable Practices",
          description: "Environmentally conscious landscaping using native plants and water-efficient methods"
        },
        expertise: {
          title: "Plant Care Expertise",
          description: "Expert knowledge of plants, soil, and growing conditions in the Netherlands"
        }
      },
      serviceTypes: {
        design: {
          title: "Garden Design",
          description: "Custom landscape design and planning services"
        },
        maintenance: {
          title: "Garden Maintenance",
          description: "Regular upkeep and care for existing landscapes"
        },
        installation: {
          title: "Plant Installation",
          description: "Professional planting and landscape installation"
        },
        seasonal: {
          title: "Seasonal Services",
          description: "Spring cleanup, fall preparation, and seasonal care"
        }
      },
      process: {
        title: "Our Landscaping Process",
        subtitle: "From consultation to completion, we work with you to create the perfect outdoor space."
      },
      cta: {
        title: "Transform Your Outdoor Space",
        description: "Contact us today for expert landscaping consultation and design services.",
        getQuote: "Get Free Consultation"
      }
    },

    projectsPage: {
      hero: {
        badge: "Our Work Portfolio",
        title: "Our Projects",
        subtitle: "Explore our extensive portfolio of successful projects across construction, cleaning, landscaping, and moving services"
      },
      categories: {
        title: "Project Categories",
        subtitle: "Over the years, we've completed hundreds of projects across our four main service areas",
        construction: {
          title: "Construction Projects",
          count: "150+",
          description: "Residential and commercial construction projects"
        },
        cleaning: {
          title: "Cleaning Services",
          count: "500+",
          description: "Commercial and residential cleaning contracts"
        },
        landscaping: {
          title: "Landscaping Projects",
          count: "200+",
          description: "Garden design and maintenance projects"
        },
        moving: {
          title: "Moving Services",
          count: "300+",
          description: "Residential and office relocations"
        }
      },
      featured: {
        title: "Featured Projects",
        subtitle: "Discover some of our most successful and impactful projects that showcase our expertise and commitment to excellence",
        projects: {
          officeRenovation: {
            title: "Modern Office Complex Renovation",
            category: "Construction",
            location: "Amsterdam",
            description: "Complete renovation of a 5-story office building including modern interior design, HVAC systems, and sustainable materials.",
            services: ["Construction", "Interior Design", "Project Management"]
          },
          gardenDesign: {
            title: "Luxury Residential Garden Design",
            category: "Landscaping",
            location: "Utrecht",
            description: "Design and installation of a premium garden space with sustainable landscaping and automated irrigation systems.",
            services: ["Garden Design", "Irrigation", "Maintenance"]
          },
          relocation: {
            title: "Corporate Headquarters Relocation",
            category: "Moving",
            location: "The Hague",
            description: "Seamless relocation of a 200-employee corporate headquarters with minimal downtime and secure handling of sensitive equipment.",
            services: ["Office Moving", "Equipment Handling", "Setup"]
          },
          hospitalCleaning: {
            title: "Hospital Deep Cleaning Project",
            category: "Cleaning",
            location: "Rotterdam",
            description: "Comprehensive deep cleaning and sanitization of a major hospital facility with specialized medical-grade procedures.",
            services: ["Deep Cleaning", "Sanitization", "Medical Standards"]
          },
          residential: {
            title: "Residential Complex Construction",
            category: "Construction",
            location: "Almere",
            description: "New residential complex with 50 units featuring energy-efficient design and modern amenities.",
            services: ["New Construction", "Energy Efficiency", "Modern Design"]
          },
          shopping: {
            title: "Shopping Center Maintenance",
            category: "Cleaning",
            location: "Eindhoven",
            description: "Ongoing maintenance and cleaning services for a large shopping center with high foot traffic.",
            services: ["Daily Cleaning", "Maintenance", "Floor Care"]
          }
        }
      },
      cta: {
        title: "Ready to Start Your Project?",
        description: "Join hundreds of satisfied clients who have trusted Clentra B.V. with their construction, cleaning, landscaping, and moving needs.",
        startProject: "Start Your Project",
        viewServices: "View All Services"
      }
    },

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

    // Service Pages Translations

    // Bathroom Remodel Service
    bathroomRemodelService: {
      hero: {
        badge: "Bathroom Remodeling Specialists",
        title: "Bathroom Remodeling",
        subtitle: "Complete bathroom renovations with modern fixtures, quality materials, and expert installation throughout the Netherlands.",
        getQuote: "Get Bathroom Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Bathroom Renovation",
        description: "Transform your bathroom into a modern, functional space with our comprehensive remodeling services. We handle everything from design to final installation."
      },
      services: [
        "Bathroom Design & Layout",
        "Plumbing & Electrical",
        "Tile Installation",
        "Fixture Installation",
        "Vanity & Storage Solutions",
        "Shower & Bath Installation",
        "Waterproofing",
        "Ventilation Systems"
      ],
      features: {
        modern: {
          title: "Modern Design Solutions",
          description: "Contemporary bathroom designs with the latest fixtures and finishes"
        },
        plumbing: {
          title: "Complete Plumbing Services",
          description: "Full plumbing installation and updates by certified professionals"
        },
        waterproof: {
          title: "Waterproofing Expertise",
          description: "Proper waterproofing to prevent moisture damage and ensure longevity"
        },
        fixtures: {
          title: "Quality Fixtures",
          description: "Premium bathroom fixtures and accessories for lasting performance"
        }
      },
      process: {
        title: "Bathroom Remodeling Process",
        subtitle: "Our proven process ensures your bathroom renovation meets your expectations and timeline."
      },
      cta: {
        title: "Ready for a New Bathroom?",
        description: "Transform your bathroom with our expert remodeling services. Contact us for a free consultation.",
        getQuote: "Get Free Bathroom Quote"
      }
    },

    // House Cleaning Service
    houseCleaningService: {
      hero: {
        badge: "Professional House Cleaning",
        title: "House Cleaning Services",
        subtitle: "Reliable residential cleaning services to keep your home spotless. Regular, deep cleaning, and move-in/out services available.",
        getQuote: "Get Cleaning Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Residential Cleaning Excellence",
        description: "Keep your home clean and healthy with our professional house cleaning services. We offer flexible scheduling and customized cleaning plans for every household."
      },
      services: [
        "Regular House Cleaning",
        "Deep Cleaning Services",
        "Kitchen Cleaning",
        "Bathroom Sanitization",
        "Bedroom & Living Areas",
        "Window Cleaning",
        "Floor Care & Vacuuming",
        "Dusting & Polishing"
      ],
      features: {
        thorough: {
          title: "Thorough Cleaning",
          description: "Comprehensive cleaning checklist ensures no area is overlooked"
        },
        flexible: {
          title: "Flexible Scheduling",
          description: "Weekly, bi-weekly, monthly, or one-time cleaning services available"
        },
        trusted: {
          title: "Trusted & Insured",
          description: "Background-checked staff with full insurance coverage"
        },
        supplies: {
          title: "Eco-Friendly Supplies",
          description: "Safe, non-toxic cleaning products that are gentle on your family and pets"
        }
      },
      process: {
        title: "Our House Cleaning Process",
        subtitle: "Systematic approach to ensure consistent, high-quality cleaning results every visit."
      },
      cta: {
        title: "Ready for a Spotless Home?",
        description: "Experience the convenience of professional house cleaning. Book your service today.",
        getQuote: "Schedule House Cleaning"
      }
    },

    // Office Cleaning Service
    officeCleaningService: {
      hero: {
        badge: "Commercial Office Cleaning",
        title: "Office Cleaning Services",
        subtitle: "Professional commercial cleaning services for offices, retail spaces, and business facilities across the Netherlands.",
        getQuote: "Get Office Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Office Cleaning",
        description: "Maintain a clean, healthy work environment with our comprehensive office cleaning services. We provide flexible scheduling to minimize disruption to your business operations."
      },
      services: [
        "Daily Office Cleaning",
        "Restroom Sanitization",
        "Floor Care & Maintenance",
        "Desk & Workstation Cleaning",
        "Kitchen & Break Room",
        "Trash & Recycling",
        "Window & Glass Cleaning",
        "Carpet Cleaning"
      ],
      features: {
        professional: {
          title: "Professional Standards",
          description: "Trained cleaning staff following strict commercial cleaning protocols"
        },
        schedule: {
          title: "Flexible Scheduling",
          description: "Cleaning services during off-hours to avoid business disruption"
        },
        health: {
          title: "Health & Safety Focus",
          description: "Sanitization and disinfection protocols to maintain workplace health"
        },
        customized: {
          title: "Customized Service Plans",
          description: "Tailored cleaning programs to meet your specific business needs"
        }
      },
      process: {
        title: "Office Cleaning Process",
        subtitle: "Systematic commercial cleaning approach ensures consistent results and professional standards."
      },
      cta: {
        title: "Ready for a Cleaner Workspace?",
        description: "Improve your workplace environment with our professional office cleaning services.",
        getQuote: "Get Office Cleaning Quote"
      }
    },

    // Deep Cleaning Service
    deepCleaningService: {
      hero: {
        badge: "Deep Cleaning Specialists",
        title: "Deep Cleaning Services",
        subtitle: "Intensive deep cleaning services for homes and businesses. Perfect for spring cleaning, move-in preparation, or periodic deep sanitization.",
        getQuote: "Get Deep Clean Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Comprehensive Deep Cleaning",
        description: "Our deep cleaning service goes beyond regular cleaning to tackle every corner, surface, and hidden area of your space for a truly pristine environment."
      },
      services: [
        "Complete Home Deep Clean",
        "Kitchen Deep Sanitization",
        "Bathroom Deep Scrub",
        "Appliance Cleaning",
        "Baseboard & Trim Cleaning",
        "Light Fixture Cleaning",
        "Cabinet Interior Cleaning",
        "Grout & Tile Deep Clean"
      ],
      features: {
        comprehensive: {
          title: "Comprehensive Coverage",
          description: "Every surface, corner, and hidden area receives detailed attention"
        },
        detailed: {
          title: "Detailed Checklist",
          description: "Extensive cleaning checklist ensures nothing is missed"
        },
        equipment: {
          title: "Professional Equipment",
          description: "Industrial-grade cleaning equipment for superior results"
        },
        satisfaction: {
          title: "Satisfaction Guaranteed",
          description: "We guarantee your complete satisfaction with our deep cleaning service"
        }
      },
      process: {
        title: "Deep Cleaning Process",
        subtitle: "Our methodical approach ensures every area receives the thorough attention it deserves."
      },
      cta: {
        title: "Ready for a Deep Clean?",
        description: "Experience the difference of professional deep cleaning. Perfect for special occasions or seasonal refreshes.",
        getQuote: "Get Deep Cleaning Quote"
      }
    },

    // Move In/Out Cleaning Service
    moveInOutCleaningService: {
      hero: {
        badge: "Move-In/Out Cleaning",
        title: "Move-In & Move-Out Cleaning",
        subtitle: "Professional cleaning services for moving transitions. Ensure your new home is spotless or leave your old one pristine.",
        getQuote: "Get Move Clean Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Moving Transition Cleaning",
        description: "Make your move stress-free with our specialized move-in and move-out cleaning services. We ensure spaces are ready for new occupants or left immaculate."
      },
      services: [
        "Move-In Deep Cleaning",
        "Move-Out Final Cleaning",
        "Appliance Cleaning",
        "Cabinet Interior Cleaning",
        "Window & Glass Cleaning",
        "Floor Deep Cleaning",
        "Bathroom Sanitization",
        "Kitchen Deep Clean"
      ],
      features: {
        thorough: {
          title: "Thorough Service",
          description: "Complete top-to-bottom cleaning for moving transitions"
        },
        flexible: {
          title: "Flexible Timing",
          description: "Scheduling that works with your moving timeline"
        },
        efficient: {
          title: "Efficient Service",
          description: "Quick turnaround to meet tight moving deadlines"
        },
        guarantee: {
          title: "Move-Ready Guarantee",
          description: "Spaces cleaned to move-in ready standards"
        }
      },
      process: {
        title: "Move Cleaning Process",
        subtitle: "Coordinated cleaning service that fits seamlessly into your moving schedule."
      },
      cta: {
        title: "Moving Soon?",
        description: "Let us handle the cleaning so you can focus on your move. Professional service for stress-free transitions.",
        getQuote: "Get Move Cleaning Quote"
      }
    },

    // School Cleaning Service
    schoolCleaningService: {
      hero: {
        badge: "Educational Facility Cleaning",
        title: "School Cleaning Services",
        subtitle: "Professional cleaning services for educational facilities. Safe, thorough, and scheduled around academic needs.",
        getQuote: "Get School Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Educational Facility Cleaning",
        description: "Maintain a clean, healthy learning environment with our specialized school cleaning services. We understand the unique needs of educational facilities."
      },
      services: [
        "Classroom Cleaning",
        "Restroom Sanitization",
        "Cafeteria Deep Cleaning",
        "Gymnasium Cleaning",
        "Library Maintenance",
        "Office Area Cleaning",
        "Floor Care & Waxing",
        "Disinfection Services"
      ],
      features: {
        safe: {
          title: "Child-Safe Products",
          description: "Non-toxic, eco-friendly cleaning products safe for students and staff"
        },
        schedule: {
          title: "Academic Schedule Friendly",
          description: "Cleaning scheduled around school hours and academic calendar"
        },
        health: {
          title: "Health Standards",
          description: "Strict sanitization protocols to maintain healthy learning environments"
        },
        experienced: {
          title: "Educational Experience",
          description: "Specialized experience in cleaning educational facilities"
        }
      },
      process: {
        title: "School Cleaning Process",
        subtitle: "Systematic approach designed specifically for educational facility needs."
      },
      cta: {
        title: "Partner with Us for Clean Schools",
        description: "Ensure a healthy learning environment for students and staff with our professional school cleaning services.",
        getQuote: "Get School Cleaning Quote"
      }
    },

    // Disinfecting Service
    disinfectingService: {
      hero: {
        badge: "Professional Disinfection",
        title: "Disinfecting Services",
        subtitle: "Medical-grade disinfection services for homes, offices, and commercial spaces. Protect your space from harmful bacteria and viruses.",
        getQuote: "Get Disinfection Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Medical-Grade Disinfection",
        description: "Protect your space with our professional disinfection services using hospital-grade products and proven techniques for maximum protection."
      },
      services: [
        "Electrostatic Disinfection",
        "Surface Sanitization",
        "Air Purification",
        "High-Touch Point Focus",
        "Full Facility Treatment",
        "Ongoing Protection Plans",
        "Emergency Disinfection",
        "Certification Documentation"
      ],
      features: {
        medical: {
          title: "Medical-Grade Standards",
          description: "Hospital-grade disinfectants and proven sanitization protocols"
        },
        certified: {
          title: "Certified Technicians",
          description: "Trained and certified staff following strict safety protocols"
        },
        safe: {
          title: "Safe for Occupancy",
          description: "Safe for immediate re-occupancy after treatment"
        },
        thorough: {
          title: "Complete Coverage",
          description: "Comprehensive treatment of all surfaces and air spaces"
        }
      },
      process: {
        title: "Disinfection Process",
        subtitle: "Professional-grade disinfection process ensures maximum protection and safety."
      },
      cta: {
        title: "Protect Your Space Today",
        description: "Ensure the safety of your environment with our professional disinfection services.",
        getQuote: "Get Disinfection Quote"
      }
    },

    // Floor Cleaning Service
    floorCleaningService: {
      hero: {
        badge: "Professional Floor Care",
        title: "Floor Cleaning Services",
        subtitle: "Specialized floor cleaning and maintenance for all types of flooring. Restore beauty and extend the life of your floors.",
        getQuote: "Get Floor Care Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Floor Care",
        description: "Restore and maintain the beauty of your floors with our specialized cleaning services for hardwood, tile, carpet, and specialty flooring materials."
      },
      services: [
        "Hardwood Floor Cleaning",
        "Tile & Grout Cleaning",
        "Carpet Deep Cleaning",
        "Stone Floor Restoration",
        "Floor Polishing & Waxing",
        "Stain Removal",
        "Protective Coating Application",
        "Regular Maintenance Plans"
      ],
      features: {
        specialized: {
          title: "Specialized Techniques",
          description: "Floor-specific cleaning methods for optimal results on every surface type"
        },
        equipment: {
          title: "Professional Equipment",
          description: "Industrial-grade cleaning equipment designed for professional floor care"
        },
        restoration: {
          title: "Restoration Services",
          description: "Restore damaged or worn floors to their original beauty"
        },
        maintenance: {
          title: "Maintenance Programs",
          description: "Regular maintenance schedules to keep floors looking their best"
        }
      },
      process: {
        title: "Floor Cleaning Process",
        subtitle: "Specialized process tailored to your specific flooring type and condition."
      },
      cta: {
        title: "Restore Your Floors Today",
        description: "Bring back the beauty of your floors with our professional cleaning and restoration services.",
        getQuote: "Get Floor Care Quote"
      }
    },

    // Glass Washing Service
    glassWashingService: {
      hero: {
        badge: "Professional Window Cleaning",
        title: "Glass & Window Washing",
        subtitle: "Crystal-clear windows and glass surfaces with professional cleaning techniques. Residential and commercial glass cleaning services.",
        getQuote: "Get Window Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Crystal Clear Results",
        description: "Achieve spotless, streak-free windows and glass surfaces with our professional glass cleaning services for homes and businesses."
      },
      services: [
        "Interior Window Cleaning",
        "Exterior Window Cleaning",
        "Glass Door Cleaning",
        "Storefront Glass Cleaning",
        "Skylight Cleaning",
        "Mirror Cleaning",
        "Screen Cleaning",
        "Frame & Sill Cleaning"
      ],
      features: {
        crystal: {
          title: "Crystal Clear Results",
          description: "Professional techniques ensure streak-free, spotless glass surfaces"
        },
        safety: {
          title: "Safety First",
          description: "Proper safety equipment and procedures for all glass cleaning tasks"
        },
        equipment: {
          title: "Professional Equipment",
          description: "Specialized tools and eco-friendly solutions for superior results"
        },
        reliable: {
          title: "Reliable Service",
          description: "Consistent, dependable service you can count on"
        }
      },
      process: {
        title: "Glass Cleaning Process",
        subtitle: "Professional window cleaning process ensures crystal clear results every time."
      },
      cta: {
        title: "See the Difference Clear Windows Make",
        description: "Transform your view with our professional glass and window cleaning services.",
        getQuote: "Get Window Cleaning Quote"
      }
    },

    // Solar Panel Cleaning Service
    solarPanelCleaningService: {
      hero: {
        badge: "Solar Panel Maintenance",
        title: "Solar Panel Cleaning",
        subtitle: "Maximize your solar panel efficiency with professional cleaning services. Safe, effective cleaning to optimize energy production.",
        getQuote: "Get Solar Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Maximize Solar Efficiency",
        description: "Keep your solar panels operating at peak efficiency with our specialized cleaning services designed specifically for photovoltaic systems."
      },
      services: [
        "Solar Panel Washing",
        "Efficiency Assessment",
        "Debris Removal",
        "Panel Inspection",
        "Inverter Cleaning",
        "System Monitoring",
        "Maintenance Planning",
        "Performance Optimization"
      ],
      features: {
        efficiency: {
          title: "Maximize Efficiency",
          description: "Clean panels can increase energy production by up to 25%"
        },
        specialized: {
          title: "Specialized Service",
          description: "Techniques and equipment designed specifically for solar panels"
        },
        safe: {
          title: "Safe Methods",
          description: "Gentle cleaning methods that won't damage sensitive panel surfaces"
        },
        maintenance: {
          title: "Regular Maintenance",
          description: "Scheduled cleaning to maintain optimal performance year-round"
        }
      },
      process: {
        title: "Solar Panel Cleaning Process",
        subtitle: "Specialized process designed to safely and effectively clean photovoltaic systems."
      },
      cta: {
        title: "Boost Your Solar Performance",
        description: "Maximize your solar investment with professional panel cleaning and maintenance services.",
        getQuote: "Get Solar Cleaning Quote"
      }
    },

    // Housekeeping Service
    housekeepingService: {
      hero: {
        badge: "Professional Housekeeping",
        title: "Housekeeping Services",
        subtitle: "Regular housekeeping services to maintain a clean, organized home. Flexible scheduling and personalized service plans.",
        getQuote: "Get Housekeeping Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Regular Housekeeping Excellence",
        description: "Maintain a consistently clean and organized home with our professional housekeeping services tailored to your lifestyle and preferences."
      },
      services: [
        "Regular Housekeeping",
        "Laundry Services",
        "Bed Making & Linen Care",
        "Kitchen Maintenance",
        "Bathroom Upkeep",
        "Organization Services",
        "Light Meal Preparation",
        "Pet Care Assistance"
      ],
      features: {
        regular: {
          title: "Regular Schedule",
          description: "Consistent housekeeping service to maintain your home's cleanliness"
        },
        trustworthy: {
          title: "Trustworthy Staff",
          description: "Background-checked, reliable housekeepers you can trust in your home"
        },
        customized: {
          title: "Customized Service",
          description: "Personalized housekeeping plans tailored to your specific needs"
        },
        reliable: {
          title: "Reliable Service",
          description: "Dependable service you can count on week after week"
        }
      },
      process: {
        title: "Housekeeping Process",
        subtitle: "Personalized housekeeping service designed around your lifestyle and preferences."
      },
      cta: {
        title: "Enjoy a Well-Maintained Home",
        description: "Free up your time with professional housekeeping services tailored to your needs.",
        getQuote: "Get Housekeeping Quote"
      }
    },

    // Painting Service
    paintingService: {
      hero: {
        badge: "Professional Painting Services",
        title: "Painting Services",
        subtitle: "Interior and exterior painting services with premium paints and expert application. Transform your space with professional results.",
        getQuote: "Get Painting Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Painting Excellence",
        description: "Transform your home or business with our professional painting services using premium paints and expert techniques for beautiful, lasting results."
      },
      services: [
        "Interior Painting",
        "Exterior Painting",
        "Wall Preparation",
        "Trim & Detail Work",
        "Ceiling Painting",
        "Color Consultation",
        "Wallpaper Removal",
        "Surface Repair"
      ],
      features: {
        quality: {
          title: "Premium Quality Paints",
          description: "High-quality paints and materials for beautiful, long-lasting results"
        },
        color: {
          title: "Color Expertise",
          description: "Professional color consultation to achieve your perfect look"
        },
        preparation: {
          title: "Thorough Preparation",
          description: "Proper surface preparation ensures optimal paint adhesion and finish"
        },
        cleanup: {
          title: "Complete Cleanup",
          description: "Thorough cleanup leaves your space ready to enjoy immediately"
        }
      },
      process: {
        title: "Painting Process",
        subtitle: "Professional painting process ensures beautiful results that stand the test of time."
      },
      cta: {
        title: "Ready to Transform Your Space?",
        description: "Give your home or business a fresh new look with our professional painting services.",
        getQuote: "Get Painting Quote"
      }
    },

    // Renovations Service
    renovationsService: {
      hero: {
        badge: "Complete Renovations",
        title: "Home & Office Renovations",
        subtitle: "Complete renovation services for homes and businesses. From concept to completion with quality craftsmanship and attention to detail.",
        getQuote: "Get Renovation Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Renovation Services",
        description: "Transform your space with our comprehensive renovation services covering everything from design planning to final finishing touches."
      },
      services: [
        "Complete Home Renovations",
        "Office Renovations",
        "Room Additions",
        "Structural Modifications",
        "Design & Planning",
        "Permit Assistance",
        "Project Management",
        "Final Finishing"
      ],
      features: {
        comprehensive: {
          title: "Comprehensive Service",
          description: "Complete renovation services from initial design to final walkthrough"
        },
        design: {
          title: "Design Expertise",
          description: "Professional design services to maximize your space's potential"
        },
        quality: {
          title: "Quality Craftsmanship",
          description: "Skilled craftsmen dedicated to delivering superior results"
        },
        timeline: {
          title: "Timeline Management",
          description: "Efficient project management keeps renovations on schedule and budget"
        }
      },
      process: {
        title: "Renovation Process",
        subtitle: "Systematic approach ensures your renovation project exceeds expectations."
      },
      cta: {
        title: "Ready to Renovate?",
        description: "Transform your space with our comprehensive renovation services. Contact us to discuss your project.",
        getQuote: "Get Renovation Quote"
      }
    },

    // Construction Work Helpers Service
    constructionWorkHelpersService: {
      hero: {
        badge: "Construction Support",
        title: "Construction Work Helpers",
        subtitle: "Skilled construction helpers and laborers for your projects. Reliable support for contractors and construction teams.",
        getQuote: "Get Helper Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Skilled Construction Support",
        description: "Supplement your construction team with our skilled helpers and laborers. Flexible staffing solutions for projects of any size."
      },
      services: [
        "General Labor",
        "Material Handling",
        "Site Cleanup",
        "Tool & Equipment Support",
        "Demolition Assistance",
        "Installation Support",
        "Safety Compliance",
        "Project Assistance"
      ],
      features: {
        skilled: {
          title: "Skilled Workers",
          description: "Experienced construction helpers with relevant skills and training"
        },
        flexible: {
          title: "Flexible Staffing",
          description: "Short-term or long-term staffing solutions to meet project needs"
        },
        reliable: {
          title: "Reliable Service",
          description: "Dependable workers who show up on time and ready to work"
        },
        safety: {
          title: "Safety Focused",
          description: "All workers trained in construction safety protocols and procedures"
        }
      },
      process: {
        title: "Helper Placement Process",
        subtitle: "Quick, efficient process to get skilled helpers on your construction site."
      },
      cta: {
        title: "Need Construction Support?",
        description: "Get the skilled help you need for your construction projects. Reliable workers when you need them.",
        getQuote: "Get Construction Help Quote"
      }
    },

    // Student Moves Service
    studentMovesService: {
      hero: {
        badge: "Student Moving Services",
        title: "Student Moves",
        subtitle: "Affordable moving services designed for students. Flexible, budget-friendly solutions for dorm, apartment, and seasonal moves.",
        getQuote: "Get Student Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Student Moving Solutions",
        description: "Specialized moving services for students with flexible scheduling, affordable rates, and understanding of student needs and budgets."
      },
      services: [
        "Dorm Room Moves",
        "Apartment Relocations",
        "Seasonal Storage",
        "Summer Break Moves",
        "Study Abroad Storage",
        "Shared Moving Services",
        "Last-Minute Moves",
        "Budget Moving Options"
      ],
      features: {
        affordable: {
          title: "Student-Friendly Pricing",
          description: "Budget-conscious pricing designed for student finances"
        },
        flexible: {
          title: "Flexible Scheduling",
          description: "Scheduling that works around academic calendars and student needs"
        },
        understanding: {
          title: "Student Understanding",
          description: "We understand the unique challenges and needs of student moves"
        },
        storage: {
          title: "Storage Solutions",
          description: "Affordable storage options for seasonal and study abroad needs"
        }
      },
      process: {
        title: "Student Move Process",
        subtitle: "Streamlined moving process designed specifically for student needs and schedules."
      },
      cta: {
        title: "Moving Made Easy for Students",
        description: "Focus on your studies while we handle your move. Affordable, reliable service for students.",
        getQuote: "Get Student Moving Quote"
      }
    },

    // Senior Relocation Service
    seniorRelocationService: {
      hero: {
        badge: "Senior Moving Specialists",
        title: "Senior Relocation Services",
        subtitle: "Compassionate moving services for seniors with comprehensive support, careful handling, and understanding of unique needs.",
        getQuote: "Get Senior Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Compassionate Senior Moving",
        description: "Specialized moving services for seniors with extra care, patience, and comprehensive support throughout the entire relocation process."
      },
      services: [
        "Complete Relocation Management",
        "Downsizing Assistance",
        "Packing & Unpacking",
        "Estate Sale Coordination",
        "Donation Management",
        "Setup & Organization",
        "Family Coordination",
        "Emotional Support"
      ],
      features: {
        compassionate: {
          title: "Compassionate Service",
          description: "Understanding and patient approach to senior moving needs"
        },
        comprehensive: {
          title: "Comprehensive Support",
          description: "Full-service support from planning through final setup"
        },
        experienced: {
          title: "Senior Experience",
          description: "Specialized experience in senior relocation challenges and needs"
        },
        support: {
          title: "Family Support",
          description: "Support and communication with family members throughout the process"
        }
      },
      process: {
        title: "Senior Relocation Process",
        subtitle: "Caring, comprehensive process designed specifically for senior moving needs."
      },
      cta: {
        title: "Caring Support for Senior Moves",
        description: "Make the transition easier with our compassionate senior relocation services.",
        getQuote: "Get Senior Moving Quote"
      }
    },

    // Packing Services
    packingService: {
      hero: {
        badge: "Professional Packing",
        title: "Packing & Furniture Services",
        subtitle: "Expert packing services and furniture handling for moves and storage. Protect your belongings with professional packing techniques.",
        getQuote: "Get Packing Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Packing Excellence",
        description: "Protect your valuable belongings with our expert packing services using quality materials and proven techniques for safe transport and storage."
      },
      services: [
        "Complete Packing Service",
        "Fragile Item Packing",
        "Furniture Wrapping",
        "Custom Crating",
        "Unpacking Services",
        "Furniture Assembly",
        "Picture & Art Packing",
        "Electronics Packing"
      ],
      features: {
        professional: {
          title: "Professional Techniques",
          description: "Expert packing methods to ensure maximum protection during transport"
        },
        materials: {
          title: "Quality Materials",
          description: "Premium packing materials for optimal protection of your belongings"
        },
        efficient: {
          title: "Efficient Service",
          description: "Quick, systematic packing that saves you time and stress"
        },
        careful: {
          title: "Careful Handling",
          description: "Special attention to fragile and valuable items throughout the process"
        }
      },
      process: {
        title: "Packing Process",
        subtitle: "Systematic packing approach ensures your belongings are protected every step of the way."
      },
      cta: {
        title: "Protect Your Belongings",
        description: "Ensure safe transport of your valuable items with our professional packing services.",
        getQuote: "Get Packing Quote"
      }
    },

    // Tiling Service
    tilingService: {
      hero: {
        badge: "Professional Tiling Services",
        title: "Tiling Services",
        subtitle: "Expert tile installation for bathrooms, kitchens, floors, and walls with precision and quality craftsmanship.",
        getQuote: "Get Tiling Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Tile Installation",
        description: "Transform your space with our expert tiling services. We specialize in ceramic, porcelain, natural stone, and mosaic tile installation for residential and commercial properties."
      },
      services: [
        "Bathroom Tiling",
        "Kitchen Backsplashes",
        "Floor Tiling",
        "Wall Tiling",
        "Natural Stone Installation",
        "Mosaic Tiling",
        "Tile Repair & Replacement",
        "Waterproofing"
      ],
      features: {
        quality: {
          title: "Premium Quality Materials",
          description: "We use only the highest quality tiles and adhesives for lasting results"
        },
        materials: {
          title: "Wide Range of Materials",
          description: "Ceramic, porcelain, natural stone, and specialty tiles available"
        },
        precision: {
          title: "Precise Installation",
          description: "Meticulous attention to detail ensures perfect alignment and finish"
        },
        warranty: {
          title: "Workmanship Warranty",
          description: "All tile installations come with our comprehensive warranty"
        }
      },
      process: {
        title: "Our Tiling Process",
        subtitle: "From surface preparation to final sealing, we ensure perfect tile installation every time."
      },
      cta: {
        title: "Ready for Beautiful New Tiles?",
        description: "Contact us today for a free consultation and detailed quote for your tiling project.",
        getQuote: "Get Free Tiling Quote"
      }
    },

    // Kitchen Renovation Service
    kitchenRenovationService: {
      hero: {
        badge: "Kitchen Renovation Experts",
        title: "Kitchen Renovation",
        subtitle: "Transform your kitchen with our complete renovation services. Modern designs, quality materials, and expert craftsmanship.",
        getQuote: "Get Kitchen Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Kitchen Transformation",
        description: "Create the kitchen of your dreams with our full renovation services. From design consultation to final installation, we handle every aspect of your kitchen renovation project."
      },
      services: [
        "Kitchen Design & Planning",
        "Cabinet Installation",
        "Countertop Installation",
        "Appliance Integration",
        "Plumbing & Electrical",
        "Flooring Installation",
        "Backsplash Tiling",
        "Lighting Design"
      ],
      features: {
        custom: {
          title: "Custom Design Solutions",
          description: "Tailored kitchen designs that match your lifestyle and preferences"
        },
        quality: {
          title: "Quality Craftsmanship",
          description: "Expert installation using premium materials and proven techniques"
        },
        timeline: {
          title: "Efficient Timeline",
          description: "Projects completed on schedule with minimal disruption to your home"
        },
        warranty: {
          title: "Comprehensive Warranty",
          description: "Full warranty coverage on all materials and workmanship"
        }
      },
      process: {
        title: "Kitchen Renovation Process",
        subtitle: "Our systematic approach ensures your kitchen renovation is completed to perfection."
      },
      cta: {
        title: "Ready for Your Dream Kitchen?",
        description: "Start your kitchen transformation today with a free design consultation and detailed quote.",
        getQuote: "Get Free Kitchen Quote"
      }
    },

    // Bathroom Remodel Service
    bathroomRemodelService: {
      hero: {
        badge: "Bathroom Remodeling Specialists",
        title: "Bathroom Remodeling",
        subtitle: "Complete bathroom renovations with modern fixtures, quality materials, and expert installation throughout the Netherlands.",
        getQuote: "Get Bathroom Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Bathroom Renovation",
        description: "Transform your bathroom into a modern, functional space with our comprehensive remodeling services. We handle everything from design to final installation."
      },
      services: [
        "Bathroom Design & Layout",
        "Plumbing & Electrical",
        "Tile Installation",
        "Fixture Installation",
        "Vanity & Storage Solutions",
        "Shower & Bath Installation",
        "Waterproofing",
        "Ventilation Systems"
      ],
      features: {
        modern: {
          title: "Modern Design Solutions",
          description: "Contemporary bathroom designs with the latest fixtures and finishes"
        },
        plumbing: {
          title: "Complete Plumbing Services",
          description: "Full plumbing installation and updates by certified professionals"
        },
        waterproof: {
          title: "Waterproofing Expertise",
          description: "Proper waterproofing to prevent moisture damage and ensure longevity"
        },
        fixtures: {
          title: "Quality Fixtures",
          description: "Premium bathroom fixtures and accessories for lasting performance"
        }
      },
      process: {
        title: "Bathroom Remodeling Process",
        subtitle: "Our proven process ensures your bathroom renovation meets your expectations and timeline."
      },
      cta: {
        title: "Ready for a New Bathroom?",
        description: "Transform your bathroom with our expert remodeling services. Contact us for a free consultation.",
        getQuote: "Get Free Bathroom Quote"
      }
    },

    // House Cleaning Service
    houseCleaningService: {
      hero: {
        badge: "Professional House Cleaning",
        title: "House Cleaning Services",
        subtitle: "Reliable residential cleaning services to keep your home spotless. Regular, deep cleaning, and move-in/out services available.",
        getQuote: "Get Cleaning Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Residential Cleaning Excellence",
        description: "Keep your home clean and healthy with our professional house cleaning services. We offer flexible scheduling and customized cleaning plans for every household."
      },
      services: [
        "Regular House Cleaning",
        "Deep Cleaning Services",
        "Kitchen Cleaning",
        "Bathroom Sanitization",
        "Bedroom & Living Areas",
        "Window Cleaning",
        "Floor Care & Vacuuming",
        "Dusting & Polishing"
      ],
      features: {
        thorough: {
          title: "Thorough Cleaning",
          description: "Comprehensive cleaning checklist ensures no area is overlooked"
        },
        flexible: {
          title: "Flexible Scheduling",
          description: "Weekly, bi-weekly, monthly, or one-time cleaning services available"
        },
        trusted: {
          title: "Trusted & Insured",
          description: "Background-checked staff with full insurance coverage"
        },
        supplies: {
          title: "Eco-Friendly Supplies",
          description: "Safe, non-toxic cleaning products that are gentle on your family and pets"
        }
      },
      process: {
        title: "Our House Cleaning Process",
        subtitle: "Systematic approach to ensure consistent, high-quality cleaning results every visit."
      },
      cta: {
        title: "Ready for a Spotless Home?",
        description: "Experience the convenience of professional house cleaning. Book your service today.",
        getQuote: "Schedule House Cleaning"
      }
    },

    // Office Cleaning Service
    officeCleaningService: {
      hero: {
        badge: "Commercial Office Cleaning",
        title: "Office Cleaning Services",
        subtitle: "Professional commercial cleaning services for offices, retail spaces, and business facilities across the Netherlands.",
        getQuote: "Get Office Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Office Cleaning",
        description: "Maintain a clean, healthy work environment with our comprehensive office cleaning services. We provide flexible scheduling to minimize disruption to your business operations."
      },
      services: [
        "Daily Office Cleaning",
        "Restroom Sanitization",
        "Floor Care & Maintenance",
        "Desk & Workstation Cleaning",
        "Kitchen & Break Room",
        "Trash & Recycling",
        "Window & Glass Cleaning",
        "Carpet Cleaning"
      ],
      features: {
        professional: {
          title: "Professional Standards",
          description: "Trained cleaning staff following strict commercial cleaning protocols"
        },
        schedule: {
          title: "Flexible Scheduling",
          description: "Cleaning services during off-hours to avoid business disruption"
        },
        health: {
          title: "Health & Safety Focus",
          description: "Sanitization and disinfection protocols to maintain workplace health"
        },
        customized: {
          title: "Customized Service Plans",
          description: "Tailored cleaning programs to meet your specific business needs"
        }
      },
      process: {
        title: "Office Cleaning Process",
        subtitle: "Systematic commercial cleaning approach ensures consistent results and professional standards."
      },
      cta: {
        title: "Ready for a Cleaner Workspace?",
        description: "Improve your workplace environment with our professional office cleaning services.",
        getQuote: "Get Office Cleaning Quote"
      }
    },

    // Garden Design Service
    gardenDesignService: {
      hero: {
        badge: "Creative Garden Design",
        title: "Garden Design Services",
        subtitle: "Transform your outdoor space with custom garden design and landscaping solutions tailored to the Dutch climate and your vision.",
        getQuote: "Get Design Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Custom Garden Design",
        description: "Create beautiful, functional outdoor spaces with our professional garden design services. We combine creativity, sustainability, and practicality to design gardens that thrive in the Netherlands."
      },
      services: [
        "Garden Design & Planning",
        "Plant Selection & Layout",
        "Hardscape Design",
        "Irrigation Planning",
        "Seasonal Garden Design",
        "Sustainable Landscaping",
        "Garden Installation",
        "Maintenance Planning"
      ],
      features: {
        creative: {
          title: "Creative Design Solutions",
          description: "Unique garden designs that reflect your personality and enhance your property"
        },
        sustainable: {
          title: "Sustainable Practices",
          description: "Eco-friendly designs using native plants and water-efficient methods"
        },
        maintenance: {
          title: "Low-Maintenance Options",
          description: "Beautiful gardens designed for easy care and long-term sustainability"
        },
        consultation: {
          title: "Expert Consultation",
          description: "Professional advice on plant selection, soil conditions, and garden care"
        }
      },
      process: {
        title: "Garden Design Process",
        subtitle: "From initial consultation to final installation, we guide you through every step of creating your perfect garden."
      },
      cta: {
        title: "Ready to Transform Your Garden?",
        description: "Start creating your dream outdoor space with our professional garden design services.",
        getQuote: "Get Free Design Consultation"
      }
    },

    // Garden Maintenance Service
    gardenMaintenanceService: {
      hero: {
        badge: "Professional Garden Care",
        title: "Garden Maintenance",
        subtitle: "Keep your garden beautiful year-round with our comprehensive maintenance services including pruning, planting, and seasonal care.",
        getQuote: "Get Maintenance Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Garden Care",
        description: "Maintain the beauty and health of your garden with our professional maintenance services. Regular care ensures your outdoor space remains vibrant throughout the seasons."
      },
      services: [
        "Lawn Care & Mowing",
        "Pruning & Trimming",
        "Weeding & Pest Control",
        "Fertilization Programs",
        "Seasonal Planting",
        "Irrigation Maintenance",
        "Garden Cleanup",
        "Tree & Shrub Care"
      ],
      features: {
        regular: {
          title: "Regular Maintenance Plans",
          description: "Scheduled visits to keep your garden healthy and beautiful year-round"
        },
        seasonal: {
          title: "Seasonal Care Programs",
          description: "Specialized treatments for spring preparation, summer care, and winter protection"
        },
        equipment: {
          title: "Professional Equipment",
          description: "Commercial-grade tools and equipment for efficient, quality results"
        },
        expertise: {
          title: "Horticultural Expertise",
          description: "Knowledgeable staff with extensive plant and garden care experience"
        }
      },
      process: {
        title: "Garden Maintenance Process",
        subtitle: "Our systematic approach ensures your garden receives the right care at the right time."
      },
      cta: {
        title: "Keep Your Garden Beautiful",
        description: "Maintain your garden's beauty with our professional maintenance services.",
        getQuote: "Start Maintenance Plan"
      }
    },

    // Local Residential Moves Service
    localResidentialMovesService: {
      hero: {
        badge: "Local Moving Specialists",
        title: "Local Residential Moves",
        subtitle: "Stress-free local moving services for homes and apartments within the Netherlands. Professional, careful, and efficient relocations.",
        getQuote: "Get Moving Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Local Moving Excellence",
        description: "Make your local move smooth and stress-free with our professional residential moving services. We handle everything from packing to unpacking in your new home."
      },
      services: [
        "Local Home Moving",
        "Apartment Relocations",
        "Packing & Unpacking",
        "Furniture Protection",
        "Loading & Unloading",
        "Short-Distance Transport",
        "Same-Day Moving",
        "Storage Solutions"
      ],
      features: {
        local: {
          title: "Local Area Expertise",
          description: "Extensive knowledge of local areas, traffic patterns, and best routes"
        },
        careful: {
          title: "Careful Handling",
          description: "Professional techniques to protect your furniture and belongings"
        },
        efficient: {
          title: "Efficient Service",
          description: "Quick, organized moves that minimize time and disruption"
        },
        affordable: {
          title: "Transparent Pricing",
          description: "Clear, upfront pricing with no hidden fees or surprises"
        }
      },
      process: {
        title: "Local Moving Process",
        subtitle: "Our streamlined process ensures your local move is completed efficiently and safely."
      },
      cta: {
        title: "Ready for Your Local Move?",
        description: "Make your next move stress-free with our professional local moving services.",
        getQuote: "Get Free Moving Quote"
      }
    },

    // Office Business Relocations Service
    officeBusinessRelocationsService: {
      hero: {
        badge: "Commercial Relocation Experts",
        title: "Office & Business Relocations",
        subtitle: "Professional commercial moving services for offices, retail stores, and businesses with minimal downtime and maximum efficiency.",
        getQuote: "Get Business Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Business Relocation Specialists",
        description: "Relocate your business with confidence. Our commercial moving services are designed to minimize downtime and ensure your business operations resume quickly in your new location."
      },
      services: [
        "Office Relocations",
        "Retail Store Moving",
        "Equipment Transportation",
        "Furniture Disassembly/Assembly",
        "IT Equipment Moving",
        "File & Document Transport",
        "Weekend & After-Hours Moving",
        "Storage & Logistics"
      ],
      features: {
        minimal: {
          title: "Minimal Downtime",
          description: "Strategic planning to minimize business interruption during the move"
        },
        secure: {
          title: "Secure Handling",
          description: "Special care for sensitive equipment, documents, and valuable assets"
        },
        coordination: {
          title: "Project Coordination",
          description: "Dedicated move coordinator to manage every aspect of your relocation"
        },
        setup: {
          title: "Quick Setup",
          description: "Efficient unpacking and setup to get your business operational quickly"
        }
      },
      process: {
        title: "Business Relocation Process",
        subtitle: "Our proven process ensures your business move is executed smoothly with minimal disruption."
      },
      cta: {
        title: "Planning a Business Move?",
        description: "Trust our commercial relocation experts for a seamless business move.",
        getQuote: "Get Business Moving Quote"
      }
    },

    // All new service page translations
    bathroomRemodelService: {
      hero: {
        badge: "Bathroom Remodeling Specialists",
        title: "Bathroom Remodeling",
        subtitle: "Complete bathroom renovations with modern fixtures, quality materials, and expert installation throughout the Netherlands.",
        getQuote: "Get Bathroom Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Bathroom Renovation",
        description: "Transform your bathroom into a modern, functional space with our comprehensive remodeling services. We handle everything from design to final installation."
      },
      services: [
        "Bathroom Design & Layout",
        "Plumbing & Electrical",
        "Tile Installation",
        "Fixture Installation",
        "Vanity & Storage Solutions",
        "Shower & Bath Installation",
        "Waterproofing",
        "Ventilation Systems"
      ],
      features: {
        modern: {
          title: "Modern Design Solutions",
          description: "Contemporary bathroom designs with the latest fixtures and finishes"
        },
        plumbing: {
          title: "Complete Plumbing Services",
          description: "Full plumbing installation and updates by certified professionals"
        },
        waterproof: {
          title: "Waterproofing Expertise",
          description: "Proper waterproofing to prevent moisture damage and ensure longevity"
        },
        fixtures: {
          title: "Quality Fixtures",
          description: "Premium bathroom fixtures and accessories for lasting performance"
        }
      },
      process: {
        title: "Bathroom Remodeling Process",
        subtitle: "Our proven process ensures your bathroom renovation meets your expectations and timeline."
      },
      cta: {
        title: "Ready for a New Bathroom?",
        description: "Transform your bathroom with our expert remodeling services. Contact us for a free consultation.",
        getQuote: "Get Free Bathroom Quote"
      }
    },

    houseCleaningService: {
      hero: {
        badge: "Professional House Cleaning",
        title: "House Cleaning Services",
        subtitle: "Reliable residential cleaning services to keep your home spotless. Regular, deep cleaning, and move-in/out services available.",
        getQuote: "Get Cleaning Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Residential Cleaning Excellence",
        description: "Keep your home clean and healthy with our professional house cleaning services. We offer flexible scheduling and customized cleaning plans for every household."
      },
      services: [
        "Regular House Cleaning",
        "Deep Cleaning Services",
        "Kitchen Cleaning",
        "Bathroom Sanitization",
        "Bedroom & Living Areas",
        "Window Cleaning",
        "Floor Care & Vacuuming",
        "Dusting & Polishing"
      ],
      features: {
        thorough: {
          title: "Thorough Cleaning",
          description: "Comprehensive cleaning checklist ensures no area is overlooked"
        },
        flexible: {
          title: "Flexible Scheduling",
          description: "Weekly, bi-weekly, monthly, or one-time cleaning services available"
        },
        trusted: {
          title: "Trusted & Insured",
          description: "Background-checked staff with full insurance coverage"
        },
        supplies: {
          title: "Eco-Friendly Supplies",
          description: "Safe, non-toxic cleaning products that are gentle on your family and pets"
        }
      },
      process: {
        title: "Our House Cleaning Process",
        subtitle: "Systematic approach to ensure consistent, high-quality cleaning results every visit."
      },
      cta: {
        title: "Ready for a Spotless Home?",
        description: "Experience the convenience of professional house cleaning. Book your service today.",
        getQuote: "Schedule House Cleaning"
      }
    },

    officeCleaningService: {
      hero: {
        badge: "Commercial Office Cleaning",
        title: "Office Cleaning Services",
        subtitle: "Professional commercial cleaning services for offices, retail spaces, and business facilities across the Netherlands.",
        getQuote: "Get Office Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Office Cleaning",
        description: "Maintain a clean, healthy work environment with our comprehensive office cleaning services. We provide flexible scheduling to minimize disruption to your business operations."
      },
      services: [
        "Daily Office Cleaning",
        "Restroom Sanitization",
        "Floor Care & Maintenance",
        "Desk & Workstation Cleaning",
        "Kitchen & Break Room",
        "Trash & Recycling",
        "Window & Glass Cleaning",
        "Carpet Cleaning"
      ],
      features: {
        professional: {
          title: "Professional Standards",
          description: "Trained cleaning staff following strict commercial cleaning protocols"
        },
        schedule: {
          title: "Flexible Scheduling",
          description: "Cleaning services during off-hours to avoid business disruption"
        },
        health: {
          title: "Health & Safety Focus",
          description: "Sanitization and disinfection protocols to maintain workplace health"
        },
        customized: {
          title: "Customized Service Plans",
          description: "Tailored cleaning programs to meet your specific business needs"
        }
      },
      process: {
        title: "Office Cleaning Process",
        subtitle: "Systematic commercial cleaning approach ensures consistent results and professional standards."
      },
      cta: {
        title: "Ready for a Cleaner Workspace?",
        description: "Improve your workplace environment with our professional office cleaning services.",
        getQuote: "Get Office Cleaning Quote"
      }
    },

    // Garden Design Service
    gardenDesignService: {
      hero: {
        badge: "Creative Garden Design",
        title: "Garden Design Services",
        subtitle: "Transform your outdoor space with custom garden design and landscaping solutions tailored to the Dutch climate and your vision.",
        getQuote: "Get Design Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Custom Garden Design",
        description: "Create beautiful, functional outdoor spaces with our professional garden design services. We combine creativity, sustainability, and practicality to design gardens that thrive in the Netherlands."
      },
      services: [
        "Garden Design & Planning",
        "Plant Selection & Layout",
        "Hardscape Design",
        "Irrigation Planning",
        "Seasonal Garden Design",
        "Sustainable Landscaping",
        "Garden Installation",
        "Maintenance Planning"
      ],
      features: {
        creative: {
          title: "Creative Design Solutions",
          description: "Unique garden designs that reflect your personality and enhance your property"
        },
        sustainable: {
          title: "Sustainable Practices",
          description: "Eco-friendly designs using native plants and water-efficient methods"
        },
        maintenance: {
          title: "Low-Maintenance Options",
          description: "Beautiful gardens designed for easy care and long-term sustainability"
        },
        consultation: {
          title: "Expert Consultation",
          description: "Professional advice on plant selection, soil conditions, and garden care"
        }
      },
      process: {
        title: "Garden Design Process",
        subtitle: "From initial consultation to final installation, we guide you through every step of creating your perfect garden."
      },
      cta: {
        title: "Ready to Transform Your Garden?",
        description: "Start creating your dream outdoor space with our professional garden design services.",
        getQuote: "Get Free Design Consultation"
      }
    },

    // Garden Maintenance Service
    gardenMaintenanceService: {
      hero: {
        badge: "Professional Garden Care",
        title: "Garden Maintenance",
        subtitle: "Keep your garden beautiful year-round with our comprehensive maintenance services including pruning, planting, and seasonal care.",
        getQuote: "Get Maintenance Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Garden Care",
        description: "Maintain the beauty and health of your garden with our professional maintenance services. Regular care ensures your outdoor space remains vibrant throughout the seasons."
      },
      services: [
        "Lawn Care & Mowing",
        "Pruning & Trimming",
        "Weeding & Pest Control",
        "Fertilization Programs",
        "Seasonal Planting",
        "Irrigation Maintenance",
        "Garden Cleanup",
        "Tree & Shrub Care"
      ],
      features: {
        regular: {
          title: "Regular Maintenance Plans",
          description: "Scheduled visits to keep your garden healthy and beautiful year-round"
        },
        seasonal: {
          title: "Seasonal Care Programs",
          description: "Specialized treatments for spring preparation, summer care, and winter protection"
        },
        equipment: {
          title: "Professional Equipment",
          description: "Commercial-grade tools and equipment for efficient, quality results"
        },
        expertise: {
          title: "Horticultural Expertise",
          description: "Knowledgeable staff with extensive plant and garden care experience"
        }
      },
      process: {
        title: "Garden Maintenance Process",
        subtitle: "Our systematic approach ensures your garden receives the right care at the right time."
      },
      cta: {
        title: "Keep Your Garden Beautiful",
        description: "Maintain your garden's beauty with our professional maintenance services.",
        getQuote: "Start Maintenance Plan"
      }
    },

    // Local Residential Moves Service
    localResidentialMovesService: {
      hero: {
        badge: "Local Moving Specialists",
        title: "Local Residential Moves",
        subtitle: "Stress-free local moving services for homes and apartments within the Netherlands. Professional, careful, and efficient relocations.",
        getQuote: "Get Moving Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Local Moving Excellence",
        description: "Make your local move smooth and stress-free with our professional residential moving services. We handle everything from packing to unpacking in your new home."
      },
      services: [
        "Local Home Moving",
        "Apartment Relocations",
        "Packing & Unpacking",
        "Furniture Protection",
        "Loading & Unloading",
        "Short-Distance Transport",
        "Same-Day Moving",
        "Storage Solutions"
      ],
      features: {
        local: {
          title: "Local Area Expertise",
          description: "Extensive knowledge of local areas, traffic patterns, and best routes"
        },
        careful: {
          title: "Careful Handling",
          description: "Professional techniques to protect your furniture and belongings"
        },
        efficient: {
          title: "Efficient Service",
          description: "Quick, organized moves that minimize time and disruption"
        },
        affordable: {
          title: "Transparent Pricing",
          description: "Clear, upfront pricing with no hidden fees or surprises"
        }
      },
      process: {
        title: "Local Moving Process",
        subtitle: "Our streamlined process ensures your local move is completed efficiently and safely."
      },
      cta: {
        title: "Ready for Your Local Move?",
        description: "Make your next move stress-free with our professional local moving services.",
        getQuote: "Get Free Moving Quote"
      }
    },

    // Office Business Relocations Service
    officeBusinessRelocationsService: {
      hero: {
        badge: "Commercial Relocation Experts",
        title: "Office & Business Relocations",
        subtitle: "Professional commercial moving services for offices, retail stores, and businesses with minimal downtime and maximum efficiency.",
        getQuote: "Get Business Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Business Relocation Specialists",
        description: "Relocate your business with confidence. Our commercial moving services are designed to minimize downtime and ensure your business operations resume quickly in your new location."
      },
      services: [
        "Office Relocations",
        "Retail Store Moving",
        "Equipment Transportation",
        "Furniture Disassembly/Assembly",
        "IT Equipment Moving",
        "File & Document Transport",
        "Weekend & After-Hours Moving",
        "Storage & Logistics"
      ],
      features: {
        minimal: {
          title: "Minimal Downtime",
          description: "Strategic planning to minimize business interruption during the move"
        },
        secure: {
          title: "Secure Handling",
          description: "Special care for sensitive equipment, documents, and valuable assets"
        },
        coordination: {
          title: "Project Coordination",
          description: "Dedicated move coordinator to manage every aspect of your relocation"
        },
        setup: {
          title: "Quick Setup",
          description: "Efficient unpacking and setup to get your business operational quickly"
        }
      },
      process: {
        title: "Business Relocation Process",
        subtitle: "Our proven process ensures your business move is executed smoothly with minimal disruption."
      },
      cta: {
        title: "Planning a Business Move?",
        description: "Trust our commercial relocation experts for a seamless business move.",
        getQuote: "Get Business Moving Quote"
      }
    },

    // All new service page translations

    // Deep Cleaning Service
    deepCleaningService: {
      hero: {
        badge: "Deep Cleaning Specialists",
        title: "Deep Cleaning Services",
        subtitle: "Intensive deep cleaning services for homes and businesses. Perfect for spring cleaning, move-in preparation, or periodic deep sanitization.",
        getQuote: "Get Deep Clean Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Comprehensive Deep Cleaning",
        description: "Our deep cleaning service goes beyond regular cleaning to tackle every corner, surface, and hidden area of your space for a truly pristine environment."
      },
      services: [
        "Complete Home Deep Clean",
        "Kitchen Deep Sanitization",
        "Bathroom Deep Scrub",
        "Appliance Cleaning",
        "Baseboard & Trim Cleaning",
        "Light Fixture Cleaning",
        "Cabinet Interior Cleaning",
        "Grout & Tile Deep Clean"
      ],
      features: {
        comprehensive: {
          title: "Comprehensive Coverage",
          description: "Every surface, corner, and hidden area receives detailed attention"
        },
        detailed: {
          title: "Detailed Checklist",
          description: "Extensive cleaning checklist ensures nothing is missed"
        },
        equipment: {
          title: "Professional Equipment",
          description: "Industrial-grade cleaning equipment for superior results"
        },
        satisfaction: {
          title: "Satisfaction Guaranteed",
          description: "We guarantee your complete satisfaction with our deep cleaning service"
        }
      },
      process: {
        title: "Deep Cleaning Process",
        subtitle: "Our methodical approach ensures every area receives the thorough attention it deserves."
      },
      cta: {
        title: "Ready for a Deep Clean?",
        description: "Experience the difference of professional deep cleaning. Perfect for special occasions or seasonal refreshes.",
        getQuote: "Get Deep Cleaning Quote"
      }
    },

    // Move In/Out Cleaning Service
    moveInOutCleaningService: {
      hero: {
        badge: "Move-In/Out Cleaning",
        title: "Move-In & Move-Out Cleaning",
        subtitle: "Professional cleaning services for moving transitions. Ensure your new home is spotless or leave your old one pristine.",
        getQuote: "Get Move Clean Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Moving Transition Cleaning",
        description: "Make your move stress-free with our specialized move-in and move-out cleaning services. We ensure spaces are ready for new occupants or left immaculate."
      },
      services: [
        "Move-In Deep Cleaning",
        "Move-Out Final Cleaning",
        "Appliance Cleaning",
        "Cabinet Interior Cleaning",
        "Window & Glass Cleaning",
        "Floor Deep Cleaning",
        "Bathroom Sanitization",
        "Kitchen Deep Clean"
      ],
      features: {
        thorough: {
          title: "Thorough Service",
          description: "Complete top-to-bottom cleaning for moving transitions"
        },
        flexible: {
          title: "Flexible Timing",
          description: "Scheduling that works with your moving timeline"
        },
        efficient: {
          title: "Efficient Service",
          description: "Quick turnaround to meet tight moving deadlines"
        },
        guarantee: {
          title: "Move-Ready Guarantee",
          description: "Spaces cleaned to move-in ready standards"
        }
      },
      process: {
        title: "Move Cleaning Process",
        subtitle: "Coordinated cleaning service that fits seamlessly into your moving schedule."
      },
      cta: {
        title: "Moving Soon?",
        description: "Let us handle the cleaning so you can focus on your move. Professional service for stress-free transitions.",
        getQuote: "Get Move Cleaning Quote"
      }
    },

    // School Cleaning Service
    schoolCleaningService: {
      hero: {
        badge: "Educational Facility Cleaning",
        title: "School Cleaning Services",
        subtitle: "Professional cleaning services for educational facilities. Safe, thorough, and scheduled around academic needs.",
        getQuote: "Get School Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Educational Facility Cleaning",
        description: "Maintain a clean, healthy learning environment with our specialized school cleaning services. We understand the unique needs of educational facilities."
      },
      services: [
        "Classroom Cleaning",
        "Restroom Sanitization",
        "Cafeteria Deep Cleaning",
        "Gymnasium Cleaning",
        "Library Maintenance",
        "Office Area Cleaning",
        "Floor Care & Waxing",
        "Disinfection Services"
      ],
      features: {
        safe: {
          title: "Child-Safe Products",
          description: "Non-toxic, eco-friendly cleaning products safe for students and staff"
        },
        schedule: {
          title: "Academic Schedule Friendly",
          description: "Cleaning scheduled around school hours and academic calendar"
        },
        health: {
          title: "Health Standards",
          description: "Strict sanitization protocols to maintain healthy learning environments"
        },
        experienced: {
          title: "Educational Experience",
          description: "Specialized experience in cleaning educational facilities"
        }
      },
      process: {
        title: "School Cleaning Process",
        subtitle: "Systematic approach designed specifically for educational facility needs."
      },
      cta: {
        title: "Partner with Us for Clean Schools",
        description: "Ensure a healthy learning environment for students and staff with our professional school cleaning services.",
        getQuote: "Get School Cleaning Quote"
      }
    },

    // Disinfecting Service
    disinfectingService: {
      hero: {
        badge: "Professional Disinfection",
        title: "Disinfecting Services",
        subtitle: "Medical-grade disinfection services for homes, offices, and commercial spaces. Protect your space from harmful bacteria and viruses.",
        getQuote: "Get Disinfection Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Medical-Grade Disinfection",
        description: "Protect your space with our professional disinfection services using hospital-grade products and proven techniques for maximum protection."
      },
      services: [
        "Electrostatic Disinfection",
        "Surface Sanitization",
        "Air Purification",
        "High-Touch Point Focus",
        "Full Facility Treatment",
        "Ongoing Protection Plans",
        "Emergency Disinfection",
        "Certification Documentation"
      ],
      features: {
        medical: {
          title: "Medical-Grade Standards",
          description: "Hospital-grade disinfectants and proven sanitization protocols"
        },
        certified: {
          title: "Certified Technicians",
          description: "Trained and certified staff following strict safety protocols"
        },
        safe: {
          title: "Safe for Occupancy",
          description: "Safe for immediate re-occupancy after treatment"
        },
        thorough: {
          title: "Complete Coverage",
          description: "Comprehensive treatment of all surfaces and air spaces"
        }
      },
      process: {
        title: "Disinfection Process",
        subtitle: "Professional-grade disinfection process ensures maximum protection and safety."
      },
      cta: {
        title: "Protect Your Space Today",
        description: "Ensure the safety of your environment with our professional disinfection services.",
        getQuote: "Get Disinfection Quote"
      }
    },

    // Floor Cleaning Service
    floorCleaningService: {
      hero: {
        badge: "Professional Floor Care",
        title: "Floor Cleaning Services",
        subtitle: "Specialized floor cleaning and maintenance for all types of flooring. Restore beauty and extend the life of your floors.",
        getQuote: "Get Floor Care Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Floor Care",
        description: "Restore and maintain the beauty of your floors with our specialized cleaning services for hardwood, tile, carpet, and specialty flooring materials."
      },
      services: [
        "Hardwood Floor Cleaning",
        "Tile & Grout Cleaning",
        "Carpet Deep Cleaning",
        "Stone Floor Restoration",
        "Floor Polishing & Waxing",
        "Stain Removal",
        "Protective Coating Application",
        "Regular Maintenance Plans"
      ],
      features: {
        specialized: {
          title: "Specialized Techniques",
          description: "Floor-specific cleaning methods for optimal results on every surface type"
        },
        equipment: {
          title: "Professional Equipment",
          description: "Industrial-grade cleaning equipment designed for professional floor care"
        },
        restoration: {
          title: "Restoration Services",
          description: "Restore damaged or worn floors to their original beauty"
        },
        maintenance: {
          title: "Maintenance Programs",
          description: "Regular maintenance schedules to keep floors looking their best"
        }
      },
      process: {
        title: "Floor Cleaning Process",
        subtitle: "Specialized process tailored to your specific flooring type and condition."
      },
      cta: {
        title: "Restore Your Floors Today",
        description: "Bring back the beauty of your floors with our professional cleaning and restoration services.",
        getQuote: "Get Floor Care Quote"
      }
    },

    // Glass Washing Service
    glassWashingService: {
      hero: {
        badge: "Professional Window Cleaning",
        title: "Glass & Window Washing",
        subtitle: "Crystal-clear windows and glass surfaces with professional cleaning techniques. Residential and commercial glass cleaning services.",
        getQuote: "Get Window Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Crystal Clear Results",
        description: "Achieve spotless, streak-free windows and glass surfaces with our professional glass cleaning services for homes and businesses."
      },
      services: [
        "Interior Window Cleaning",
        "Exterior Window Cleaning",
        "Glass Door Cleaning",
        "Storefront Glass Cleaning",
        "Skylight Cleaning",
        "Mirror Cleaning",
        "Screen Cleaning",
        "Frame & Sill Cleaning"
      ],
      features: {
        crystal: {
          title: "Crystal Clear Results",
          description: "Professional techniques ensure streak-free, spotless glass surfaces"
        },
        safety: {
          title: "Safety First",
          description: "Proper safety equipment and procedures for all glass cleaning tasks"
        },
        equipment: {
          title: "Professional Equipment",
          description: "Specialized tools and eco-friendly solutions for superior results"
        },
        reliable: {
          title: "Reliable Service",
          description: "Consistent, dependable service you can count on"
        }
      },
      process: {
        title: "Glass Cleaning Process",
        subtitle: "Professional window cleaning process ensures crystal clear results every time."
      },
      cta: {
        title: "See the Difference Clear Windows Make",
        description: "Transform your view with our professional glass and window cleaning services.",
        getQuote: "Get Window Cleaning Quote"
      }
    },

    // Solar Panel Cleaning Service
    solarPanelCleaningService: {
      hero: {
        badge: "Solar Panel Maintenance",
        title: "Solar Panel Cleaning",
        subtitle: "Maximize your solar panel efficiency with professional cleaning services. Safe, effective cleaning to optimize energy production.",
        getQuote: "Get Solar Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Maximize Solar Efficiency",
        description: "Keep your solar panels operating at peak efficiency with our specialized cleaning services designed specifically for photovoltaic systems."
      },
      services: [
        "Solar Panel Washing",
        "Efficiency Assessment",
        "Debris Removal",
        "Panel Inspection",
        "Inverter Cleaning",
        "System Monitoring",
        "Maintenance Planning",
        "Performance Optimization"
      ],
      features: {
        efficiency: {
          title: "Maximize Efficiency",
          description: "Clean panels can increase energy production by up to 25%"
        },
        specialized: {
          title: "Specialized Service",
          description: "Techniques and equipment designed specifically for solar panels"
        },
        safe: {
          title: "Safe Methods",
          description: "Gentle cleaning methods that won't damage sensitive panel surfaces"
        },
        maintenance: {
          title: "Regular Maintenance",
          description: "Scheduled cleaning to maintain optimal performance year-round"
        }
      },
      process: {
        title: "Solar Panel Cleaning Process",
        subtitle: "Specialized process designed to safely and effectively clean photovoltaic systems."
      },
      cta: {
        title: "Boost Your Solar Performance",
        description: "Maximize your solar investment with professional panel cleaning and maintenance services.",
        getQuote: "Get Solar Cleaning Quote"
      }
    },

    // Housekeeping Service
    housekeepingService: {
      hero: {
        badge: "Professional Housekeeping",
        title: "Housekeeping Services",
        subtitle: "Regular housekeeping services to maintain a clean, organized home. Flexible scheduling and personalized service plans.",
        getQuote: "Get Housekeeping Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Regular Housekeeping Excellence",
        description: "Maintain a consistently clean and organized home with our professional housekeeping services tailored to your lifestyle and preferences."
      },
      services: [
        "Regular Housekeeping",
        "Laundry Services",
        "Bed Making & Linen Care",
        "Kitchen Maintenance",
        "Bathroom Upkeep",
        "Organization Services",
        "Light Meal Preparation",
        "Pet Care Assistance"
      ],
      features: {
        regular: {
          title: "Regular Schedule",
          description: "Consistent housekeeping service to maintain your home's cleanliness"
        },
        trustworthy: {
          title: "Trustworthy Staff",
          description: "Background-checked, reliable housekeepers you can trust in your home"
        },
        customized: {
          title: "Customized Service",
          description: "Personalized housekeeping plans tailored to your specific needs"
        },
        reliable: {
          title: "Reliable Service",
          description: "Dependable service you can count on week after week"
        }
      },
      process: {
        title: "Housekeeping Process",
        subtitle: "Personalized housekeeping service designed around your lifestyle and preferences."
      },
      cta: {
        title: "Enjoy a Well-Maintained Home",
        description: "Free up your time with professional housekeeping services tailored to your needs.",
        getQuote: "Get Housekeeping Quote"
      }
    },

    // Painting Service
    paintingService: {
      hero: {
        badge: "Professional Painting Services",
        title: "Painting Services",
        subtitle: "Interior and exterior painting services with premium paints and expert application. Transform your space with professional results.",
        getQuote: "Get Painting Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Painting Excellence",
        description: "Transform your home or business with our professional painting services using premium paints and expert techniques for beautiful, lasting results."
      },
      services: [
        "Interior Painting",
        "Exterior Painting",
        "Wall Preparation",
        "Trim & Detail Work",
        "Ceiling Painting",
        "Color Consultation",
        "Wallpaper Removal",
        "Surface Repair"
      ],
      features: {
        quality: {
          title: "Premium Quality Paints",
          description: "High-quality paints and materials for beautiful, long-lasting results"
        },
        color: {
          title: "Color Expertise",
          description: "Professional color consultation to achieve your perfect look"
        },
        preparation: {
          title: "Thorough Preparation",
          description: "Proper surface preparation ensures optimal paint adhesion and finish"
        },
        cleanup: {
          title: "Complete Cleanup",
          description: "Thorough cleanup leaves your space ready to enjoy immediately"
        }
      },
      process: {
        title: "Painting Process",
        subtitle: "Professional painting process ensures beautiful results that stand the test of time."
      },
      cta: {
        title: "Ready to Transform Your Space?",
        description: "Give your home or business a fresh new look with our professional painting services.",
        getQuote: "Get Painting Quote"
      }
    },

    // Renovations Service
    renovationsService: {
      hero: {
        badge: "Complete Renovations",
        title: "Home & Office Renovations",
        subtitle: "Complete renovation services for homes and businesses. From concept to completion with quality craftsmanship and attention to detail.",
        getQuote: "Get Renovation Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Renovation Services",
        description: "Transform your space with our comprehensive renovation services covering everything from design planning to final finishing touches."
      },
      services: [
        "Complete Home Renovations",
        "Office Renovations",
        "Room Additions",
        "Structural Modifications",
        "Design & Planning",
        "Permit Assistance",
        "Project Management",
        "Final Finishing"
      ],
      features: {
        comprehensive: {
          title: "Comprehensive Service",
          description: "Complete renovation services from initial design to final walkthrough"
        },
        design: {
          title: "Design Expertise",
          description: "Professional design services to maximize your space's potential"
        },
        quality: {
          title: "Quality Craftsmanship",
          description: "Skilled craftsmen dedicated to delivering superior results"
        },
        timeline: {
          title: "Timeline Management",
          description: "Efficient project management keeps renovations on schedule and budget"
        }
      },
      process: {
        title: "Renovation Process",
        subtitle: "Systematic approach ensures your renovation project exceeds expectations."
      },
      cta: {
        title: "Ready to Renovate?",
        description: "Transform your space with our comprehensive renovation services. Contact us to discuss your project.",
        getQuote: "Get Renovation Quote"
      }
    },

    // Construction Work Helpers Service
    constructionWorkHelpersService: {
      hero: {
        badge: "Construction Support",
        title: "Construction Work Helpers",
        subtitle: "Skilled construction helpers and laborers for your projects. Reliable support for contractors and construction teams.",
        getQuote: "Get Helper Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Skilled Construction Support",
        description: "Supplement your construction team with our skilled helpers and laborers. Flexible staffing solutions for projects of any size."
      },
      services: [
        "General Labor",
        "Material Handling",
        "Site Cleanup",
        "Tool & Equipment Support",
        "Demolition Assistance",
        "Installation Support",
        "Safety Compliance",
        "Project Assistance"
      ],
      features: {
        skilled: {
          title: "Skilled Workers",
          description: "Experienced construction helpers with relevant skills and training"
        },
        flexible: {
          title: "Flexible Staffing",
          description: "Short-term or long-term staffing solutions to meet project needs"
        },
        reliable: {
          title: "Reliable Service",
          description: "Dependable workers who show up on time and ready to work"
        },
        safety: {
          title: "Safety Focused",
          description: "All workers trained in construction safety protocols and procedures"
        }
      },
      process: {
        title: "Helper Placement Process",
        subtitle: "Quick, efficient process to get skilled helpers on your construction site."
      },
      cta: {
        title: "Need Construction Support?",
        description: "Get the skilled help you need for your construction projects. Reliable workers when you need them.",
        getQuote: "Get Construction Help Quote"
      }
    },

    // Student Moves Service
    studentMovesService: {
      hero: {
        badge: "Student Moving Services",
        title: "Student Moves",
        subtitle: "Affordable moving services designed for students. Flexible, budget-friendly solutions for dorm, apartment, and seasonal moves.",
        getQuote: "Get Student Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Student Moving Solutions",
        description: "Specialized moving services for students with flexible scheduling, affordable rates, and understanding of student needs and budgets."
      },
      services: [
        "Dorm Room Moves",
        "Apartment Relocations",
        "Seasonal Storage",
        "Summer Break Moves",
        "Study Abroad Storage",
        "Shared Moving Services",
        "Last-Minute Moves",
        "Budget Moving Options"
      ],
      features: {
        affordable: {
          title: "Student-Friendly Pricing",
          description: "Budget-conscious pricing designed for student finances"
        },
        flexible: {
          title: "Flexible Scheduling",
          description: "Scheduling that works around academic calendars and student needs"
        },
        understanding: {
          title: "Student Understanding",
          description: "We understand the unique challenges and needs of student moves"
        },
        storage: {
          title: "Storage Solutions",
          description: "Affordable storage options for seasonal and study abroad needs"
        }
      },
      process: {
        title: "Student Move Process",
        subtitle: "Streamlined moving process designed specifically for student needs and schedules."
      },
      cta: {
        title: "Moving Made Easy for Students",
        description: "Focus on your studies while we handle your move. Affordable, reliable service for students.",
        getQuote: "Get Student Moving Quote"
      }
    },

    // Senior Relocation Service
    seniorRelocationService: {
      hero: {
        badge: "Senior Moving Specialists",
        title: "Senior Relocation Services",
        subtitle: "Compassionate moving services for seniors with comprehensive support, careful handling, and understanding of unique needs.",
        getQuote: "Get Senior Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Compassionate Senior Moving",
        description: "Specialized moving services for seniors with extra care, patience, and comprehensive support throughout the entire relocation process."
      },
      services: [
        "Complete Relocation Management",
        "Downsizing Assistance",
        "Packing & Unpacking",
        "Estate Sale Coordination",
        "Donation Management",
        "Setup & Organization",
        "Family Coordination",
        "Emotional Support"
      ],
      features: {
        compassionate: {
          title: "Compassionate Service",
          description: "Understanding and patient approach to senior moving needs"
        },
        comprehensive: {
          title: "Comprehensive Support",
          description: "Full-service support from planning through final setup"
        },
        experienced: {
          title: "Senior Experience",
          description: "Specialized experience in senior relocation challenges and needs"
        },
        support: {
          title: "Family Support",
          description: "Support and communication with family members throughout the process"
        }
      },
      process: {
        title: "Senior Relocation Process",
        subtitle: "Caring, comprehensive process designed specifically for senior moving needs."
      },
      cta: {
        title: "Caring Support for Senior Moves",
        description: "Make the transition easier with our compassionate senior relocation services.",
        getQuote: "Get Senior Moving Quote"
      }
    },

    // Packing Services
    packingService: {
      hero: {
        badge: "Professional Packing",
        title: "Packing & Furniture Services",
        subtitle: "Expert packing services and furniture handling for moves and storage. Protect your belongings with professional packing techniques.",
        getQuote: "Get Packing Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Packing Excellence",
        description: "Protect your valuable belongings with our expert packing services using quality materials and proven techniques for safe transport and storage."
      },
      services: [
        "Complete Packing Service",
        "Fragile Item Packing",
        "Furniture Wrapping",
        "Custom Crating",
        "Unpacking Services",
        "Furniture Assembly",
        "Picture & Art Packing",
        "Electronics Packing"
      ],
      features: {
        professional: {
          title: "Professional Techniques",
          description: "Expert packing methods to ensure maximum protection during transport"
        },
        materials: {
          title: "Quality Materials",
          description: "Premium packing materials for optimal protection of your belongings"
        },
        efficient: {
          title: "Efficient Service",
          description: "Quick, systematic packing that saves you time and stress"
        },
        careful: {
          title: "Careful Handling",
          description: "Special attention to fragile and valuable items throughout the process"
        }
      },
      process: {
        title: "Packing Process",
        subtitle: "Systematic packing approach ensures your belongings are protected every step of the way."
      },
      cta: {
        title: "Protect Your Belongings",
        description: "Ensure safe transport of your valuable items with our professional packing services.",
        getQuote: "Get Packing Quote"
      }
    },

    // Tiling Service
    tilingService: {
      hero: {
        badge: "Professional Tiling Services",
        title: "Tiling Services",
        subtitle: "Expert tile installation for bathrooms, kitchens, floors, and walls with precision and quality craftsmanship.",
        getQuote: "Get Tiling Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Tile Installation",
        description: "Transform your space with our expert tiling services. We specialize in ceramic, porcelain, natural stone, and mosaic tile installation for residential and commercial properties."
      },
      services: [
        "Bathroom Tiling",
        "Kitchen Backsplashes",
        "Floor Tiling",
        "Wall Tiling",
        "Natural Stone Installation",
        "Mosaic Tiling",
        "Tile Repair & Replacement",
        "Waterproofing"
      ],
      features: {
        quality: {
          title: "Premium Quality Materials",
          description: "We use only the highest quality tiles and adhesives for lasting results"
        },
        materials: {
          title: "Wide Range of Materials",
          description: "Ceramic, porcelain, natural stone, and specialty tiles available"
        },
        precision: {
          title: "Precise Installation",
          description: "Meticulous attention to detail ensures perfect alignment and finish"
        },
        warranty: {
          title: "Workmanship Warranty",
          description: "All tile installations come with our comprehensive warranty"
        }
      },
      process: {
        title: "Our Tiling Process",
        subtitle: "From surface preparation to final sealing, we ensure perfect tile installation every time."
      },
      cta: {
        title: "Ready for Beautiful New Tiles?",
        description: "Contact us today for a free consultation and detailed quote for your tiling project.",
        getQuote: "Get Free Tiling Quote"
      }
    },

    // Kitchen Renovation Service
    kitchenRenovationService: {
      hero: {
        badge: "Kitchen Renovation Experts",
        title: "Kitchen Renovation",
        subtitle: "Transform your kitchen with our complete renovation services. Modern designs, quality materials, and expert craftsmanship.",
        getQuote: "Get Kitchen Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Kitchen Transformation",
        description: "Create the kitchen of your dreams with our full renovation services. From design consultation to final installation, we handle every aspect of your kitchen renovation project."
      },
      services: [
        "Kitchen Design & Planning",
        "Cabinet Installation",
        "Countertop Installation",
        "Appliance Integration",
        "Plumbing & Electrical",
        "Flooring Installation",
        "Backsplash Tiling",
        "Lighting Design"
      ],
      features: {
        custom: {
          title: "Custom Design Solutions",
          description: "Tailored kitchen designs that match your lifestyle and preferences"
        },
        quality: {
          title: "Quality Craftsmanship",
          description: "Expert installation using premium materials and proven techniques"
        },
        timeline: {
          title: "Efficient Timeline",
          description: "Projects completed on schedule with minimal disruption to your home"
        },
        warranty: {
          title: "Comprehensive Warranty",
          description: "Full warranty coverage on all materials and workmanship"
        }
      },
      process: {
        title: "Kitchen Renovation Process",
        subtitle: "Our systematic approach ensures your kitchen renovation is completed to perfection."
      },
      cta: {
        title: "Ready for Your Dream Kitchen?",
        description: "Start your kitchen transformation today with a free design consultation and detailed quote.",
        getQuote: "Get Free Kitchen Quote"
      }
    },

    // Bathroom Remodel Service
    bathroomRemodelService: {
      hero: {
        badge: "Bathroom Remodeling Specialists",
        title: "Bathroom Remodeling",
        subtitle: "Complete bathroom renovations with modern fixtures, quality materials, and expert installation throughout the Netherlands.",
        getQuote: "Get Bathroom Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Bathroom Renovation",
        description: "Transform your bathroom into a modern, functional space with our comprehensive remodeling services. We handle everything from design to final installation."
      },
      services: [
        "Bathroom Design & Layout",
        "Plumbing & Electrical",
        "Tile Installation",
        "Fixture Installation",
        "Vanity & Storage Solutions",
        "Shower & Bath Installation",
        "Waterproofing",
        "Ventilation Systems"
      ],
      features: {
        modern: {
          title: "Modern Design Solutions",
          description: "Contemporary bathroom designs with the latest fixtures and finishes"
        },
        plumbing: {
          title: "Complete Plumbing Services",
          description: "Full plumbing installation and updates by certified professionals"
        },
        waterproof: {
          title: "Waterproofing Expertise",
          description: "Proper waterproofing to prevent moisture damage and ensure longevity"
        },
        fixtures: {
          title: "Quality Fixtures",
          description: "Premium bathroom fixtures and accessories for lasting performance"
        }
      },
      process: {
        title: "Bathroom Remodeling Process",
        subtitle: "Our proven process ensures your bathroom renovation meets your expectations and timeline."
      },
      cta: {
        title: "Ready for a New Bathroom?",
        description: "Transform your bathroom with our expert remodeling services. Contact us for a free consultation.",
        getQuote: "Get Free Bathroom Quote"
      }
    },

    // House Cleaning Service
    houseCleaningService: {
      hero: {
        badge: "Professional House Cleaning",
        title: "House Cleaning Services",
        subtitle: "Reliable residential cleaning services to keep your home spotless. Regular, deep cleaning, and move-in/out services available.",
        getQuote: "Get Cleaning Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Residential Cleaning Excellence",
        description: "Keep your home clean and healthy with our professional house cleaning services. We offer flexible scheduling and customized cleaning plans for every household."
      },
      services: [
        "Regular House Cleaning",
        "Deep Cleaning Services",
        "Kitchen Cleaning",
        "Bathroom Sanitization",
        "Bedroom & Living Areas",
        "Window Cleaning",
        "Floor Care & Vacuuming",
        "Dusting & Polishing"
      ],
      features: {
        thorough: {
          title: "Thorough Cleaning",
          description: "Comprehensive cleaning checklist ensures no area is overlooked"
        },
        flexible: {
          title: "Flexible Scheduling",
          description: "Weekly, bi-weekly, monthly, or one-time cleaning services available"
        },
        trusted: {
          title: "Trusted & Insured",
          description: "Background-checked staff with full insurance coverage"
        },
        supplies: {
          title: "Eco-Friendly Supplies",
          description: "Safe, non-toxic cleaning products that are gentle on your family and pets"
        }
      },
      process: {
        title: "Our House Cleaning Process",
        subtitle: "Systematic approach to ensure consistent, high-quality cleaning results every visit."
      },
      cta: {
        title: "Ready for a Spotless Home?",
        description: "Experience the convenience of professional house cleaning. Book your service today.",
        getQuote: "Schedule House Cleaning"
      }
    },

    // Office Cleaning Service
    officeCleaningService: {
      hero: {
        badge: "Commercial Office Cleaning",
        title: "Office Cleaning Services",
        subtitle: "Professional commercial cleaning services for offices, retail spaces, and business facilities across the Netherlands.",
        getQuote: "Get Office Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Office Cleaning",
        description: "Maintain a clean, healthy work environment with our comprehensive office cleaning services. We provide flexible scheduling to minimize disruption to your business operations."
      },
      services: [
        "Daily Office Cleaning",
        "Restroom Sanitization",
        "Floor Care & Maintenance",
        "Desk & Workstation Cleaning",
        "Kitchen & Break Room",
        "Trash & Recycling",
        "Window & Glass Cleaning",
        "Carpet Cleaning"
      ],
      features: {
        professional: {
          title: "Professional Standards",
          description: "Trained cleaning staff following strict commercial cleaning protocols"
        },
        schedule: {
          title: "Flexible Scheduling",
          description: "Cleaning services during off-hours to avoid business disruption"
        },
        health: {
          title: "Health & Safety Focus",
          description: "Sanitization and disinfection protocols to maintain workplace health"
        },
        customized: {
          title: "Customized Service Plans",
          description: "Tailored cleaning programs to meet your specific business needs"
        }
      },
      process: {
        title: "Office Cleaning Process",
        subtitle: "Systematic commercial cleaning approach ensures consistent results and professional standards."
      },
      cta: {
        title: "Ready for a Cleaner Workspace?",
        description: "Improve your workplace environment with our professional office cleaning services.",
        getQuote: "Get Office Cleaning Quote"
      }
    },

    // Garden Design Service
    gardenDesignService: {
      hero: {
        badge: "Creative Garden Design",
        title: "Garden Design Services",
        subtitle: "Transform your outdoor space with custom garden design and landscaping solutions tailored to the Dutch climate and your vision.",
        getQuote: "Get Design Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Custom Garden Design",
        description: "Create beautiful, functional outdoor spaces with our professional garden design services. We combine creativity, sustainability, and practicality to design gardens that thrive in the Netherlands."
      },
      services: [
        "Garden Design & Planning",
        "Plant Selection & Layout",
        "Hardscape Design",
        "Irrigation Planning",
        "Seasonal Garden Design",
        "Sustainable Landscaping",
        "Garden Installation",
        "Maintenance Planning"
      ],
      features: {
        creative: {
          title: "Creative Design Solutions",
          description: "Unique garden designs that reflect your personality and enhance your property"
        },
        sustainable: {
          title: "Sustainable Practices",
          description: "Eco-friendly designs using native plants and water-efficient methods"
        },
        maintenance: {
          title: "Low-Maintenance Options",
          description: "Beautiful gardens designed for easy care and long-term sustainability"
        },
        consultation: {
          title: "Expert Consultation",
          description: "Professional advice on plant selection, soil conditions, and garden care"
        }
      },
      process: {
        title: "Garden Design Process",
        subtitle: "From initial consultation to final installation, we guide you through every step of creating your perfect garden."
      },
      cta: {
        title: "Ready to Transform Your Garden?",
        description: "Start creating your dream outdoor space with our professional garden design services.",
        getQuote: "Get Free Design Consultation"
      }
    },

    // Garden Maintenance Service
    gardenMaintenanceService: {
      hero: {
        badge: "Professional Garden Care",
        title: "Garden Maintenance",
        subtitle: "Keep your garden beautiful year-round with our comprehensive maintenance services including pruning, planting, and seasonal care.",
        getQuote: "Get Maintenance Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Garden Care",
        description: "Maintain the beauty and health of your garden with our professional maintenance services. Regular care ensures your outdoor space remains vibrant throughout the seasons."
      },
      services: [
        "Lawn Care & Mowing",
        "Pruning & Trimming",
        "Weeding & Pest Control",
        "Fertilization Programs",
        "Seasonal Planting",
        "Irrigation Maintenance",
        "Garden Cleanup",
        "Tree & Shrub Care"
      ],
      features: {
        regular: {
          title: "Regular Maintenance Plans",
          description: "Scheduled visits to keep your garden healthy and beautiful year-round"
        },
        seasonal: {
          title: "Seasonal Care Programs",
          description: "Specialized treatments for spring preparation, summer care, and winter protection"
        },
        equipment: {
          title: "Professional Equipment",
          description: "Commercial-grade tools and equipment for efficient, quality results"
        },
        expertise: {
          title: "Horticultural Expertise",
          description: "Knowledgeable staff with extensive plant and garden care experience"
        }
      },
      process: {
        title: "Garden Maintenance Process",
        subtitle: "Our systematic approach ensures your garden receives the right care at the right time."
      },
      cta: {
        title: "Keep Your Garden Beautiful",
        description: "Maintain your garden's beauty with our professional maintenance services.",
        getQuote: "Start Maintenance Plan"
      }
    },

    // Local Residential Moves Service
    localResidentialMovesService: {
      hero: {
        badge: "Local Moving Specialists",
        title: "Local Residential Moves",
        subtitle: "Stress-free local moving services for homes and apartments within the Netherlands. Professional, careful, and efficient relocations.",
        getQuote: "Get Moving Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Local Moving Excellence",
        description: "Make your local move smooth and stress-free with our professional residential moving services. We handle everything from packing to unpacking in your new home."
      },
      services: [
        "Local Home Moving",
        "Apartment Relocations",
        "Packing & Unpacking",
        "Furniture Protection",
        "Loading & Unloading",
        "Short-Distance Transport",
        "Same-Day Moving",
        "Storage Solutions"
      ],
      features: {
        local: {
          title: "Local Area Expertise",
          description: "Extensive knowledge of local areas, traffic patterns, and best routes"
        },
        careful: {
          title: "Careful Handling",
          description: "Professional techniques to protect your furniture and belongings"
        },
        efficient: {
          title: "Efficient Service",
          description: "Quick, organized moves that minimize time and disruption"
        },
        affordable: {
          title: "Transparent Pricing",
          description: "Clear, upfront pricing with no hidden fees or surprises"
        }
      },
      process: {
        title: "Local Moving Process",
        subtitle: "Our streamlined process ensures your local move is completed efficiently and safely."
      },
      cta: {
        title: "Ready for Your Local Move?",
        description: "Make your next move stress-free with our professional local moving services.",
        getQuote: "Get Free Moving Quote"
      }
    },

    // Office Business Relocations Service
    officeBusinessRelocationsService: {
      hero: {
        badge: "Commercial Relocation Experts",
        title: "Office & Business Relocations",
        subtitle: "Professional commercial moving services for offices, retail stores, and businesses with minimal downtime and maximum efficiency.",
        getQuote: "Get Business Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Business Relocation Specialists",
        description: "Relocate your business with confidence. Our commercial moving services are designed to minimize downtime and ensure your business operations resume quickly in your new location."
      },
      services: [
        "Office Relocations",
        "Retail Store Moving",
        "Equipment Transportation",
        "Furniture Disassembly/Assembly",
        "IT Equipment Moving",
        "File & Document Transport",
        "Weekend & After-Hours Moving",
        "Storage & Logistics"
      ],
      features: {
        minimal: {
          title: "Minimal Downtime",
          description: "Strategic planning to minimize business interruption during the move"
        },
        secure: {
          title: "Secure Handling",
          description: "Special care for sensitive equipment, documents, and valuable assets"
        },
        coordination: {
          title: "Project Coordination",
          description: "Dedicated move coordinator to manage every aspect of your relocation"
        },
        setup: {
          title: "Quick Setup",
          description: "Efficient unpacking and setup to get your business operational quickly"
        }
      },
      process: {
        title: "Business Relocation Process",
        subtitle: "Our proven process ensures your business move is executed smoothly with minimal disruption."
      },
      cta: {
        title: "Planning a Business Move?",
        description: "Trust our commercial relocation experts for a seamless business move.",
        getQuote: "Get Business Moving Quote"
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

    // Service Pages Translations
    tilingService: {
      hero: {
        badge: "Professional Tiling Services",
        title: "Tiling Services",
        subtitle: "Expert tile installation for bathrooms, kitchens, floors, and walls with precision and quality craftsmanship.",
        getQuote: "Get Tiling Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Tile Installation",
        description: "Transform your space with our expert tiling services. We specialize in ceramic, porcelain, natural stone, and mosaic tile installation for residential and commercial properties."
      },
      services: [
        "Bathroom Tiling",
        "Kitchen Backsplashes",
        "Floor Tiling",
        "Wall Tiling",
        "Natural Stone Installation",
        "Mosaic Tiling",
        "Tile Repair & Replacement",
        "Waterproofing"
      ],
      features: {
        quality: {
          title: "Premium Quality Materials",
          description: "We use only the highest quality tiles and adhesives for lasting results"
        },
        materials: {
          title: "Wide Range of Materials",
          description: "Ceramic, porcelain, natural stone, and specialty tiles available"
        },
        precision: {
          title: "Precise Installation",
          description: "Meticulous attention to detail ensures perfect alignment and finish"
        },
        warranty: {
          title: "Workmanship Warranty",
          description: "All tile installations come with our comprehensive warranty"
        }
      },
      process: {
        title: "Our Tiling Process",
        subtitle: "From surface preparation to final sealing, we ensure perfect tile installation every time."
      },
      cta: {
        title: "Ready for Beautiful New Tiles?",
        description: "Contact us today for a free consultation and detailed quote for your tiling project.",
        getQuote: "Get Free Tiling Quote"
      }
    },

    kitchenRenovationService: {
      hero: {
        badge: "Kitchen Renovation Experts",
        title: "Kitchen Renovation",
        subtitle: "Transform your kitchen with our complete renovation services. Modern designs, quality materials, and expert craftsmanship.",
        getQuote: "Get Kitchen Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Kitchen Transformation",
        description: "Create the kitchen of your dreams with our full renovation services. From design consultation to final installation, we handle every aspect of your kitchen renovation project."
      },
      services: [
        "Kitchen Design & Planning",
        "Cabinet Installation",
        "Countertop Installation",
        "Appliance Integration",
        "Plumbing & Electrical",
        "Flooring Installation",
        "Backsplash Tiling",
        "Lighting Design"
      ],
      features: {
        custom: {
          title: "Custom Design Solutions",
          description: "Tailored kitchen designs that match your lifestyle and preferences"
        },
        quality: {
          title: "Quality Craftsmanship",
          description: "Expert installation using premium materials and proven techniques"
        },
        timeline: {
          title: "Efficient Timeline",
          description: "Projects completed on schedule with minimal disruption to your home"
        },
        warranty: {
          title: "Comprehensive Warranty",
          description: "Full warranty coverage on all materials and workmanship"
        }
      },
      process: {
        title: "Kitchen Renovation Process",
        subtitle: "Our systematic approach ensures your kitchen renovation is completed to perfection."
      },
      cta: {
        title: "Ready for Your Dream Kitchen?",
        description: "Start your kitchen transformation today with a free design consultation and detailed quote.",
        getQuote: "Get Free Kitchen Quote"
      }
    },

    bathroomRemodelService: {
      hero: {
        badge: "Bathroom Remodeling Specialists",
        title: "Bathroom Remodeling",
        subtitle: "Complete bathroom renovations with modern fixtures, quality materials, and expert installation throughout the Netherlands.",
        getQuote: "Get Bathroom Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Bathroom Renovation",
        description: "Transform your bathroom into a modern, functional space with our comprehensive remodeling services. We handle everything from design to final installation."
      },
      services: [
        "Bathroom Design & Layout",
        "Plumbing & Electrical",
        "Tile Installation",
        "Fixture Installation",
        "Vanity & Storage Solutions",
        "Shower & Bath Installation",
        "Waterproofing",
        "Ventilation Systems"
      ],
      features: {
        modern: {
          title: "Modern Design Solutions",
          description: "Contemporary bathroom designs with the latest fixtures and finishes"
        },
        plumbing: {
          title: "Complete Plumbing Services",
          description: "Full plumbing installation and updates by certified professionals"
        },
        waterproof: {
          title: "Waterproofing Expertise",
          description: "Proper waterproofing to prevent moisture damage and ensure longevity"
        },
        fixtures: {
          title: "Quality Fixtures",
          description: "Premium bathroom fixtures and accessories for lasting performance"
        }
      },
      process: {
        title: "Bathroom Remodeling Process",
        subtitle: "Our proven process ensures your bathroom renovation meets your expectations and timeline."
      },
      cta: {
        title: "Ready for a New Bathroom?",
        description: "Transform your bathroom with our expert remodeling services. Contact us for a free consultation.",
        getQuote: "Get Free Bathroom Quote"
      }
    },

    houseCleaningService: {
      hero: {
        badge: "Professional House Cleaning",
        title: "House Cleaning Services",
        subtitle: "Reliable residential cleaning services to keep your home spotless. Regular, deep cleaning, and move-in/out services available.",
        getQuote: "Get Cleaning Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Residential Cleaning Excellence",
        description: "Keep your home clean and healthy with our professional house cleaning services. We offer flexible scheduling and customized cleaning plans for every household."
      },
      services: [
        "Regular House Cleaning",
        "Deep Cleaning Services",
        "Kitchen Cleaning",
        "Bathroom Sanitization",
        "Bedroom & Living Areas",
        "Window Cleaning",
        "Floor Care & Vacuuming",
        "Dusting & Polishing"
      ],
      features: {
        thorough: {
          title: "Thorough Cleaning",
          description: "Comprehensive cleaning checklist ensures no area is overlooked"
        },
        flexible: {
          title: "Flexible Scheduling",
          description: "Weekly, bi-weekly, monthly, or one-time cleaning services available"
        },
        trusted: {
          title: "Trusted & Insured",
          description: "Background-checked staff with full insurance coverage"
        },
        supplies: {
          title: "Eco-Friendly Supplies",
          description: "Safe, non-toxic cleaning products that are gentle on your family and pets"
        }
      },
      process: {
        title: "Our House Cleaning Process",
        subtitle: "Systematic approach to ensure consistent, high-quality cleaning results every visit."
      },
      cta: {
        title: "Ready for a Spotless Home?",
        description: "Experience the convenience of professional house cleaning. Book your service today.",
        getQuote: "Schedule House Cleaning"
      }
    },

    officeCleaningService: {
      hero: {
        badge: "Commercial Office Cleaning",
        title: "Office Cleaning Services",
        subtitle: "Professional commercial cleaning services for offices, retail spaces, and business facilities across the Netherlands.",
        getQuote: "Get Office Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Office Cleaning",
        description: "Maintain a clean, healthy work environment with our comprehensive office cleaning services. We provide flexible scheduling to minimize disruption to your business operations."
      },
      services: [
        "Daily Office Cleaning",
        "Restroom Sanitization",
        "Floor Care & Maintenance",
        "Desk & Workstation Cleaning",
        "Kitchen & Break Room",
        "Trash & Recycling",
        "Window & Glass Cleaning",
        "Carpet Cleaning"
      ],
      features: {
        professional: {
          title: "Professional Standards",
          description: "Trained cleaning staff following strict commercial cleaning protocols"
        },
        schedule: {
          title: "Flexible Scheduling",
          description: "Cleaning services during off-hours to avoid business disruption"
        },
        health: {
          title: "Health & Safety Focus",
          description: "Sanitization and disinfection protocols to maintain workplace health"
        },
        customized: {
          title: "Customized Service Plans",
          description: "Tailored cleaning programs to meet your specific business needs"
        }
      },
      process: {
        title: "Office Cleaning Process",
        subtitle: "Systematic commercial cleaning approach ensures consistent results and professional standards."
      },
      cta: {
        title: "Ready for a Cleaner Workspace?",
        description: "Improve your workplace environment with our professional office cleaning services.",
        getQuote: "Get Office Cleaning Quote"
      }
    },

    // About Page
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

    // Home Page Sections - Dutch
    homePage: {
      whyChoose: {
        title: "Waarom Kiezen voor Clentra?",
        subtitle: "Ontdek wat ons de voorkeurskeuze maakt voor multidienst oplossingen",
        reliableService: {
          title: "Betrouwbare Service",
          description: "Op tijd levering en consistente kwaliteit"
        }
      },
      testimonials: {
        title: "Wat Onze Klanten Zeggen",
        subtitle: "Geloof ons niet alleen op ons woord - hoor van onze tevreden klanten door heel Nederland",
        clients: {
          maria: {
            name: "Maria van der Berg",
            role: "Huiseigenaar",
            text: "Clentra heeft ons huis getransformeerd met hun uitstekende bouwwerk. Professioneel, betrouwbaar, en de kwaliteit overtrof onze verwachtingen!"
          },
          jan: {
            name: "Jan Bakker",
            role: "Bedrijfseigenaar",
            text: "Hun schoonmaakservice is uitstekend. Mijn kantoor heeft er nog nooit zo goed uitgezien. Het team is grondig en altijd op tijd."
          },
          sophie: {
            name: "Sophie de Vries",
            role: "Property Manager",
            text: "Van verhuizen tot tuinonderhoud, Clentra regelt al onze vastgoedbehoeften. Één telefoontje, meerdere diensten - zo eenvoudig is het!"
          },
          erik: {
            name: "Erik Jansen",
            role: "Huiseigenaar",
            text: "Hun tuinteam heeft onze droomtuin gecreëerd. Prachtig ontwerp, kwaliteitswerk, en uitstekende klantenservice."
          },
          lisa: {
            name: "Lisa Vermeer",
            role: "Restaurant Eigenaar",
            text: "Hielp ons ons restaurant efficiënt te verhuizen. Professionele verhuisservice met zorg voor onze apparatuur. Zeer aanbevolen!"
          }
        }
      },
      trustedPartner: {
        title: "Uw Vertrouwde Partner Sinds 2015",
        subtitle: "Met meer dan 10 jaar ervaring in het bedienen van klanten door heel Nederland, heeft Clentra B.V. een reputatie opgebouwd van excellentie, betrouwbaarheid en klanttevredenheid.",
        features: {
          licensed: {
            title: "Volledig Gelicentieerd & Verzekerd",
            description: "Volledige bescherming voor uw gemoedsrust"
          },
          rated: {
            title: "5-Sterren Beoordeelde Service",
            description: "Consistent uitstekende klanttevredenheid"
          },
          experienced: {
            title: "Ervaren Professionals",
            description: "Jaren van expertise in alle servicegebieden"
          },
          guarantee: {
            title: "Tevredenheidsgarantie",
            description: "Wij staan 100% achter ons werk"
          }
        },
        buttons: {
          getFreeQuote: "Gratis Offerte Aanvragen",
          viewServices: "Bekijk Onze Diensten"
        }
      }
    },

    // Contact Page Sections - Dutch
    contactPage: {
      contactMethods: {
        callUs: {
          title: "Bel Ons Nu",
          subtitle: "Spreek direct met ons team",
          phone: "+31 (6) 86131907"
        },
        emailUs: {
          title: "E-mail Ons",
          subtitle: "Stuur ons uw projectdetails",
          email: "info@clentra.nl"
        },
        location: {
          title: "Onze Locatie",
          subtitle: "Bezoek ons kantoor of servicegebied",
          address: "Operetteweg 21R, 1323 VK, Almere"
        }
      },
      whyChoose: {
        title: "Waarom Kiezen voor Clentra Complete Sectie",
        subtitle: "Uw betrouwbare partner voor alle multidienst behoeften",
        features: {
          licensed: "Gelicentieerd & Verzekerd",
          rated: "5-Sterren Beoordeeld",
          experienced: "10+ Jaar Ervaring",
          guarantee: "100% Tevredenheidsgarantie"
        }
      },
      professionalServices: {
        title: "Onze Professionele Diensten",
        subtitle: "Uitgebreide oplossingen in vier belangrijke sectoren"
      }
    },

    // Common Buttons - Dutch
    commonButtons: {
      getFreeQuote: "Gratis Offerte Aanvragen",
      learnMore: "Meer Informatie",
      callNow: "Bel Nu",
      emailUs: "E-mail Ons",
      viewServices: "Bekijk Diensten",
      getStarted: "Aan de Slag",
      contactUs: "Contact Opnemen",
      requestQuote: "Offerte Aanvragen",
      exploreServices: "Ontdek Diensten"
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
    privacyPolicy: "Privacybeleid",
    termsOfService: "Servicevoorwaarden",
    footerDescription: "Professionele multidienst aannemer die excellentie levert in bouw, schoonmaak, tuinonderhoud en verhuisdiensten door heel Nederland.",
    available247: "24/7 Beschikbaar",
    rights: "© 2025 Clentra B.V. Alle rechten voorbehouden.",

    // New sections
    projects: "Projecten",
    careers: "Carrières",
    csr: "MVO",
    contactForQuote: "Neem vandaag contact met ons op voor een gratis consultatie en gedetailleerde offerte voor uw bouwbehoeften.",
    readyToStart: "Klaar om Uw Bouwproject te Starten?",
    ourGallery: "Onze Projectgalerij",
    viewProject: "Project Bekijken",
    qualityFeatures: "Kwaliteitskenmerken",
    processTitle: "Ons Bouwproces",
    processSubtitle: "Van eerste consultatie tot projectafronding, volgen we een bewezen proces om uitzonderlijke resultaten te garanderen.",

    csrPage: {
      hero: {
        badge: "Maatschappelijk Verantwoord Ondernemen",
        title: "Een Betere Toekomst Bouwen",
        description: "Onze inzet voor milieuduurzaamheid, gemeenschapsontwikkeling en ethische bedrijfspraktijken drijft alles wat we doen bij Clentra B.V.",
        learnImpact: "Ontdek Onze Impact"
      },
      framework: {
        title: "Ons MVO Kader",
        subtitle: "Onze strategie voor maatschappelijk verantwoord ondernemen is gebaseerd op vier fundamentele pijlers die onze inzet voor duurzame en ethische bedrijfspraktijken leiden",
        environmental: {
          title: "Milieuverantwoordelijkheid",
          description: "Inzet voor duurzame praktijken en het verminderen van onze milieuvoetafdruk",
          initiatives: [
            "Gebruik van milieuvriendelijke schoonmaakproducten",
            "Duurzame bouwmaterialen",
            "Afvalvermindering en recyclingprogramma's",
            "Energie-efficiënte operaties"
          ]
        },
        community: {
          title: "Gemeenschapsbetrokkenheid",
          description: "Ondersteuning van lokale gemeenschappen en bijdragen aan maatschappelijk welzijn",
          initiatives: [
            "Lokale liefdadigheidspartnerschappen",
            "Gemeenschapsprojecten",
            "Educatieve workshops",
            "Jeugdontwikkelingsprogramma's"
          ]
        },
        employee: {
          title: "Werknemerswelzijn",
          description: "Zorgen voor gezondheid, veiligheid en ontwikkeling van onze werknemers",
          initiatives: [
            "Uitgebreide gezondheidsvoordelen",
            "Veiligheidstrainingen",
            "Professionele ontwikkelingsmogelijkheden",
            "Werk-privé balans initiatieven"
          ]
        },
        ethical: {
          title: "Ethische Bedrijfspraktijken",
          description: "Opereren met integriteit, transparantie en eerlijkheid in al onze handelingen",
          initiatives: [
            "Eerlijke arbeidspraktijken",
            "Transparante prijsstelling",
            "Leverancierscode",
            "Anti-corruptiebeleid"
          ]
        }
      },
      environmental: {
        title: "Milieuinitiatieven",
        subtitle: "We werken actief aan het minimaliseren van onze milieu-impact door innovatieve praktijken en duurzame oplossingen",
        wasteReduction: {
          title: "Afvalvermindering",
          description: "Uitgebreide recycling en afvalminimalisatie in alle operaties",
          impact: "75% afvalvermindering behaald in 2024"
        },
        waterConservation: {
          title: "Waterbesparing",
          description: "Efficiënt watergebruik in tuinonderhoud en schoonmaakdiensten",
          impact: "30% vermindering in waterverbruik"
        },
        greenLandscaping: {
          title: "Groene Tuinarchitectuur",
          description: "Inheemse plantensoorten en duurzame tuinontwerppraktijken",
          impact: "500+ inheemse planten jaarlijks geïnstalleerd"
        },
        renewableEnergy: {
          title: "Hernieuwbare Energie",
          description: "Zonnepaneelinstallaties en energie-efficiënte apparatuur",
          impact: "25% van operaties aangedreven door hernieuwbare energie"
        }
      },
      community: {
        title: "Gemeenschapsimpactprojecten",
        subtitle: "We geloven in het teruggeven aan de gemeenschappen die we bedienen door betekenisvolle projecten die blijvende positieve impact creëren",
        projects: {
          garden: {
            title: "Almere Gemeenschapstuin",
            description: "Opgericht en onderhouden gemeenschapstuin die verse producten levert aan lokale families in nood",
            impact: "200+ families bediend"
          },
          housing: {
            title: "Seniorenhuisvesting Renovatie",
            description: "Pro-bono renovatiediensten voor seniorenhuisvestingsfaciliteiten",
            impact: "3 faciliteiten gerenoveerd"
          },
          schools: {
            title: "School Schoonmaak Initiatief",
            description: "Gratis grondige schoonmaakdiensten voor lokale scholen tijdens pandemie herstel",
            impact: "15 scholen ondersteund"
          }
        }
      },
      goals: {
        title: "2030 Duurzaamheidsdoelen",
        subtitle: "We hebben ambitieuze doelen gesteld om onze voortdurende inzet voor milieu- en sociale verantwoordelijkheid te garanderen",
        carbonNeutral: {
          title: "Klimaatneutraal tegen 2030",
          description: "Netto-nul koolstofuitstoot behalen in alle operaties",
          target: "2030"
        },
        sustainableMaterials: {
          title: "100% Duurzame Materialen",
          description: "Alleen gecertificeerde duurzame materialen gebruiken in bouwprojecten",
          target: "2027"
        },
        zeroWaste: {
          title: "Nul Afval naar Stortplaats",
          description: "Al het afval omleiden van stortplaatsen door recycling en hergebruik",
          target: "2026"
        },
        communityInvestment: {
          title: "Lokale Gemeenschapsinvestering",
          description: "5% van jaarlijkse winst investeren in lokale gemeenschapsprojecten",
          target: "Behaald"
        },
        progress: "Voortgang"
      },
      serviceImpact: {
        title: "MVO Binnen Onze Diensten",
        subtitle: "Milieu- en sociale verantwoordelijkheid is geïntegreerd in elk aspect van onze bedrijfsvoering",
        construction: {
          title: "Duurzame Bouw",
          description: "Milieuvriendelijke materialen en energie-efficiënte bouwpraktijken"
        },
        cleaning: {
          title: "Groene Schoonmaak",
          description: "Niet-toxische, biologisch afbreekbare schoonmaakproducten en waterbesparing"
        },
        landscaping: {
          title: "Inheemse Tuinarchitectuur",
          description: "Inheemse planten en duurzame irrigatiesystemen"
        },
        moving: {
          title: "Milieuvriendelijk Verhuizen",
          description: "Herbruikbare verpakkingsmaterialen en geoptimaliseerde routes voor verminderde uitstoot"
        }
      },
      cta: {
        title: "Partner Met Ons Voor Een Duurzame Toekomst",
        description: "Kies voor Clentra B.V. voor diensten die niet alleen voldoen aan uw behoeften, maar ook bijdragen aan een betere wereld voor toekomstige generaties.",
        startProject: "Start Duurzaam Project",
        viewServices: "Bekijk Onze Diensten"
      }
    },

    careersPage: {
      hero: {
        badge: "Word Lid Van Ons Team",
        title: "Carrières bij Clentra B.V.",
        description: "Bouw uw carrière met Nederland's toonaangevende multidienst aannemer. Sluit u aan bij ons team van professionals die excellentie leveren in bouw, schoonmaak, tuinonderhoud en verhuisdiensten.",
        applyNow: "Solliciteer Nu"
      },
      values: {
        title: "Onze Waarden",
        subtitle: "Bij Clentra B.V. bevorderen we een cultuur van excellentie, samenwerking en voortdurende groei",
        excellence: {
          title: "Excellentie in Alles",
          description: "We streven naar de hoogste kwaliteit in elk project en interactie"
        },
        collaboration: {
          title: "Teamsamenwerking",
          description: "We geloven in de kracht van teamwork en wederzijdse ondersteuning"
        },
        growth: {
          title: "Professionele Groei",
          description: "We investeren in de ontwikkeling en carrièrevoortgang van onze werknemers"
        },
        customerFocus: {
          title: "Klantgerichtheid",
          description: "De tevredenheid van onze klanten drijft alles wat we doen"
        }
      },
      benefits: {
        title: "Werknemersvoordelen",
        subtitle: "We bieden uitgebreide voordelen en een ondersteunende werkomgeving die onze teamleden helpt bloeien",
        salary: {
          title: "Concurrerend Salaris",
          description: "Marktconforme lonen met prestatiebonussen"
        },
        health: {
          title: "Zorgverzekering",
          description: "Uitgebreide gezondheids- en tandheelkundige dekking"
        },
        career: {
          title: "Carrièregroei",
          description: "Duidelijke doorgroeimogelijkheden en vaardigheidsontwikkeling"
        },
        workLife: {
          title: "Werk-Privé Balans",
          description: "Flexibele werktijden en royale vakantietijd"
        },
        vehicle: {
          title: "Bedrijfsvoertuig",
          description: "Voertuig beschikbaar voor relevante functies"
        },
        training: {
          title: "Trainingsprogramma's",
          description: "Voortdurende professionele ontwikkeling en certificering"
        }
      },
      positions: {
        title: "Openstaande Vacatures",
        subtitle: "Ontdek spannende carrièremogelijkheden binnen onze verschillende afdelingen en vind uw perfecte rol",
        constructionManager: {
          title: "Bouw Projectmanager",
          department: "Bouw",
          type: "Voltijd",
          description: "Leid bouwprojecten van planning tot voltooiing. Beheer teams, coördineer met klanten en zorg voor kwaliteitslevering.",
          requirements: [
            "5+ jaar bouwmanagement ervaring",
            "Projectmanagement certificering gewenst",
            "Sterke leiderschap en communicatievaardigheden",
            "Kennis van Nederlandse bouwregulaties"
          ]
        },
        cleaningSpecialist: {
          title: "Senior Schoonmaakspecialist",
          department: "Schoonmaakdiensten",
          type: "Voltijd",
          description: "Lever hoogwaardige schoonmaakdiensten voor commerciële en residentiële klanten. Train junior personeel en handhaaf kwaliteitsstandaarden.",
          requirements: [
            "3+ jaar professionele schoonmaakervaring",
            "Kennis van schoonmaakchemicaliën en veiligheid",
            "Oog voor detail en betrouwbaarheid",
            "Geldig rijbewijs"
          ]
        },
        landscapeDesigner: {
          title: "Tuinontwerper",
          department: "Tuinonderhoud",
          type: "Voltijd",
          description: "Ontwerp en implementeer tuinprojecten. Werk met klanten om mooie en functionele buitenruimtes te creëren.",
          requirements: [
            "Diploma in Tuinarchitectuur of gerelateerd veld",
            "Portfolio van eerder werk",
            "Kennis van planten en tuinmaterialen",
            "CAD software beheersing"
          ]
        },
        movingCoordinator: {
          title: "Verhuisdiensten Coördinator",
          department: "Verhuisdiensten",
          type: "Voltijd",
          description: "Coördineer verhuisdiensten, beheer logistiek en zorg voor soepele verhuizingen voor residentiële en commerciële klanten.",
          requirements: [
            "2+ jaar logistiek of coördinatie ervaring",
            "Uitstekende organisatievaardigheden",
            "Klantgerichte instelling",
            "Fysieke mogelijkheid om verhuisapparatuur te hanteren"
          ]
        },
        customerService: {
          title: "Klantenservice Medewerker",
          department: "Administratie",
          type: "Voltijd",
          description: "Behandel klantvragen, plan diensten en bied uitstekende klantondersteuning binnen alle serviceafdelingen.",
          requirements: [
            "Middelbare schooldiploma of equivalent",
            "Uitstekende communicatievaardigheden",
            "Beheersing van Nederlands en Engels",
            "Computervaardigheden en telefoonervaring"
          ]
        },
        qualityInspector: {
          title: "Kwaliteitscontroleur",
          department: "Kwaliteitsborging",
          type: "Deeltijd",
          description: "Inspecteer voltooid werk binnen alle afdelingen om ervoor te zorgen dat kwaliteitsstandaarden worden gehaald en gehandhaafd.",
          requirements: [
            "Eerdere inspectie of kwaliteitscontrole ervaring",
            "Detailgericht met sterke analytische vaardigheden",
            "Kennis van industriestandaarden",
            "Betrouwbaar vervoer"
          ]
        },
        location: "Almere, Nederland",
        requirements: "Vereisten:",
        applyPosition: "Solliciteer Voor Functie"
      },
      application: {
        title: "Hoe Te Solliciteren",
        subtitle: "Klaar om lid te worden van ons team? Neem vandaag contact met ons op om uw carrière bij Clentra B.V. te starten.",
        email: {
          title: "E-mail Sollicitatie",
          description: "Stuur uw CV en motivatiebrief direct naar ons HR-team"
        },
        phone: {
          title: "Bel Ons",
          description: "Spreek direct met ons wervingsteam over mogelijkheden"
        },
        visitOffice: "Bezoek Ons Kantoor"
      }
    },

    movingService: {
      hero: {
        badge: "Professionele Verhuisdiensten",
        title: "Verhuisdiensten",
        subtitle: "Stressvrije verhuisdiensten door heel Nederland. Professionele, betrouwbare en betaalbare verhuisoplossingen.",
        getQuote: "Krijg Verhuisofferte",
        callNow: "Bel Nu"
      },
      overview: {
        title: "Onze Verhuisdiensten",
        description: "Of u nu verhuist binnen de stad of naar een andere provincie, ons professionele team zorgt ervoor dat uw bezittingen veilig en op tijd aankomen.",
        getQuote: "Offerte Aanvragen",
        learnMore: "Meer Informatie"
      },
      services: [
        "Residentiële Verhuizing",
        "Commerciële Relocatie",
        "Lokaal & Lange Afstand",
        "Verpakkingsdiensten",
        "Opslagoplossingen",
        "Meubelassemblage",
        "Internationale Verhuizingen",
        "Zelfde-Dag Service"
      ],
      features: {
        insured: {
          title: "Volledig Verzekerd",
          description: "Uitgebreide verzekeringsdekking voor uw bezittingen"
        },
        professional: {
          title: "Professioneel Team",
          description: "Ervaren verhuizers getraind in veilige hanteringstechnieken"
        },
        flexible: {
          title: "Flexibele Planning",
          description: "Verhuisdiensten beschikbaar 7 dagen per week inclusief avonden"
        },
        support: {
          title: "Toegewijde Ondersteuning",
          description: "Persoonlijke verhuiscoördinator voor soepele coördinatie"
        }
      },
      serviceTypes: {
        residential: {
          title: "Residentiële Verhuizing",
          description: "Volledige thuisverhuizing diensten voor gezinnen"
        },
        office: {
          title: "Kantoorverhuizing",
          description: "Professionele bedrijfsverhuizing met minimale downtime"
        },
        packing: {
          title: "Verpakkingsdiensten",
          description: "Deskundige verpakking om uw waardevolle spullen te beschermen"
        },
        storage: {
          title: "Opslagoplossingen",
          description: "Veilige opslagfaciliteiten voor korte en lange termijn"
        }
      },
      process: {
        title: "Ons Verhuisproces",
        subtitle: "We volgen een systematische aanpak om ervoor te zorgen dat uw verhuis stressvrij en efficiënt verloopt."
      },
      cta: {
        title: "Klaar om te Verhuizen?",
        description: "Neem vandaag contact met ons op voor een gepersonaliseerde verhuisofferte en consultatie.",
        getQuote: "Krijg Gratis Verhuisofferte"
      }
    },

    constructionService: {
      hero: {
        badge: "Premium Bouwdiensten",
        title: "Bouwdiensten",
        subtitle: "Professionele bouw- en renovatiediensten voor residentiële en commerciële projecten in Nederland.",
        getQuote: "Offerte Aanvragen",
        callNow: "Bel Nu"
      },
      overview: {
        title: "Onze Bouwdiensten",
        description: "Van kleine renovaties tot grote bouwprojecten, ons ervaren team levert uitzonderlijke resultaten met aandacht voor detail en vakmanschap.",
        specializedServices: "Gespecialiseerde Diensten:",
        kitchenRenovation: "Keukenrenovatie",
        bathroomRemodel: "Badkamerverbouwing",
        getStarted: "Aan de Slag",
        learnMore: "Meer Informatie"
      },
      services: [
        "Keukenrenovaties",
        "Badkamerverbouwing",
        "Woninguitbreidingen",
        "Dakwerk & Reparaties",
        "Vloerinstallatie",
        "Interieur Schilderwerk",
        "Elektrisch Werk",
        "Loodgieterswerk"
      ],
      features: {
        licensed: {
          title: "Gelicentieerd & Verzekerd",
          description: "Volledig gelicentieerde aannemers met uitgebreide verzekeringsdekking"
        },
        quality: {
          title: "Kwaliteit Gegarandeerd",
          description: "We staan achter ons werk met een tevredenheidsgarantie"
        },
        onTime: {
          title: "Op Tijd Afronding",
          description: "Projecten afgerond volgens planning en binnen budget"
        },
        expert: {
          title: "Expert Team",
          description: "Bekwame vakmensen met jarenlange ervaring"
        }
      },
      gallery: {
        title: "Onze Projectgalerij",
        projects: {
          kitchen: {
            title: "Moderne Keukenrenovatie",
            description: "Complete keuken transformatie met moderne apparaten"
          },
          bathroom: {
            title: "Badkamerverbouwing",
            description: "Luxe badkamerrenovatie met premium armaturen"
          },
          extension: {
            title: "Woninguitbreiding",
            description: "Mooie woninguitbreiding die extra leefruimte toevoegt"
          },
          commercial: {
            title: "Commercieel Project",
            description: "Professioneel kantoorrenovatieproject"
          }
        }
      },
      process: {
        title: "Ons Bouwproces",
        subtitle: "Van eerste consultatie tot projectafronding, volgen we een bewezen proces om uitzonderlijke resultaten te garanderen."
      },
      cta: {
        title: "Klaar om Uw Bouwproject te Starten?",
        description: "Neem vandaag contact met ons op voor een gratis consultatie en gedetailleerde offerte voor uw bouwbehoeften.",
        getQuote: "Krijg Gratis Bouwofferte"
      }
    },

    cleaningService: {
      hero: {
        badge: "Professionele Schoonmaakdiensten",
        title: "Schoonmaakdiensten",
        subtitle: "Uitgebreide schoonmaakoplossingen voor huizen, kantoren en gespecialiseerde oppervlakken met milieuvriendelijke producten.",
        getQuote: "Krijg Schoonmaakofferte",
        callNow: "Bel Nu"
      },
      overview: {
        title: "Onze Schoonmaakdiensten",
        description: "Professionele schoonmaakdiensten voor residentiële en commerciële eigendommen. We gebruiken milieuvriendelijke producten en bewezen technieken voor uitzonderlijke resultaten.",
        getQuote: "Offerte Aanvragen",
        learnMore: "Meer Informatie"
      },
      services: [
        "Huisschoonmaak",
        "Kantoorschoonmaak",
        "Grondige Reiniging",
        "Glaswassen",
        "Tapijtreiniging",
        "Opruiming na Bouw",
        "Verhuis Schoonmaak",
        "Desinfectiediensten"
      ],
      features: {
        ecoFriendly: {
          title: "Milieuvriendelijke Producten",
          description: "Veilige, biologisch afbreekbare schoonmaakproducten die uw gezondheid en milieu beschermen"
        },
        flexible: {
          title: "Flexibele Planning",
          description: "Schoonmaakdiensten beschikbaar op tijden die voor u uitkomen"
        },
        trained: {
          title: "Getraind & Verzekerd Personeel",
          description: "Professionele schoonmakers die volledig getraind en verzekerd zijn"
        },
        guarantee: {
          title: "Tevredenheidsgarantie",
          description: "We garanderen uw tevredenheid met onze schoonmaakdiensten"
        }
      },
      serviceTypes: {
        residential: {
          title: "Residentiële Schoonmaak",
          description: "Regelmatige en eenmalige huisschoonmaakdiensten"
        },
        commercial: {
          title: "Commerciële Schoonmaak",
          description: "Kantoor- en bedrijfsschoonmaakoplossingen"
        },
        deep: {
          title: "Grondige Reiniging",
          description: "Uitgebreide grondige schoonmaak voor speciale gelegenheden"
        },
        specialty: {
          title: "Specialistische Schoonmaak",
          description: "Gespecialiseerde schoonmaak voor tapijten, ramen en meer"
        }
      },
      process: {
        title: "Ons Schoonmaakproces",
        subtitle: "We volgen een gedetailleerde schoonmaakchecklist om consistente, hoogwaardige resultaten elke keer te garanderen."
      },
      cta: {
        title: "Klaar voor een Vlekkeloze Ruimte?",
        description: "Neem vandaag contact met ons op voor professionele schoonmaakdiensten afgestemd op uw behoeften.",
        getQuote: "Krijg Gratis Schoonmaakofferte"
      }
    },

    landscapingService: {
      hero: {
        badge: "Expert Tuinarchitectuur Diensten",
        title: "Tuinonderhoud Diensten",
        subtitle: "Transformeer uw buitenruimtes met onze expert tuinonderhoud en tuinverzorgingsdiensten door heel Nederland.",
        getQuote: "Krijg Tuinofferte",
        callNow: "Bel Nu"
      },
      overview: {
        title: "Onze Tuinonderhoud Diensten",
        description: "Creëer en onderhoud mooie buitenruimtes met onze uitgebreide tuinonderhoud diensten. Van ontwerp tot installatie tot doorlopend onderhoud.",
        getQuote: "Offerte Aanvragen",
        learnMore: "Meer Informatie"
      },
      services: [
        "Tuinontwerp",
        "Gazononderhoud",
        "Boomverzorging",
        "Onderhoud",
        "Irrigatiesystemen",
        "Seizoensgebonden Opruiming",
        "Plantinstallatie",
        "Hardscape Ontwerp"
      ],
      features: {
        custom: {
          title: "Aangepast Tuinontwerp",
          description: "Op maat gemaakte landschapsontwerpen die passen bij uw visie en levensstijl"
        },
        seasonal: {
          title: "Seizoensgebonden Onderhoudsprogramma's",
          description: "Jaarronde zorgprogramma's om uw landschap er op zijn best uit te laten zien"
        },
        sustainable: {
          title: "Duurzame Praktijken",
          description: "Milieubewuste tuinarchitectuur met inheemse planten en waterefficiënte methoden"
        },
        expertise: {
          title: "Plantenverzorging Expertise",
          description: "Deskundige kennis van planten, grond en groeiomstandigheden in Nederland"
        }
      },
      serviceTypes: {
        design: {
          title: "Tuinontwerp",
          description: "Aangepaste landschapsontwerp en planningsdiensten"
        },
        maintenance: {
          title: "Tuinonderhoud",
          description: "Regelmatig onderhoud en verzorging voor bestaande landschappen"
        },
        installation: {
          title: "Plantinstallatie",
          description: "Professionele beplanting en landschapsinstallatie"
        },
        seasonal: {
          title: "Seizoensdiensten",
          description: "Lenteschoonmaak, herfstvoorbereiding en seizoensgebonden verzorging"
        }
      },
      process: {
        title: "Ons Tuinonderhoud Proces",
        subtitle: "Van consultatie tot voltooiing, we werken met u samen om de perfecte buitenruimte te creëren."
      },
      cta: {
        title: "Transformeer Uw Buitenruimte",
        description: "Neem vandaag contact met ons op voor deskundige tuinarchitectuur consultatie en ontwerpservices.",
        getQuote: "Krijg Gratis Consultatie"
      }
    },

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

    // All new service page translations
    bathroomRemodelService: {
      hero: {
        badge: "Bathroom Remodeling Specialists",
        title: "Bathroom Remodeling",
        subtitle: "Complete bathroom renovations with modern fixtures, quality materials, and expert installation throughout the Netherlands.",
        getQuote: "Get Bathroom Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Bathroom Renovation",
        description: "Transform your bathroom into a modern, functional space with our comprehensive remodeling services. We handle everything from design to final installation."
      },
      services: [
        "Bathroom Design & Layout",
        "Plumbing & Electrical",
        "Tile Installation",
        "Fixture Installation",
        "Vanity & Storage Solutions",
        "Shower & Bath Installation",
        "Waterproofing",
        "Ventilation Systems"
      ],
      features: {
        modern: {
          title: "Modern Design Solutions",
          description: "Contemporary bathroom designs with the latest fixtures and finishes"
        },
        plumbing: {
          title: "Complete Plumbing Services",
          description: "Full plumbing installation and updates by certified professionals"
        },
        waterproof: {
          title: "Waterproofing Expertise",
          description: "Proper waterproofing to prevent moisture damage and ensure longevity"
        },
        fixtures: {
          title: "Quality Fixtures",
          description: "Premium bathroom fixtures and accessories for lasting performance"
        }
      },
      process: {
        title: "Bathroom Remodeling Process",
        subtitle: "Our proven process ensures your bathroom renovation meets your expectations and timeline."
      },
      cta: {
        title: "Ready for a New Bathroom?",
        description: "Transform your bathroom with our expert remodeling services. Contact us for a free consultation.",
        getQuote: "Get Free Bathroom Quote"
      }
    },

    houseCleaningService: {
      hero: {
        badge: "Professional House Cleaning",
        title: "House Cleaning Services",
        subtitle: "Reliable residential cleaning services to keep your home spotless. Regular, deep cleaning, and move-in/out services available.",
        getQuote: "Get Cleaning Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Residential Cleaning Excellence",
        description: "Keep your home clean and healthy with our professional house cleaning services. We offer flexible scheduling and customized cleaning plans for every household."
      },
      services: [
        "Regular House Cleaning",
        "Deep Cleaning Services",
        "Kitchen Cleaning",
        "Bathroom Sanitization",
        "Bedroom & Living Areas",
        "Window Cleaning",
        "Floor Care & Vacuuming",
        "Dusting & Polishing"
      ],
      features: {
        thorough: {
          title: "Thorough Cleaning",
          description: "Comprehensive cleaning checklist ensures no area is overlooked"
        },
        flexible: {
          title: "Flexible Scheduling",
          description: "Weekly, bi-weekly, monthly, or one-time cleaning services available"
        },
        trusted: {
          title: "Trusted & Insured",
          description: "Background-checked staff with full insurance coverage"
        },
        supplies: {
          title: "Eco-Friendly Supplies",
          description: "Safe, non-toxic cleaning products that are gentle on your family and pets"
        }
      },
      process: {
        title: "Our House Cleaning Process",
        subtitle: "Systematic approach to ensure consistent, high-quality cleaning results every visit."
      },
      cta: {
        title: "Ready for a Spotless Home?",
        description: "Experience the convenience of professional house cleaning. Book your service today.",
        getQuote: "Schedule House Cleaning"
      }
    },

    officeCleaningService: {
      hero: {
        badge: "Commercial Office Cleaning",
        title: "Office Cleaning Services",
        subtitle: "Professional commercial cleaning services for offices, retail spaces, and business facilities across the Netherlands.",
        getQuote: "Get Office Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Office Cleaning",
        description: "Maintain a clean, healthy work environment with our comprehensive office cleaning services. We provide flexible scheduling to minimize disruption to your business operations."
      },
      services: [
        "Daily Office Cleaning",
        "Restroom Sanitization",
        "Floor Care & Maintenance",
        "Desk & Workstation Cleaning",
        "Kitchen & Break Room",
        "Trash & Recycling",
        "Window & Glass Cleaning",
        "Carpet Cleaning"
      ],
      features: {
        professional: {
          title: "Professional Standards",
          description: "Trained cleaning staff following strict commercial cleaning protocols"
        },
        schedule: {
          title: "Flexible Scheduling",
          description: "Cleaning services during off-hours to avoid business disruption"
        },
        health: {
          title: "Health & Safety Focus",
          description: "Sanitization and disinfection protocols to maintain workplace health"
        },
        customized: {
          title: "Customized Service Plans",
          description: "Tailored cleaning programs to meet your specific business needs"
        }
      },
      process: {
        title: "Office Cleaning Process",
        subtitle: "Systematic commercial cleaning approach ensures consistent results and professional standards."
      },
      cta: {
        title: "Ready for a Cleaner Workspace?",
        description: "Improve your workplace environment with our professional office cleaning services.",
        getQuote: "Get Office Cleaning Quote"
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

    // Service Pages Translations
    tilingService: {
      hero: {
        badge: "Professional Tiling Services",
        title: "Tiling Services",
        subtitle: "Expert tile installation for bathrooms, kitchens, floors, and walls with precision and quality craftsmanship.",
        getQuote: "Get Tiling Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Tile Installation",
        description: "Transform your space with our expert tiling services. We specialize in ceramic, porcelain, natural stone, and mosaic tile installation for residential and commercial properties."
      },
      services: [
        "Bathroom Tiling",
        "Kitchen Backsplashes",
        "Floor Tiling",
        "Wall Tiling",
        "Natural Stone Installation",
        "Mosaic Tiling",
        "Tile Repair & Replacement",
        "Waterproofing"
      ],
      features: {
        quality: {
          title: "Premium Quality Materials",
          description: "We use only the highest quality tiles and adhesives for lasting results"
        },
        materials: {
          title: "Wide Range of Materials",
          description: "Ceramic, porcelain, natural stone, and specialty tiles available"
        },
        precision: {
          title: "Precise Installation",
          description: "Meticulous attention to detail ensures perfect alignment and finish"
        },
        warranty: {
          title: "Workmanship Warranty",
          description: "All tile installations come with our comprehensive warranty"
        }
      },
      process: {
        title: "Our Tiling Process",
        subtitle: "From surface preparation to final sealing, we ensure perfect tile installation every time."
      },
      cta: {
        title: "Ready for Beautiful New Tiles?",
        description: "Contact us today for a free consultation and detailed quote for your tiling project.",
        getQuote: "Get Free Tiling Quote"
      }
    },

    kitchenRenovationService: {
      hero: {
        badge: "Kitchen Renovation Experts",
        title: "Kitchen Renovation",
        subtitle: "Transform your kitchen with our complete renovation services. Modern designs, quality materials, and expert craftsmanship.",
        getQuote: "Get Kitchen Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Kitchen Transformation",
        description: "Create the kitchen of your dreams with our full renovation services. From design consultation to final installation, we handle every aspect of your kitchen renovation project."
      },
      services: [
        "Kitchen Design & Planning",
        "Cabinet Installation",
        "Countertop Installation",
        "Appliance Integration",
        "Plumbing & Electrical",
        "Flooring Installation",
        "Backsplash Tiling",
        "Lighting Design"
      ],
      features: {
        custom: {
          title: "Custom Design Solutions",
          description: "Tailored kitchen designs that match your lifestyle and preferences"
        },
        quality: {
          title: "Quality Craftsmanship",
          description: "Expert installation using premium materials and proven techniques"
        },
        timeline: {
          title: "Efficient Timeline",
          description: "Projects completed on schedule with minimal disruption to your home"
        },
        warranty: {
          title: "Comprehensive Warranty",
          description: "Full warranty coverage on all materials and workmanship"
        }
      },
      process: {
        title: "Kitchen Renovation Process",
        subtitle: "Our systematic approach ensures your kitchen renovation is completed to perfection."
      },
      cta: {
        title: "Ready for Your Dream Kitchen?",
        description: "Start your kitchen transformation today with a free design consultation and detailed quote.",
        getQuote: "Get Free Kitchen Quote"
      }
    },

    bathroomRemodelService: {
      hero: {
        badge: "Bathroom Remodeling Specialists",
        title: "Bathroom Remodeling",
        subtitle: "Complete bathroom renovations with modern fixtures, quality materials, and expert installation throughout the Netherlands.",
        getQuote: "Get Bathroom Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Complete Bathroom Renovation",
        description: "Transform your bathroom into a modern, functional space with our comprehensive remodeling services. We handle everything from design to final installation."
      },
      services: [
        "Bathroom Design & Layout",
        "Plumbing & Electrical",
        "Tile Installation",
        "Fixture Installation",
        "Vanity & Storage Solutions",
        "Shower & Bath Installation",
        "Waterproofing",
        "Ventilation Systems"
      ],
      features: {
        modern: {
          title: "Modern Design Solutions",
          description: "Contemporary bathroom designs with the latest fixtures and finishes"
        },
        plumbing: {
          title: "Complete Plumbing Services",
          description: "Full plumbing installation and updates by certified professionals"
        },
        waterproof: {
          title: "Waterproofing Expertise",
          description: "Proper waterproofing to prevent moisture damage and ensure longevity"
        },
        fixtures: {
          title: "Quality Fixtures",
          description: "Premium bathroom fixtures and accessories for lasting performance"
        }
      },
      process: {
        title: "Bathroom Remodeling Process",
        subtitle: "Our proven process ensures your bathroom renovation meets your expectations and timeline."
      },
      cta: {
        title: "Ready for a New Bathroom?",
        description: "Transform your bathroom with our expert remodeling services. Contact us for a free consultation.",
        getQuote: "Get Free Bathroom Quote"
      }
    },

    houseCleaningService: {
      hero: {
        badge: "Professional House Cleaning",
        title: "House Cleaning Services",
        subtitle: "Reliable residential cleaning services to keep your home spotless. Regular, deep cleaning, and move-in/out services available.",
        getQuote: "Get Cleaning Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Residential Cleaning Excellence",
        description: "Keep your home clean and healthy with our professional house cleaning services. We offer flexible scheduling and customized cleaning plans for every household."
      },
      services: [
        "Regular House Cleaning",
        "Deep Cleaning Services",
        "Kitchen Cleaning",
        "Bathroom Sanitization",
        "Bedroom & Living Areas",
        "Window Cleaning",
        "Floor Care & Vacuuming",
        "Dusting & Polishing"
      ],
      features: {
        thorough: {
          title: "Thorough Cleaning",
          description: "Comprehensive cleaning checklist ensures no area is overlooked"
        },
        flexible: {
          title: "Flexible Scheduling",
          description: "Weekly, bi-weekly, monthly, or one-time cleaning services available"
        },
        trusted: {
          title: "Trusted & Insured",
          description: "Background-checked staff with full insurance coverage"
        },
        supplies: {
          title: "Eco-Friendly Supplies",
          description: "Safe, non-toxic cleaning products that are gentle on your family and pets"
        }
      },
      process: {
        title: "Our House Cleaning Process",
        subtitle: "Systematic approach to ensure consistent, high-quality cleaning results every visit."
      },
      cta: {
        title: "Ready for a Spotless Home?",
        description: "Experience the convenience of professional house cleaning. Book your service today.",
        getQuote: "Schedule House Cleaning"
      }
    },

    officeCleaningService: {
      hero: {
        badge: "Commercial Office Cleaning",
        title: "Office Cleaning Services",
        subtitle: "Professional commercial cleaning services for offices, retail spaces, and business facilities across the Netherlands.",
        getQuote: "Get Office Quote",
        callNow: "Call Now"
      },
      overview: {
        title: "Professional Office Cleaning",
        description: "Maintain a clean, healthy work environment with our comprehensive office cleaning services. We provide flexible scheduling to minimize disruption to your business operations."
      },
      services: [
        "Daily Office Cleaning",
        "Restroom Sanitization",
        "Floor Care & Maintenance",
        "Desk & Workstation Cleaning",
        "Kitchen & Break Room",
        "Trash & Recycling",
        "Window & Glass Cleaning",
        "Carpet Cleaning"
      ],
      features: {
        professional: {
          title: "Professional Standards",
          description: "Trained cleaning staff following strict commercial cleaning protocols"
        },
        schedule: {
          title: "Flexible Scheduling",
          description: "Cleaning services during off-hours to avoid business disruption"
        },
        health: {
          title: "Health & Safety Focus",
          description: "Sanitization and disinfection protocols to maintain workplace health"
        },
        customized: {
          title: "Customized Service Plans",
          description: "Tailored cleaning programs to meet your specific business needs"
        }
      },
      process: {
        title: "Office Cleaning Process",
        subtitle: "Systematic commercial cleaning approach ensures consistent results and professional standards."
      },
      cta: {
        title: "Ready for a Cleaner Workspace?",
        description: "Improve your workplace environment with our professional office cleaning services.",
        getQuote: "Get Office Cleaning Quote"
      }
    },

    // About Page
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
  }
};