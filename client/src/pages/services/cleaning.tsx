import { useLanguage } from "@/hooks/useLanguage";
import { translations } from "@/lib/i18n";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Check, Star, ArrowRight, Shield, Clock, Users, Award } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function CleaningService() {
  const { t, currentLanguage } = useLanguage();
  const lang = currentLanguage === 'nl' ? translations.nl : translations.en;

  const cleaningServices = [
    "Regular House Cleaning",
    "Deep Cleaning Services",
    "Office Cleaning",
    "Post-Construction Cleanup",
    "Window Cleaning",
    "Carpet & Upholstery",
    "Move-in/Move-out Cleaning",
    "Commercial Facilities"
  ];

  const serviceAreas = [
    {
      title: "Residential Cleaning",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Complete home cleaning services for busy families"
    },
    {
      title: "Office Cleaning",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Professional office and workspace cleaning"
    },
    {
      title: "Deep Cleaning",
      image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Thorough deep cleaning for special occasions"
    },
    {
      title: "Post-Renovation",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Specialized cleaning after construction work"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: currentLanguage === 'nl' ? "Milieuvriendelijke Producten" : "Eco-Friendly Products",
      description: currentLanguage === 'nl' ? "Veilige, niet-giftige schoonmaakproducten voor uw gezin en huisdieren" : "Safe, non-toxic cleaning products for your family and pets"
    },
    {
      icon: Award,
      title: currentLanguage === 'nl' ? "Getrainde Professionals" : "Trained Professionals",
      description: currentLanguage === 'nl' ? "Ervaren schoonmaakpersoneel met aandacht voor detail" : "Experienced cleaning staff with attention to detail"
    },
    {
      icon: Clock,
      title: currentLanguage === 'nl' ? "Flexibele Planning" : "Flexible Scheduling",
      description: currentLanguage === 'nl' ? "Wekelijkse, tweewekelijkse of eenmalige schoonmaakdiensten" : "Weekly, bi-weekly, or one-time cleaning services"
    },
    {
      icon: Users,
      title: currentLanguage === 'nl' ? "Verzekerd & Gebonden" : "Insured & Bonded",
      description: currentLanguage === 'nl' ? "Volledig verzekerd team voor uw gemoedsrust" : "Fully insured team for your peace of mind"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden text-white"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&h=1080&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 text-white border-white/30 mb-6">
              <Sparkles className="h-4 w-4 mr-2" />
              {t.cleaningService?.hero?.badge || "Professional Cleaning Services"}
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              {t.cleaningService.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              {t.cleaningService.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="btn-primary px-8 py-4">
                  {t.cleaningService.hero.getQuote}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="btn-secondary px-8 py-4 font-semibold">
                <Sparkles className="h-5 w-5 mr-2" />
                <span className="font-semibold">{t.commonButtons.viewServices}</span>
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
                {t.servicesTitle || "Our Cleaning Services"}
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                {t.cleaningService?.overview?.description || "From regular house cleaning to specialized commercial services, we provide comprehensive cleaning solutions tailored to your needs."}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {t.cleaningService.services?.map((service, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-clentra-navy mb-4">{t.servicesPage?.availableServices || "Specialized Services:"}</h3>
                <div className="flex flex-wrap gap-3">
                  <Link href="/services/house-cleaning">
                    <Button variant="outline" size="sm" className="btn-secondary font-semibold">
                      <span className="font-semibold">{t.cleaningService.services?.[0] || "House Cleaning"}</span>
                    </Button>
                  </Link>
                  <Link href="/services/office-cleaning">
                    <Button variant="outline" size="sm" className="btn-secondary font-semibold">
                      <span className="font-semibold">{t.cleaningService.services?.[1] || "Office Cleaning"}</span>
                    </Button>
                  </Link>
                  <Link href="/services/deep-cleaning">
                    <Button variant="outline" size="sm" className="btn-secondary font-semibold">
                      <span className="font-semibold">{t.cleaningService.services?.[2] || "Deep Cleaning"}</span>
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex gap-4">
                <Link href="/contact">
                  <Button className="btn-primary">
                    {t.commonButtons?.getStarted || "Book Now"}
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
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&h=600&q=80"
                alt="Professional cleaning service"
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
      <section className="py-20 bg-gradient-to-br from-blue-50 to-emerald-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-clentra-navy mb-6 tracking-tight">
              {t.servicesTitle || "Our Cleaning Services"}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {t.cleaningService?.overview?.description || "Professional cleaning services tailored to residential and commercial spaces"}
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto mt-6 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { 
                title: currentLanguage === 'nl' ? "Glaswassen" : "Glass Washing", 
                description: currentLanguage === 'nl' ? "Kristalheldere ramen en glasoppervlakken met streeploze professionele resultaten en milieuvriendelijke oplossingen" : "Crystal clear window and glass surface cleaning with streak-free professional results and eco-friendly solutions", 
                route: "/services/glass-washing",
                image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=500&h=400&q=90",
                badge: currentLanguage === 'nl' ? "Kristalhelder" : "Crystal Clear",
                icon: "🪟",
                color: "from-blue-500 to-cyan-500"
              },
              { 
                title: currentLanguage === 'nl' ? "Zonnepaneelreiniging" : "Solar Panel Cleaning", 
                description: currentLanguage === 'nl' ? "Gespecialiseerde, milieuvriendelijke reiniging om maximale energieopbrengst en prestaties te behouden" : "Specialized eco-friendly cleaning to maintain maximum solar panel efficiency and optimal energy performance", 
                route: "/services/solar-panel-cleaning",
                image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=500&h=400&q=90",
                badge: currentLanguage === 'nl' ? "Zonnepanelen Onderhoud" : "Eco-Efficient",
                icon: "☀️",
                color: "from-yellow-500 to-orange-500"
              },
              { 
                title: lang.officeCleaningService?.hero?.title || "Office Cleaning", 
                description: lang.officeCleaningService?.overview?.description || "Comprehensive commercial office workspace cleaning solutions with flexible scheduling and professional standards", 
                route: "/services/office-cleaning",
                image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=500&h=400&q=90",
                badge: lang.officeCleaningService?.hero?.badge || "Professional Grade",
                icon: "🏢",
                color: "from-indigo-500 to-purple-500"
              },
              { 
                title: lang.disinfectingService?.hero?.title || "Disinfecting", 
                description: lang.disinfectingService?.overview?.description || "Advanced professional disinfection and sanitization services for optimal health, safety, and peace of mind", 
                route: "/services/disinfecting",
                image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?auto=format&fit=crop&w=500&h=400&q=90",
                badge: lang.disinfectingService?.hero?.badge || "Health First",
                icon: "🦠",
                color: "from-green-500 to-teal-500"
              },
              { 
                title: currentLanguage === 'nl' ? "Huishoudelijke Hulp" : "Housekeeping", 
                description: currentLanguage === 'nl' ? "Regelmatige, uitgebreide huishoudelijke hulp en onderhoud voor drukke gezinnen en professionals" : "Regular comprehensive housekeeping and home maintenance services designed for busy families and professionals", 
                route: "/services/housekeeping",
                image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=500&h=400&q=90",
                badge: currentLanguage === 'nl' ? "Thuiszorg" : "Home Care",
                icon: "🏠",
                color: "from-pink-500 to-rose-500"
              },
              { 
                title: lang.schoolCleaningService?.hero?.title || "School Cleaning", 
                description: lang.schoolCleaningService?.overview?.description || "Specialized cleaning and maintenance for educational facilities and safe learning environments for students", 
                route: "/services/school-cleaning",
                image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=500&h=400&q=90",
                badge: lang.schoolCleaningService?.hero?.badge || "Education Focus",
                icon: "🎓",
                color: "from-emerald-500 to-green-500"
              },
              { 
                title: lang.floorCleaningService?.hero?.title || "Floor Cleaning", 
                description: lang.floorCleaningService?.overview?.description || "Expert floor cleaning, polishing, and maintenance for all surface types, materials, and commercial spaces", 
                route: "/services/floor-cleaning",
                image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=500&h=400&q=90",
                badge: lang.floorCleaningService?.hero?.badge || "Surface Expert",
                icon: "🧽",
                color: "from-amber-500 to-orange-500"
              },
              { 
                title: (lang.moveInMoveOutCleaningService || (lang as any).moveInOutCleaningService)?.hero?.title || "Move-in / Move-out Cleaning", 
                description: (lang.moveInMoveOutCleaningService || (lang as any).moveInOutCleaningService)?.overview?.description || "Comprehensive deep cleaning services for seamless property transitions and new beginning preparations", 
                route: "/services/move-in-move-out-cleaning",
                image: "https://images.unsplash.com/photo-1503652601-557d5e24c52f?auto=format&fit=crop&w=500&h=400&q=90",
                badge: (lang.moveInMoveOutCleaningService || (lang as any).moveInOutCleaningService)?.hero?.badge || "Fresh Start",
                icon: "📦",
                color: "from-violet-500 to-purple-500"
              },
              { 
                title: currentLanguage === 'nl' ? "Anderen op Aanvraag" : "Others on Request", 
                description: currentLanguage === 'nl' ? "Aangepaste schoonmaakdiensten op maat van uw specifieke wensen en uitdagingen" : "Custom specialized cleaning services tailored to your unique requirements and specific cleaning challenges", 
                route: "/services/cleaning-others",
                image: "https://images.unsplash.com/photo-1559548331-f9cb98001426?auto=format&fit=crop&w=500&h=400&q=90",
                badge: currentLanguage === 'nl' ? "Maatwerk Oplossingen" : "Custom Solutions",
                icon: "✨",
                color: "from-slate-500 to-gray-500"
              }
            ].map((service, index) => (
              <Card key={index} className="group relative bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 overflow-hidden rounded-3xl" data-testid={`card-service-${service.title.toLowerCase().replace(/[\s\/]/g, '-')}`}>
                {/* Animated Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}></div>
                
                {/* Image Container */}
                <div className="relative aspect-[5/4] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Dynamic Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent`}></div>
                  
                  {/* Floating Badge */}
                  <div className="absolute top-4 left-4 transform group-hover:scale-110 transition-transform duration-300">
                    <span className={`bg-gradient-to-r ${service.color} text-white px-4 py-2 rounded-full text-xs font-bold shadow-xl backdrop-blur-sm`}>
                      {service.badge}
                    </span>
                  </div>
                  
                  {/* Animated Icon */}
                  <div className="absolute top-4 right-4 w-14 h-14 bg-white/95 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
                    <span className="text-2xl">{service.icon}</span>
                  </div>
                  
                  {/* Premium Hover Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-0 group-hover:opacity-30 transition-all duration-500`}></div>
                </div>
                
                {/* Content */}
                <div className="p-8 relative">
                  <h3 className="text-2xl font-bold text-clentra-navy mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-clentra-accent group-hover:to-clentra-navy group-hover:bg-clip-text transition-all duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                    {service.description}
                  </p>
                  
                  {/* Enhanced Stats */}
                  <div className="flex items-center justify-between mb-6 text-sm">
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-semibold">4.9</span>
                    </div>
                    <div className="flex items-center gap-1 text-green-500">
                      <Sparkles className="w-4 h-4" />
                      <span className="font-medium">Eco-Friendly</span>
                    </div>
                    <div className="flex items-center gap-1 text-blue-500">
                      <Shield className="w-4 h-4" />
                      <span className="font-medium">Insured</span>
                    </div>
                  </div>
                  
                  {/* Enhanced Button */}
                  <Link href={service.route}>
                    <Button className={`w-full bg-gradient-to-r ${service.color} text-white hover:shadow-2xl font-bold py-4 rounded-2xl transition-all duration-500 group-hover:scale-105 relative overflow-hidden`} data-testid={`button-learn-more-${service.title.toLowerCase().replace(/[\s\/]/g, '-')}`}>
                      <span className="flex items-center justify-center gap-2 relative z-10">
                        <Sparkles className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                        {t.commonButtons?.requestQuote || t.commonButtons?.contactUs || "Book This Service"}
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </span>
                      {/* Button Shine Effect */}
                      <div className="absolute inset-0 bg-white/20 transform skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    </Button>
                  </Link>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-xl group-hover:scale-150 transition-all duration-700"></div>
                <div className="absolute -top-2 -left-2 w-16 h-16 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-lg group-hover:scale-125 transition-all duration-500"></div>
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
              {t.homePage?.whyChoose?.title || "Why Choose Our Cleaning Services?"}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.features?.excellence?.description || "Reliable, professional, and eco-friendly cleaning solutions you can trust"}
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



      {/* CTA Section */}
      <section className="py-16 bg-clentra-navy">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t.servicesPage?.cta?.title || t.readyToStart || "Ready for a Sparkling Clean Space?"}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t.servicesPage?.cta?.description || t.contactForQuote || "Book your cleaning service today and experience the difference professional cleaning makes."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="btn-primary px-8 py-3">
                {t.commonButtons?.requestQuote || t.getQuote}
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