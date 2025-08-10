import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trees, Check, Star, ArrowRight, Shield, Clock, Users, Award, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function LandscapingService() {
  const { t } = useLanguage();

  const { currentLanguage } = useLanguage();
  
  const landscapingServices = [
    currentLanguage === 'nl' ? "Tuinontwerp & Planning" : "Garden Design & Planning",
    currentLanguage === 'nl' ? "Gazon Installatie & Onderhoud" : "Lawn Installation & Care",
    currentLanguage === 'nl' ? "Boom & Struik Planten" : "Tree & Shrub Planting",
    currentLanguage === 'nl' ? "Irrigatiesystemen" : "Irrigation Systems",
    currentLanguage === 'nl' ? "Buitenverlichting" : "Outdoor Lighting",
    currentLanguage === 'nl' ? "Bestrating & Terrassen" : "Hardscaping & Patios",
    currentLanguage === 'nl' ? "Seizoensonderhoud" : "Seasonal Maintenance",
    currentLanguage === 'nl' ? "Commercieel Tuinonderhoud" : "Commercial Landscaping"
  ];

  const portfolioProjects = [
    {
      title: "Modern Garden Design",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Contemporary landscape design with sustainable plants"
    },
    {
      title: "Backyard Transformation",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Complete backyard renovation with entertainment area"
    },
    {
      title: "Commercial Landscaping",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Professional landscaping for business premises"
    },
    {
      title: "Water Feature Installation",
      image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d2f?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Beautiful water features and pond installations"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: currentLanguage === 'nl' ? "Duurzaam Ontwerp" : "Sustainable Design",
      description: currentLanguage === 'nl' ? "Milieuvriendelijk tuinonderhoud met inheemse en droogtebestendige planten" : "Eco-friendly landscaping with native and drought-resistant plants"
    },
    {
      icon: Award,
      title: currentLanguage === 'nl' ? "Deskundige Kennis" : "Expert Knowledge",
      description: currentLanguage === 'nl' ? "Gecertificeerde tuinarchitecten met tuinbouwkundige expertise" : "Certified landscapers with horticultural expertise"
    },
    {
      icon: Clock,
      title: currentLanguage === 'nl' ? "Jaarrond Service" : "Year-Round Service",
      description: currentLanguage === 'nl' ? "Seizoensonderhoud en verzorgingsprogramma's beschikbaar" : "Seasonal maintenance and care programs available"
    },
    {
      icon: Users,
      title: currentLanguage === 'nl' ? "Maatwerk Oplossingen" : "Custom Solutions",
      description: currentLanguage === 'nl' ? "Aangepaste ontwerpen die passen bij uw stijl en budget" : "Tailored designs to match your style and budget"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden text-white"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1920&h=1080&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 text-white border-white/30 mb-6">
              <Trees className="h-4 w-4 mr-2" />
              {t.landscapingService?.hero?.badge || "Professional Landscaping Services"}
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              {typeof t.landscaping.title === 'string' ? t.landscaping.title : 'Landscaping Services'}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              {t.landscapingService?.hero?.subtitle || "Transform your outdoor space with our professional landscaping and garden design services throughout the Netherlands."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="btn-primary px-8 py-4">
                  {currentLanguage === 'nl' ? "Gratis Consultatie" : (t.freeConsultation || t.commonButtons?.getFreeQuote || "Get Free Consultation")}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="btn-secondary px-8 py-4 font-semibold">
                <Phone className="h-5 w-5 mr-2" />
                <span className="font-semibold">{t.commonButtons?.callNow || "Call Now"}</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-clentra-navy mb-6">
                {t.servicesTitle || "Our Landscaping Services"}
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                {t.landscapingService?.overview?.description || "From concept to completion, we create beautiful outdoor spaces that enhance your property value and provide years of enjoyment."}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {landscapingServices.map((service, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-clentra-navy mb-4">{t.servicesPage?.availableServices || "Specialized Services:"}</h3>
                <div className="flex flex-wrap gap-3">
                  <Link href="/services/garden-design">
                    <Button variant="outline" size="sm" className="btn-secondary font-semibold">
                      <span className="font-semibold">{t.landscaping?.services?.[0] || "Garden Design"}</span>
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex gap-4">
                <Link href="/contact">
                  <Button className="btn-primary">
                    {t.commonButtons?.getStarted || "Get Started"}
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" className="btn-secondary font-semibold">
                    <span className="font-semibold">{t.commonButtons?.learnMore || "Learn More"}</span>
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&h=600&q=80"
                alt="Beautiful landscaping project"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="font-bold text-2xl text-clentra-navy">4.9</span>
                </div>
                <div className="text-sm text-gray-600">{t.rating || "Client Rating"}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-clentra-navy mb-6 tracking-tight">
              {t.servicesTitle || "Our Landscaping Services"}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {t.landscapingService?.overview?.description || "Expert landscaping and garden maintenance services to transform your outdoor space"}
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto mt-6 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { 
                title: currentLanguage === 'nl' ? "Tuinontwerp" : "Garden Design", 
                description: currentLanguage === 'nl' ? "Aangepaste tuinontwerp en planningsdiensten voor mooie, duurzame buitenruimtes met deskundige landschapsarchitectuur" : "Custom garden design and planning services for beautiful, sustainable outdoor spaces with expert landscape architecture", 
                route: "/services/garden-design",
                image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=500&h=400&q=90",
                badge: currentLanguage === 'nl' ? "Ontwerp Expert" : "Design Expert",
                icon: "🌺",
                color: "from-pink-500 to-rose-500",
                seasonIcon: "🌸"
              },
              { 
                title: currentLanguage === 'nl' ? "Tuinonderhoud" : "Garden Maintenance", 
                description: currentLanguage === 'nl' ? "Professionele onderhouds- en verzorgingsdiensten om uw tuin het hele jaar door bloeiend, gezond en mooi te houden" : "Professional maintenance and care services to keep your garden thriving, healthy, and beautiful year-round", 
                route: "/services/garden-maintenance",
                image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=500&h=400&q=90",
                badge: currentLanguage === 'nl' ? "Jaarrond Zorg" : "Year-Round Care",
                icon: "🌿",
                color: "from-green-500 to-emerald-500",
                seasonIcon: "🍃"
              },
              { 
                title: currentLanguage === 'nl' ? "Anderen op Aanvraag" : "Others on Request", 
                description: currentLanguage === 'nl' ? "Aangepaste tuinonderhoudsdiensten inclusief irrigatie, bestrating en speciale functies afgestemd op uw unieke visie" : "Custom landscaping services including irrigation, hardscaping, and specialty features tailored to your unique vision", 
                route: "/services/landscaping-others",
                image: "https://images.unsplash.com/photo-1588417792896-7b3d90ca8e3b?auto=format&fit=crop&w=500&h=400&q=90",
                badge: currentLanguage === 'nl' ? "Maatwerk Oplossingen" : "Custom Solutions",
                icon: "🏡",
                color: "from-blue-500 to-cyan-500",
                seasonIcon: "🌻"
              }
            ].map((service, index) => (
              <Card key={index} className="group relative bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 overflow-hidden rounded-3xl" data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
                {/* Nature-Inspired Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-15 transition-opacity duration-500 rounded-3xl`}></div>
                
                {/* Seasonal Animation Particles */}
                <div className="absolute inset-0 overflow-hidden rounded-3xl">
                  <div className="absolute top-4 left-1/4 text-lg opacity-30 group-hover:opacity-60 group-hover:translate-y-2 transition-all duration-1000">🌸</div>
                  <div className="absolute top-8 right-1/3 text-sm opacity-20 group-hover:opacity-50 group-hover:-translate-y-1 transition-all duration-1500">🍃</div>
                  <div className="absolute bottom-8 left-1/3 text-base opacity-25 group-hover:opacity-55 group-hover:translate-x-2 transition-all duration-1200">🌿</div>
                </div>
                
                {/* Image Container */}
                <div className="relative aspect-[5/4] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Nature Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-green-900/10 to-transparent"></div>
                  
                  {/* Seasonal Badge */}
                  <div className="absolute top-4 left-4 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <span className={`bg-gradient-to-r ${service.color} text-white px-4 py-2 rounded-full text-xs font-bold shadow-xl backdrop-blur-sm border border-white/30`}>
                      {service.badge}
                    </span>
                  </div>
                  
                  {/* Animated Nature Icon */}
                  <div className="absolute top-4 right-4 w-14 h-14 bg-white/95 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
                    <span className="text-2xl group-hover:scale-125 transition-transform duration-300">{service.icon}</span>
                  </div>
                  
                  {/* Growth Effect */}
                  <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-green-400 via-emerald-500 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Floating Season Icon */}
                  <div className="absolute bottom-4 right-4 text-2xl opacity-0 group-hover:opacity-80 group-hover:translate-y-2 group-hover:rotate-12 transition-all duration-700">
                    {service.seasonIcon}
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-8 relative">
                  <h3 className="text-2xl font-bold text-clentra-navy mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-green-600 group-hover:to-emerald-600 group-hover:bg-clip-text transition-all duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                    {service.description}
                  </p>
                  
                  {/* Garden Stats */}
                  <div className="flex items-center justify-between mb-6 text-sm">
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-semibold">4.9</span>
                    </div>
                    <div className="flex items-center gap-1 text-green-500">
                      <Trees className="w-4 h-4" />
                      <span className="font-medium">Eco-Friendly</span>
                    </div>
                    <div className="flex items-center gap-1 text-blue-500">
                      <Shield className="w-4 h-4" />
                      <span className="font-medium">Guaranteed</span>
                    </div>
                  </div>
                  
                  {/* Nature-Inspired Button */}
                  <Link href={service.route}>
                    <Button className={`w-full bg-gradient-to-r ${service.color} text-white hover:shadow-2xl font-bold py-4 rounded-2xl transition-all duration-500 group-hover:scale-105 relative overflow-hidden`} data-testid={`button-learn-more-${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <span className="flex items-center justify-center gap-2 relative z-10">
                        <Trees className="w-5 h-5 group-hover:rotate-12 transition-transform duration-500" />
                        {currentLanguage === 'nl' ? "Transformeer Mijn Tuin" : (t.transformOutdoorSpace || "Transform My Garden")}
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </span>
                      {/* Growth Animation */}
                      <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                    </Button>
                  </Link>
                </div>
                
                {/* Nature Elements */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-green-200/20 to-emerald-200/20 rounded-full blur-xl group-hover:scale-150 group-hover:rotate-45 transition-all duration-700"></div>
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-emerald-200/10 to-green-200/10 rounded-full blur-lg group-hover:scale-125 group-hover:-rotate-12 transition-all duration-500"></div>
                
                {/* Growing Vine Effect */}
                <div className="absolute bottom-0 left-0 w-1 h-0 bg-gradient-to-t from-green-500 to-emerald-500 group-hover:h-full transition-all duration-1000"></div>
                
                {/* Seasonal Leaf Animation */}
                <div className="absolute top-1/2 right-4 opacity-0 group-hover:opacity-60 transition-all duration-1000 group-hover:animate-bounce">
                  🌱
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.homePage?.whyChoose?.title || "Why Choose Our Landscaping Services?"}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.features?.excellence?.description || "Professional design, quality plants, and sustainable practices for lasting beauty"}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow group">
                <CardContent className="p-8">
                  <div className="bg-clentra-accent p-4 rounded-full w-16 h-16 mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-clentra-navy mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Services */}
      <section className="py-20 bg-clentra-light-gray">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.yearRoundCare || "Year-Round Garden Care"}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.seasonalMaintenance || "Professional maintenance services to keep your landscape beautiful throughout all seasons"}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { 
                season: currentLanguage === 'nl' ? "Lente" : (t.spring || "Spring"), 
                tasks: [
                  currentLanguage === 'nl' ? "Tuin opruimen" : (t.gardenCleanup || "Garden cleanup"), 
                  currentLanguage === 'nl' ? "Plant voorbereiding" : (t.plantingPrep || "Planting prep"), 
                  currentLanguage === 'nl' ? "Bemesting" : (t.fertilization || "Fertilization")
                ], 
                icon: "🌱" 
              },
              { 
                season: currentLanguage === 'nl' ? "Zomer" : (t.summer || "Summer"), 
                tasks: [
                  currentLanguage === 'nl' ? "Irrigatie opzetten" : (t.irrigationSetup || "Irrigation setup"), 
                  currentLanguage === 'nl' ? "Gazononderhoud" : (t.lawnCare || "Lawn care"), 
                  currentLanguage === 'nl' ? "Plaagbestrijding" : (t.pestControl || "Pest control")
                ], 
                icon: "☀️" 
              },
              { 
                season: currentLanguage === 'nl' ? "Herfst" : (t.fall || "Fall"), 
                tasks: [
                  currentLanguage === 'nl' ? "Blad verwijdering" : (t.leafRemoval || "Leaf removal"), 
                  currentLanguage === 'nl' ? "Plant bescherming" : (t.plantProtection || "Plant protection"), 
                  currentLanguage === 'nl' ? "Winter voorbereiding" : (t.winterPrep || "Winter preparation")
                ], 
                icon: "🍂" 
              },
              { 
                season: currentLanguage === 'nl' ? "Winter" : (t.winter || "Winter"), 
                tasks: [
                  currentLanguage === 'nl' ? "Boomverzorging" : (t.treeCare || "Tree care"), 
                  currentLanguage === 'nl' ? "Tuinplanning" : (t.gardenPlanning || "Garden planning"), 
                  currentLanguage === 'nl' ? "Bestrating onderhoud" : (t.hardscapeMaintenance || "Hardscape maintenance")
                ], 
                icon: "❄️" 
              }
            ].map((season, index) => (
              <div key={index} className="text-center">
                <Card className="p-6 hover:shadow-xl transition-shadow">
                  <div className="text-4xl mb-4">{season.icon}</div>
                  <h3 className="text-xl font-semibold text-clentra-navy mb-4">{season.season}</h3>
                  <ul className="space-y-2">
                    {season.tasks.map((task, idx) => (
                      <li key={idx} className="text-gray-600 text-sm">{task}</li>
                    ))}
                  </ul>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-clentra-navy">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {currentLanguage === 'nl' ? "Klaar om Uw Buitenruimte te Transformeren?" : (t.transformOutdoorSpace || "Ready to Transform Your Outdoor Space?")}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {currentLanguage === 'nl' ? "Neem vandaag contact met ons op voor een gratis consultatie en breng uw tuinvisie tot leven." : (t.landscapingConsultation || "Contact us today for a free consultation and bring your landscaping vision to life.")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-clentra-accent text-white hover:bg-clentra-accent/90 px-8 py-3">
              {currentLanguage === 'nl' ? "Gratis Consultatie" : (t.freeConsultation || t.commonButtons?.getFreeQuote || "Get Free Consultation")}
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="btn-secondary px-8 py-3">
              {t.urgentService.callNow}: {t.contactInfo.phone}
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}