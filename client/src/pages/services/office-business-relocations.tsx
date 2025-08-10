import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Check, Star, ArrowRight, Shield, Clock, Users, Award, Phone, Truck, Settings } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function OfficeBusinessRelocationsService() {
  const { t } = useLanguage();

  const businessServices = [
    "Office relocations",
    "Commercial moves",
    "IT equipment transport",
    "Furniture disassembly",
    "Weekend moves",
    "Minimal downtime",
    "Secure transport",
    "Setup assistance"
  ];

  const serviceFeatures = [
    { icon: Building2, title: "Business Expertise", description: "Specialized experience with commercial relocations" },
    { icon: Settings, title: "IT Equipment Care", description: "Safe handling of sensitive technology and equipment" },
    { icon: Shield, title: "Secure Transport", description: "Protected transport for valuable business assets" },
    { icon: Clock, title: "Minimal Downtime", description: "Efficient moves to reduce business interruption" }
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
            <Badge className="mb-6 bg-clentra-accent text-white px-4 py-2 text-sm font-semibold">
              {t.officeBusinessRelocationsService?.hero?.badge || "Commercial Moving"}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t.officeBusinessRelocationsService?.hero?.title || "Office & Business Relocations"}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              {t.officeBusinessRelocationsService?.hero?.subtitle || "Commercial relocation services with minimal downtime and professional handling of business assets"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-clentra-accent text-white hover:bg-clentra-accent/90 px-8 py-4 font-semibold" data-testid="button-get-quote">
                  <Building2 className="h-5 w-5 mr-2" />
                  {t.getQuote}
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="btn-secondary px-8 py-4 font-semibold" data-testid="button-call-now">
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
                {t.officeBusinessRelocationsService?.overview?.title || "Professional Business Relocations"}
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                {t.officeBusinessRelocationsService?.overview?.description || "Keep your business moving with our specialized commercial relocation services. We understand the importance of minimal downtime and secure handling of business assets."}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {businessServices.map((service, index) => (
                  <div key={index} className="flex items-center gap-3" data-testid={`business-service-${index}`}>
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&h=600&q=80"
                alt="Office relocation"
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
              {t.homePage?.whyChoose?.title || "Why Choose Our Business Relocation Services?"}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.features?.excellence?.description || "Commercial expertise, secure handling, and efficient planning to minimize business disruption"}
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
            {t.officeBusinessRelocationsService?.cta?.title || t.readyToStart || "Planning a Business Move?"}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t.officeBusinessRelocationsService?.cta?.description || t.contactForQuote || "Contact us today for professional business relocation services that minimize downtime and protect your assets."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-clentra-accent text-white hover:bg-clentra-accent/90 px-8 py-3" data-testid="button-contact-us">
                {t.getQuote}
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="btn-secondary px-8 py-3" data-testid="button-call-now-cta">
              {t.urgentService?.callNow}: {t.contactInfo?.phone}
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}