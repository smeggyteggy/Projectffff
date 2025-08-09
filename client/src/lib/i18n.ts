// Simplified translation system - English only
// Google Translate will handle all other languages automatically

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
    emailUs?: string;
  };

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

  // Missing keys that are causing errors
  whyChoose: {
    title: string;
    subtitle: string;
    features: {
      [key: string]: {
        title: string;
        description: string;
      };
    };
  };

  testimonials: {
    title: string;
    subtitle: string;
    reviews: Array<{
      name: string;
      role: string;
      content: string;
      rating: number;
    }>;
  };

  projects: string;
  careers: string;
  csr: string;

  // Common buttons
  commonButtons: {
    getQuote: string;
    callNow: string;
    learnMore: string;
  };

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
}

// Single English translation object - Google Translate handles the rest!
export const translations: TranslationStrings = {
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
    callNow: "Call Now",
    emailUs: "Email Us"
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

  commonButtons: {
    getQuote: "Get Quote",
    callNow: "Call Now",
    learnMore: "Learn More"
  },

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

  whyChoose: {
    title: "Why Choose Clentra B.V.?",
    subtitle: "Experience the difference with our professional multiservice approach",
    features: {
      expertise: {
        title: "Professional Expertise",
        description: "Certified professionals with years of experience in construction, cleaning, landscaping, and moving services."
      },
      reliability: {
        title: "Trusted & Reliable",
        description: "Fully licensed and insured with a proven track record of delivering quality results on time."
      },
      comprehensive: {
        title: "One-Stop Solution",
        description: "Four specialized services under one roof for seamless project coordination and consistent quality."
      },
      satisfaction: {
        title: "Customer Satisfaction",
        description: "Dedicated to exceeding expectations with personalized service and attention to detail."
      }
    }
  },

  testimonials: {
    title: "What Our Clients Say",
    subtitle: "Don't just take our word for it - hear from our satisfied customers",
    reviews: [
      {
        name: "Maria van der Berg",
        role: "Homeowner, Amsterdam",
        content: "Clentra B.V. transformed our kitchen renovation project. Their construction team was professional, and the cleaning service afterward was impeccable. Highly recommended!",
        rating: 5
      },
      {
        name: "Jan Bakker",
        role: "Business Owner, Utrecht",
        content: "We've been using their office cleaning services for over a year. Consistent quality and reliable service. They also helped us with our office relocation - seamless experience!",
        rating: 5
      },
      {
        name: "Sophie Janssen",
        role: "Property Manager, The Hague",
        content: "Their landscaping team created a beautiful garden space for our residential complex. The ongoing maintenance service keeps everything looking perfect year-round.",
        rating: 5
      }
    ]
  },

  projects: "Projects",
  careers: "Careers", 
  csr: "CSR"
};