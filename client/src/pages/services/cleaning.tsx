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
      <section className="relative pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1920&h=1080&q=80)',
          }}
        ></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 text-white border-white/30 mb-6">
              <Sparkles className="h-4 w-4 mr-2" />
              Professional Cleaning Services
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              {typeof t.cleaning.title === 'string' ? t.cleaning.title : 'Cleaning Services'}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Professional cleaning services for homes and businesses across the Netherlands. Reliable, thorough, and eco-friendly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-clentra-accent hover:bg-clentra-accent/90 text-white px-8 py-4">
                  {t.getQuote}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white hover:bg-white hover:text-clentra-navy bg-black text-white px-8 py-4 font-semibold">
                <Sparkles className="h-5 w-5 mr-2 text-white" />
                <span className="text-white font-semibold">View Services</span>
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
                    <Button variant="outline" size="sm" className="border-clentra-navy text-clentra-navy hover:bg-clentra-navy hover:text-white font-semibold">
                      <span className="text-clentra-navy font-semibold">House Cleaning</span>
                    </Button>
                  </Link>
                  <Link href="/services/office-cleaning">
                    <Button variant="outline" size="sm" className="border-clentra-navy text-clentra-navy hover:bg-clentra-navy hover:text-white font-semibold">
                      <span className="text-clentra-navy font-semibold">Office Cleaning</span>
                    </Button>
                  </Link>
                  <Link href="/services/deep-cleaning">
                    <Button variant="outline" size="sm" className="border-clentra-navy text-clentra-navy hover:bg-clentra-navy hover:text-white font-semibold">
                      <span className="text-clentra-navy font-semibold">Deep Cleaning</span>
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex gap-4">
                <Link href="/contact">
                  <Button className="bg-clentra-accent hover:bg-clentra-accent/90 text-white">
                    Book Now
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" className="border-clentra-navy text-clentra-navy hover:bg-clentra-navy hover:text-white font-semibold">
                    <span className="text-clentra-navy font-semibold">Learn More</span>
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
              { title: "Glass Washing", description: "Professional window and glass surface cleaning", route: "/services/glass-washing" },
              { title: "Solar Panel Cleaning", description: "Specialized cleaning to maintain solar panel efficiency", route: "/services/solar-panel-cleaning" },
              { title: "Office Cleaning", description: "Comprehensive office and workspace cleaning", route: "/services/office-cleaning" },
              { title: "Disinfecting", description: "Professional disinfection and sanitization services", route: "/services/disinfecting" },
              { title: "Housekeeping", description: "Regular housekeeping and maintenance services", route: "/services/housekeeping" },
              { title: "School Cleaning", description: "Specialized cleaning for educational facilities", route: "/services/school-cleaning" },
              { title: "Floor Cleaning", description: "Expert floor cleaning for all surface types", route: "/services/floor-cleaning" },
              { title: "Move-in / Move-out Cleaning", description: "Deep cleaning for property transitions", route: "/services/move-in-move-out-cleaning" },
              { title: "Others on Request", description: "Custom cleaning services tailored to your needs", route: "/services/cleaning-others" }
            ].map((service, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300" data-testid={`card-service-${service.title.toLowerCase().replace(/[\s\/]/g, '-')}`}>
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img
                    src={`https://images.unsplash.com/photo-${[
                      '1581578731548-c64695cc6952',
                      '1527515637462-cff94eecc1ac',
                      '1558618047-3c8c76ca7d13',
                      '1584464491033-06628f3a6b7b',
                      '1516975080664-ed2fc6a32937',
                      '1504307651254-35680f356dfd',
                      '1581091226825-a6a2a5aee158',
                      '1503652601-557d5e24c52f',
                      '1559548331-f9cb98001426'
                    ][index]}?auto=format&fit=crop&w=400&h=300&q=80`}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-clentra-navy">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={service.route}>
                    <Button className="w-full bg-clentra-accent text-white hover:bg-clentra-accent/90" data-testid={`button-learn-more-${service.title.toLowerCase().replace(/[\s\/]/g, '-')}`}>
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
              <Button size="lg" className="bg-clentra-accent text-white hover:bg-clentra-accent/90 px-8 py-3">
                Book Cleaning Service
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-clentra-accent hover:bg-clentra-accent hover:text-white bg-black text-white px-8 py-3">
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