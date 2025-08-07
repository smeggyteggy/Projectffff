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
  const { t } = useLanguage();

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
      <section className="relative pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&h=1080&q=80)',
          }}
        ></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 text-white border-white/30 mb-6">
              <Truck className="h-4 w-4 mr-2" />
              Professional Moving Services
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              {t.moving.title}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Stress-free moving services across the Netherlands. Professional, reliable, and affordable relocation solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-clentra-orange hover:bg-clentra-orange/90 text-white px-8 py-4">
                  Get Moving Quote
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-700 px-8 py-4 font-semibold">
                <Phone className="h-5 w-5 mr-2 text-white" />
                <span className="text-white font-semibold">Call Now</span>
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
                Our Moving Services
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                Whether you're moving across town or across the country, our professional team ensures your belongings arrive safely and on time.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {movingServices?.map((service, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <Link href="/contact">
                  <Button className="bg-clentra-accent hover:bg-clentra-accent/90 text-white">
                    Get Quote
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
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&h=600&q=80"
                alt="Professional moving service"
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
            <h2 className="text-3xl font-bold text-clentra-navy mb-4">
              Our Moving Services
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Comprehensive moving solutions for all your relocation needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Local Residential Moves", description: "Professional local home moving services", route: "/services/local-residential-moves" },
              { title: "Office / Business Relocations", description: "Commercial relocation with minimal downtime", route: "/services/office-business-relocations" },
              { title: "Student Moves", description: "Affordable moving services for students", route: "/services/student-moves" },
              { title: "Senior Relocation / Assisted Moves", description: "Specialized moving assistance for seniors", route: "/services/senior-relocation-assisted-moves" },
              { title: "Packing, Furniture Disassembly & Reassembly", description: "Complete packing and furniture services", route: "/services/packing-furniture-services" }
            ].map((service, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300" data-testid={`card-service-${service.title.toLowerCase().replace(/[\s\/&]/g, '-')}`}>
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img
                    src={`https://images.unsplash.com/photo-${[
                      '1558618885-fbd51aa2ecb1',
                      '1521791136064-9d62738b637a',
                      '1541888946425-d81bb19240f5',
                      '1527515637462-cff94eecc1ac',
                      '1581578731548-c64695cc6952'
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
                    <Button className="w-full bg-clentra-accent text-white hover:bg-clentra-accent/90" data-testid={`button-learn-more-${service.title.toLowerCase().replace(/[\s\/&]/g, '-')}`}>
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
              Why Choose Our Moving Services?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional, reliable, and stress-free moving experience you can trust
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

      {/* Moving Process */}
      <section className="py-20 bg-clentra-light-gray">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.movingProcess || "Our Moving Process"}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.movingProcessDesc || "Simple, organized, and stress-free moving process from start to finish"}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", icon: Home, title: t.assessment || "Assessment", description: t.assessmentDesc || "Free in-home estimate and planning" },
              { step: "02", icon: Package, title: t.packing || "Packing", description: t.packingDesc || "Professional packing and preparation" },
              { step: "03", icon: Truck, title: "Moving", description: t.movingDesc || "Safe transport to your new location" },
              { step: "04", icon: Check, title: t.setup || "Setup", description: t.setupDesc || "Unpacking and furniture placement" }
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
            {t.readyToMove || "Ready to Make Your Move?"}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t.movingQuoteDesc || "Get a free moving quote today and let our professionals handle your relocation with care."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-clentra-accent text-white hover:bg-clentra-accent/90 px-8 py-3">
                {t.freeMovingQuote || "Get Free Moving Quote"}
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