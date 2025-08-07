import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Truck, Check, Star, ArrowRight, Shield, Clock, Users, Award, Package, Home } from "lucide-react";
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
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-orange-600 via-orange-700 to-red-800 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-repeat bg-center" style={{backgroundImage: "radial-gradient(circle, white 2px, transparent 2px)", backgroundSize: "60px 60px"}}></div>
        </div>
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
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-700 px-8 py-4">
                <Truck className="h-5 w-5 mr-2" />
                View Services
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
                {movingServices.map((service, index) => (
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
                  <Button variant="outline" className="border-clentra-navy text-clentra-navy hover:bg-clentra-navy hover:text-white">
                    Learn More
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

      {/* Service Types */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              Complete Moving Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From residential moves to commercial relocations, we handle every aspect of your move
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {serviceTypes.map((type, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative h-64">
                  <img
                    src={type.image}
                    alt={type.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-semibold text-white mb-2">{type.title}</h3>
                    <p className="text-white/90 text-sm">{type.description}</p>
                  </div>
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
                  <div className="bg-orange-500 p-4 rounded-full w-16 h-16 mx-auto mb-6 group-hover:scale-110 transition-transform">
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
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Our Moving Process
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Simple, organized, and stress-free moving process from start to finish
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", icon: Home, title: "Assessment", description: "Free in-home estimate and planning" },
              { step: "02", icon: Package, title: "Packing", description: "Professional packing and preparation" },
              { step: "03", icon: Truck, title: "Moving", description: "Safe transport to your new location" },
              { step: "04", icon: Check, title: "Setup", description: "Unpacking and furniture placement" }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="bg-white/20 backdrop-blur-sm p-6 rounded-xl">
                  <div className="text-3xl font-bold text-clentra-orange mb-4">{phase.step}</div>
                  <phase.icon className="h-12 w-12 text-white mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-3">{phase.title}</h3>
                  <p className="text-white/90">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              Transparent Moving Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              No hidden fees - get upfront pricing for your moving needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { 
                title: "Local Move", 
                price: "From €89/hour", 
                features: ["2-3 professional movers", "Moving truck included", "Basic packing materials", "Local moves only"] 
              },
              { 
                title: "Full Service", 
                price: "From €149/hour", 
                features: ["Complete packing service", "Furniture disassembly/assembly", "Loading & unloading", "Insurance included"], 
                popular: true 
              },
              { 
                title: "Long Distance", 
                price: "Custom Quote", 
                features: ["Cross-country moves", "Storage options", "Tracking service", "Dedicated coordinator"] 
              }
            ].map((plan, index) => (
              <Card key={index} className={`p-8 relative ${plan.popular ? 'ring-2 ring-clentra-orange' : ''}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-clentra-orange text-white">
                    Most Popular
                  </Badge>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-clentra-navy mb-2">{plan.title}</h3>
                  <div className="text-3xl font-bold text-clentra-accent">{plan.price}</div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-green-500" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button className="w-full bg-clentra-accent hover:bg-clentra-accent/90 text-white">
                    Get Quote
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-clentra-accent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Make Your Move?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Get a free moving quote today and let our professionals handle your relocation with care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-clentra-accent hover:bg-gray-100 px-8 py-3">
                Get Free Moving Quote
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-clentra-accent px-8 py-3">
              Call: {t.contactInfo.phone}
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}