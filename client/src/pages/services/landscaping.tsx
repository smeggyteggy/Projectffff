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

  const landscapingServices = [
    "Garden Design & Planning",
    "Lawn Installation & Care",
    "Tree & Shrub Planting",
    "Irrigation Systems",
    "Outdoor Lighting",
    "Hardscaping & Patios",
    "Seasonal Maintenance",
    "Commercial Landscaping"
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
      title: "Sustainable Design",
      description: "Eco-friendly landscaping with native and drought-resistant plants"
    },
    {
      icon: Award,
      title: "Expert Knowledge",
      description: "Certified landscapers with horticultural expertise"
    },
    {
      icon: Clock,
      title: "Year-Round Service",
      description: "Seasonal maintenance and care programs available"
    },
    {
      icon: Users,
      title: "Custom Solutions",
      description: "Tailored designs to match your style and budget"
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
              Professional Landscaping Services
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              {typeof t.landscaping.title === 'string' ? t.landscaping.title : 'Landscaping Services'}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Transform your outdoor space with our professional landscaping and garden design services throughout the Netherlands.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="btn-primary px-8 py-4">
                  Get Free Consultation
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="btn-secondary px-8 py-4 font-semibold">
                <Phone className="h-5 w-5 mr-2" />
                <span className="font-semibold">Call Now</span>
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
                Our Landscaping Services
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                From concept to completion, we create beautiful outdoor spaces that enhance your property value and provide years of enjoyment.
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
                <h3 className="text-lg font-semibold text-clentra-navy mb-4">Specialized Services:</h3>
                <div className="flex flex-wrap gap-3">
                  <Link href="/services/garden-design">
                    <Button variant="outline" size="sm" className="btn-secondary font-semibold">
                      <span className="font-semibold">Garden Design</span>
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex gap-4">
                <Link href="/contact">
                  <Button className="btn-primary">
                    Get Started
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
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&h=600&q=80"
                alt="Beautiful landscaping project"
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
              Our Landscaping Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expert landscaping and garden maintenance services to transform your outdoor space
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "Garden Design", 
                description: "Custom garden design and planning services for beautiful outdoor spaces", 
                route: "/services/garden-design",
                image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=400&h=300&q=80"
              },
              { 
                title: "Garden Maintenance", 
                description: "Regular maintenance and care to keep your garden thriving year-round", 
                route: "/services/garden-maintenance",
                image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=400&h=300&q=80"
              },
              { 
                title: "Others on Request", 
                description: "Custom landscaping services tailored to your specific needs and vision", 
                route: "/services/landscaping-others",
                image: "https://images.unsplash.com/photo-1588417792896-7b3d90ca8e3b?auto=format&fit=crop&w=400&h=300&q=80"
              }
            ].map((service, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-500 bg-white border-0 shadow-lg hover:-translate-y-2 overflow-hidden" data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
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
                    <Button className="w-full bg-clentra-accent text-white hover:bg-clentra-navy font-semibold py-3 transition-colors duration-300 shadow-lg hover:shadow-xl" data-testid={`button-learn-more-${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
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
              Why Choose Our Landscaping Services?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional design, quality plants, and sustainable practices for lasting beauty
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
              { season: t.spring || "Spring", tasks: [t.gardenCleanup || "Garden cleanup", t.plantingPrep || "Planting prep", t.fertilization || "Fertilization"], icon: "🌱" },
              { season: t.summer || "Summer", tasks: [t.irrigationSetup || "Irrigation setup", t.lawnCare || "Lawn care", t.pestControl || "Pest control"], icon: "☀️" },
              { season: t.fall || "Fall", tasks: [t.leafRemoval || "Leaf removal", t.plantProtection || "Plant protection", t.winterPrep || "Winter preparation"], icon: "🍂" },
              { season: t.winter || "Winter", tasks: [t.treeCare || "Tree care", t.gardenPlanning || "Garden planning", t.hardscapeMaintenance || "Hardscape maintenance"], icon: "❄️" }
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
            {t.transformOutdoorSpace || "Ready to Transform Your Outdoor Space?"}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t.landscapingConsultation || "Contact us today for a free consultation and bring your landscaping vision to life."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-clentra-accent text-white hover:bg-clentra-accent/90 px-8 py-3">
                {t.freeConsultation || "Get Free Consultation"}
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