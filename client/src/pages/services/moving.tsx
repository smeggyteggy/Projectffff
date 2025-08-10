import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Truck, Check, Star, ArrowRight, Shield, Clock, Users, Award, Package, Home, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function MovingService() {
  const { t, currentLanguage } = useLanguage();

  const movingServices = [
    "Residential Moving",
    "Commercial Relocation",
    "Local & Long Distance",
    "Packing Services",
    "Storage Solutions",
    "Furniture Assembly",
    "International Moves",
    "Same-Day Service"
  ];

  const serviceTypes = [
    {
      title: "Residential Moving",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Complete home relocation services for families"
    },
    {
      title: "Office Relocation",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Professional business moving with minimal downtime"
    },
    {
      title: "Packing Services",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Expert packing to protect your valuable items"
    },
    {
      title: "Storage Solutions",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Secure storage facilities for short and long term"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "Fully Insured",
      description: "Comprehensive insurance coverage for your belongings"
    },
    {
      icon: Award,
      title: "Professional Team",
      description: "Experienced movers trained in safe handling techniques"
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description: "Moving services available 7 days a week including evenings"
    },
    {
      icon: Users,
      title: "Dedicated Support",
      description: "Personal moving coordinator for smooth coordination"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden text-white"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&h=1080&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 text-white border-white/30 mb-6">
              <Truck className="h-4 w-4 mr-2" />
              {t.movingService?.hero?.badge || "Professional Moving Services"}
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              {t.moving.title}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              {t.movingService.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="btn-primary px-8 py-4">
                  {t.movingService.hero.getQuote}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="btn-secondary px-8 py-4 font-semibold">
                <Phone className="h-5 w-5 mr-2" />
                <span className="font-semibold">{t.movingService.hero.callNow}</span>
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
                {t.movingService.overview.title}
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                {t.movingService.overview.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {t.movingService.services?.map((service, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <Link href="/contact">
                  <Button className="btn-primary">
                    {t.movingService.overview.getQuote}
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" className="btn-secondary font-semibold">
                    <span className="font-semibold">{t.movingService.overview.learnMore}</span>
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&h=600&q=80"
                alt="Professional moving service"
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
      <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-clentra-navy mb-6 tracking-tight">
              {t.servicesTitle || "Our Moving Services"}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {t.movingService?.overview?.description || "Comprehensive moving solutions for all your relocation needs"}
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto mt-6 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { 
                title: currentLanguage === 'nl' ? "Lokale Woningverhuizingen" : "Local Residential Moves", 
                description: currentLanguage === 'nl' ? "Professionele lokale woningverhuisservices met zorgvuldige behandeling, snelle levering en stressvrije ervaring" : "Professional local home moving services with careful handling, prompt delivery, and stress-free experience", 
                route: "/services/local-residential-moves",
                image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=500&h=400&q=90",
                badge: currentLanguage === 'nl' ? "Lokale Expert" : "Local Expert",
                icon: "🏡",
                color: "from-blue-500 to-cyan-500"
              },
              { 
                title: currentLanguage === 'nl' ? "Kantoor / Bedrijfsverhuizingen" : "Office / Business Relocations", 
                description: currentLanguage === 'nl' ? "Commerciële verhuisservices met minimale downtime, bedrijfscontinuïteit en professionele coördinatie" : "Commercial relocation services with minimal downtime, business continuity, and professional coordination", 
                route: "/services/office-business-relocations",
                image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&h=400&q=90",
                badge: currentLanguage === 'nl' ? "Bedrijfsfocus" : "Business Focus",
                icon: "🏢",
                color: "from-indigo-500 to-purple-500"
              },
              { 
                title: currentLanguage === 'nl' ? "Studentenverhuizingen" : "Student Moves", 
                description: currentLanguage === 'nl' ? "Betaalbare en efficiënte verhuisservices specifiek ontworpen voor studenten met flexibele planningsopties" : "Affordable and efficient moving services designed specifically for students with flexible scheduling options", 
                route: "/services/student-moves",
                image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=500&h=400&q=90",
                badge: currentLanguage === 'nl' ? "Studentvriendelijk" : "Student Friendly",
                icon: "🎓",
                color: "from-green-500 to-emerald-500"
              },
              { 
                title: currentLanguage === 'nl' ? "Seniorenverhuizing / Begeleide Verhuizingen" : "Senior Relocation / Assisted Moves", 
                description: currentLanguage === 'nl' ? "Compassievolle verhuishulp en gespecialiseerde zorg voor seniorenverhuizingen met extra aandacht en ondersteuning" : "Compassionate moving assistance and specialized care for senior relocations with extra attention and support", 
                route: "/services/senior-relocation-assisted-moves",
                image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=500&h=400&q=90",
                badge: currentLanguage === 'nl' ? "Zorggericht" : "Care Focused",
                icon: "👴",
                color: "from-pink-500 to-rose-500"
              },
              { 
                title: currentLanguage === 'nl' ? "Inpakken, Meubel Demontage & Herassemblage" : "Packing, Furniture Disassembly & Reassembly", 
                description: currentLanguage === 'nl' ? "Complete inpak- en meubelservices met professionele behandeling, veilig transport en deskundige setup" : "Complete packing and furniture services with professional handling, secure transport, and expert setup", 
                route: "/services/packing-furniture-services",
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&h=400&q=90",
                badge: currentLanguage === 'nl' ? "Volledige Service" : "Full Service",
                icon: "📦",
                color: "from-amber-500 to-orange-500"
              }
            ].map((service, index) => (
              <Card key={index} className="group relative bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 overflow-hidden rounded-3xl" data-testid={`card-service-${service.title.toLowerCase().replace(/[\s\/&]/g, '-')}`}>
                {/* Moving Truck Animation Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}></div>
                
                {/* Image Container */}
                <div className="relative aspect-[5/4] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Dynamic Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  
                  {/* Service Badge */}
                  <div className="absolute top-4 left-4 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <span className={`bg-gradient-to-r ${service.color} text-white px-4 py-2 rounded-full text-xs font-bold shadow-xl backdrop-blur-sm border border-white/20`}>
                      {service.badge}
                    </span>
                  </div>
                  
                  {/* Animated Service Icon */}
                  <div className="absolute top-4 right-4 w-14 h-14 bg-white/95 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
                    <span className="text-2xl">{service.icon}</span>
                  </div>
                  
                  {/* Moving Effect Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-clentra-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Truck Moving Animation */}
                  <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:translate-x-2">
                    <span className="text-white text-2xl">🚛</span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-8 relative">
                  <h3 className="text-2xl font-bold text-clentra-navy mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-red-500 group-hover:bg-clip-text transition-all duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                    {service.description}
                  </p>
                  
                  {/* Moving Stats */}
                  <div className="flex items-center justify-between mb-6 text-sm">
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-semibold">4.9</span>
                    </div>
                    <div className="flex items-center gap-1 text-green-500">
                      <Truck className="w-4 h-4" />
                      <span className="font-medium">Fast & Safe</span>
                    </div>
                    <div className="flex items-center gap-1 text-blue-500">
                      <Shield className="w-4 h-4" />
                      <span className="font-medium">Insured</span>
                    </div>
                  </div>
                  
                  {/* Enhanced Action Button */}
                  <Link href={service.route}>
                    <Button className={`w-full bg-gradient-to-r ${service.color} text-white hover:shadow-2xl font-bold py-4 rounded-2xl transition-all duration-500 group-hover:scale-105 relative overflow-hidden`} data-testid={`button-learn-more-${service.title.toLowerCase().replace(/[\s\/&]/g, '-')}`}>
                      <span className="flex items-center justify-center gap-2 relative z-10">
                        <Truck className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                         {currentLanguage === 'nl' ? "Verhuis Offerte Aanvragen" : (t.freeMovingQuote || t.movingService?.cta?.getQuote || t.commonButtons?.requestQuote || "Get Moving Quote")}
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </span>
                      {/* Moving Light Effect */}
                      <div className="absolute inset-0 bg-white/20 transform skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    </Button>
                  </Link>
                </div>
                
                {/* Floating Moving Elements */}
                <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-gradient-to-br from-orange-200/20 to-red-200/20 rounded-full blur-xl group-hover:scale-150 group-hover:rotate-45 transition-all duration-700"></div>
                <div className="absolute -top-4 -left-4 w-20 h-20 bg-gradient-to-br from-blue-200/10 to-cyan-200/10 rounded-full blur-lg group-hover:scale-125 group-hover:-rotate-12 transition-all duration-500"></div>
                
                {/* Moving Progress Indicator */}
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent w-0 group-hover:w-full transition-all duration-1000"></div>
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
              {t.aboutTitle}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.aboutDescription}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(t.movingService.features).map(([key, feature], index) => {
              const icons = [Shield, Award, Clock, Users];
              const IconComponent = icons[index];
              return (
                <Card key={key} className="text-center hover:shadow-xl transition-shadow group">
                  <CardContent className="p-8">
                    <div className="bg-clentra-accent p-4 rounded-full w-16 h-16 mx-auto mb-6 group-hover:scale-110 transition-transform">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-clentra-navy mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Moving Process */}
      <section className="py-20 bg-clentra-light-gray">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {currentLanguage === 'nl' ? "Ons Verhuisproces" : (t.movingProcess || "Our Moving Process")}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {currentLanguage === 'nl' ? "We volgen een systematische aanpak om ervoor te zorgen dat uw verhuizing stressvrij en efficiënt is" : (t.movingProcessDesc || "Simple, organized, and stress-free moving process from start to finish")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { 
                step: "01", 
                icon: Home, 
                title: currentLanguage === 'nl' ? "Beoordeling" : (t.assessment || "Assessment"), 
                description: currentLanguage === 'nl' ? "Gratis thuisinschatting en planning" : (t.assessmentDesc || "Free in-home estimate and planning") 
              },
              { 
                step: "02", 
                icon: Package, 
                title: currentLanguage === 'nl' ? "Inpakken" : (t.packing || "Packing"), 
                description: currentLanguage === 'nl' ? "Professioneel inpakken en voorbereiding" : (t.packingDesc || "Professional packing and preparation") 
              },
              { 
                step: "03", 
                icon: Truck, 
                title: currentLanguage === 'nl' ? "Verhuizen" : "Moving", 
                description: currentLanguage === 'nl' ? "Veilig transport naar uw nieuwe locatie" : (t.movingDesc || "Safe transport to your new location") 
              },
              { 
                step: "04", 
                icon: Check, 
                title: currentLanguage === 'nl' ? "Setup" : (t.setup || "Setup"), 
                description: currentLanguage === 'nl' ? "Uitpakken en meubelplaatsing" : (t.setupDesc || "Unpacking and furniture placement") 
              }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <Card className="p-6 hover:shadow-xl transition-shadow">
                  <div className="text-3xl font-bold text-clentra-accent mb-4">{phase.step}</div>
                  <phase.icon className="h-12 w-12 text-clentra-navy mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-clentra-navy mb-3">{phase.title}</h3>
                  <p className="text-gray-600">{phase.description}</p>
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
            {t.movingService.cta.title}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t.movingService.cta.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-clentra-accent text-white hover:bg-clentra-accent/90 px-8 py-3">
                {t.movingService.cta.getQuote}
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