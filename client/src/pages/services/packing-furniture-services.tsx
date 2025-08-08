import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, Check, Star, ArrowRight, Shield, Clock, Users, Award, Phone, Wrench, Sofa } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function PackingFurnitureServicesService() {
  const { t } = useLanguage();

  const packingServices = [
    "Professional packing",
    "Furniture disassembly",
    "Furniture reassembly",
    "Protective wrapping",
    "Fragile item care",
    "Custom crating",
    "Unpacking services",
    "Setup assistance"
  ];

  const serviceFeatures = [
    { icon: Package, title: "Expert Packing", description: "Professional packing techniques for maximum protection" },
    { icon: Wrench, title: "Disassembly/Assembly", description: "Careful furniture disassembly and reassembly" },
    { icon: Shield, title: "Protective Materials", description: "High-quality packing materials and protective wrapping" },
    { icon: Sofa, title: "Furniture Care", description: "Specialized handling for valuable furniture pieces" }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden text-white"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&h=1080&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-clentra-accent text-white px-4 py-2 text-sm font-semibold">
              Packing & Assembly
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Packing & Furniture Services
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Complete packing and furniture disassembly & reassembly services for safe, efficient moves
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-clentra-accent text-white hover:bg-clentra-accent/90 px-8 py-4 font-semibold" data-testid="button-get-quote">
                  <Package className="h-5 w-5 mr-2" />
                  Get Quote
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white hover:bg-white hover:text-clentra-navy bg-black text-white px-8 py-4 font-semibold" data-testid="button-call-now">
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
                Professional Packing & Furniture Services
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                Let our experts handle the packing and furniture assembly. We provide complete packing services and careful furniture disassembly/reassembly to ensure safe transport.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {packingServices.map((service, index) => (
                  <div key={index} className="flex items-center gap-3" data-testid={`packing-service-${index}`}>
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600298881974-6be191ceeda1?auto=format&fit=crop&w=800&h=600&q=80"
                alt="Professional packing services"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-clentra-light-gray">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              Why Choose Our Packing & Furniture Services?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expert techniques, quality materials, and careful handling for maximum protection of your belongings
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceFeatures.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow group" data-testid={`card-feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <CardContent className="p-8">
                  <div className="bg-clentra-accent p-4 rounded-full w-16 h-16 mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-clentra-navy mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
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
            Need Packing & Furniture Services?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Contact us today for professional packing and furniture disassembly/reassembly services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-clentra-accent text-white hover:bg-clentra-accent/90 px-8 py-3" data-testid="button-contact-us">
                {t.getQuote}
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-clentra-accent hover:bg-clentra-accent hover:text-white bg-black text-white px-8 py-3" data-testid="button-call-now-cta">
              Call Now: +31 20 123 4567
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}