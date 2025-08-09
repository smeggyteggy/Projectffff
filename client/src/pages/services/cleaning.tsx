import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Check, Star, ArrowRight, Shield, Clock, Users, Award } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function CleaningService() {
  const { t } = useLanguage();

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
      title: "Eco-Friendly Products",
      description: "Safe, non-toxic cleaning products for your family and pets"
    },
    {
      icon: Award,
      title: "Trained Professionals",
      description: "Experienced cleaning staff with attention to detail"
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description: "Weekly, bi-weekly, or one-time cleaning services"
    },
    {
      icon: Users,
      title: "Insured & Bonded",
      description: "Fully insured team for your peace of mind"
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
              Professional Cleaning Services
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
                Our Cleaning Services
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                From regular house cleaning to specialized commercial services, we provide comprehensive cleaning solutions tailored to your needs.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {cleaningServices?.map((service, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-clentra-navy mb-4">Specialized Services:</h3>
                <div className="flex flex-wrap gap-3">
                  <Link href="/services/house-cleaning">
                    <Button variant="outline" size="sm" className="btn-secondary font-semibold">
                      <span className="font-semibold">House Cleaning</span>
                    </Button>
                  </Link>
                  <Link href="/services/office-cleaning">
                    <Button variant="outline" size="sm" className="btn-secondary font-semibold">
                      <span className="font-semibold">Office Cleaning</span>
                    </Button>
                  </Link>
                  <Link href="/services/deep-cleaning">
                    <Button variant="outline" size="sm" className="btn-secondary font-semibold">
                      <span className="font-semibold">Deep Cleaning</span>
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex gap-4">
                <Link href="/contact">
                  <Button className="btn-primary">
                    Book Now
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" className="btn-secondary font-semibold">
                    <span className="font-semibold">Learn More</span>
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
                <div className="text-sm text-gray-600">Client Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              Our Cleaning Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional cleaning services tailored to residential and commercial spaces
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "Glass Washing", 
                description: "Professional window and glass surface cleaning with streak-free results", 
                route: "/services/glass-washing",
                image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=400&h=300&q=80"
              },
              { 
                title: "Solar Panel Cleaning", 
                description: "Specialized cleaning to maintain maximum solar panel efficiency and performance", 
                route: "/services/solar-panel-cleaning",
                image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=400&h=300&q=80"
              },
              { 
                title: "Office Cleaning", 
                description: "Comprehensive commercial office and workspace cleaning solutions", 
                route: "/services/office-cleaning",
                image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=400&h=300&q=80"
              },
              { 
                title: "Disinfecting", 
                description: "Professional disinfection and sanitization for health and safety", 
                route: "/services/disinfecting",
                image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?auto=format&fit=crop&w=400&h=300&q=80"
              },
              { 
                title: "Housekeeping", 
                description: "Regular housekeeping and home maintenance services for busy families", 
                route: "/services/housekeeping",
                image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&h=300&q=80"
              },
              { 
                title: "School Cleaning", 
                description: "Specialized cleaning for educational facilities and learning environments", 
                route: "/services/school-cleaning",
                image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=400&h=300&q=80"
              },
              { 
                title: "Floor Cleaning", 
                description: "Expert floor cleaning and maintenance for all surface types and materials", 
                route: "/services/floor-cleaning",
                image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=400&h=300&q=80"
              },
              { 
                title: "Move-in / Move-out Cleaning", 
                description: "Deep cleaning services for seamless property transitions", 
                route: "/services/move-in-move-out-cleaning",
                image: "https://images.unsplash.com/photo-1503652601-557d5e24c52f?auto=format&fit=crop&w=400&h=300&q=80"
              },
              { 
                title: "Others on Request", 
                description: "Custom cleaning services tailored to your specific requirements", 
                route: "/services/cleaning-others",
                image: "https://images.unsplash.com/photo-1559548331-f9cb98001426?auto=format&fit=crop&w=400&h=300&q=80"
              }
            ].map((service, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-500 bg-white border-0 shadow-lg hover:-translate-y-2 overflow-hidden" data-testid={`card-service-${service.title.toLowerCase().replace(/[\s\/]/g, '-')}`}>
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <CardHeader className="pb-3 pt-6 px-6">
                  <CardTitle className="text-clentra-navy text-xl font-bold mb-3 group-hover:text-clentra-accent transition-colors">{service.title}</CardTitle>
                  <CardDescription className="text-gray-600 text-sm leading-relaxed line-clamp-3">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0 px-6 pb-6">
                  <Link href={service.route}>
                    <Button className="w-full bg-clentra-accent text-white hover:bg-clentra-navy font-semibold py-3 transition-colors duration-300 shadow-lg hover:shadow-xl" data-testid={`button-learn-more-${service.title.toLowerCase().replace(/[\s\/]/g, '-')}`}>
                      <ArrowRight className="mr-2 h-4 w-4" />
                      {t.learnMore}
                    </Button>
                  </Link>
                </CardContent>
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
              Why Choose Our Cleaning Services?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Reliable, professional, and eco-friendly cleaning solutions you can trust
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
            Ready for a Sparkling Clean Space?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Book your cleaning service today and experience the difference professional cleaning makes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="btn-primary px-8 py-3">
                Book Cleaning Service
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