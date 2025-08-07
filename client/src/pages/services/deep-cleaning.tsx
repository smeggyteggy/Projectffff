import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Check, Star, ArrowRight, Shield, Clock, Users, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function DeepCleaningService() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Shield,
      title: "Comprehensive Coverage",
      description: "Every corner, surface, and detail thoroughly cleaned"
    },
    {
      icon: Clock,
      title: "Detailed Process",
      description: "4-6 hour deep cleaning sessions for maximum results"
    },
    {
      icon: Users,
      title: "Specialized Team",
      description: "Trained professionals with deep cleaning expertise"
    },
    {
      icon: Sparkles,
      title: "Premium Products",
      description: "Professional-grade cleaning equipment and solutions"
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
            backgroundImage: 'url(https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=1920&h=1080&q=80)',
          }}
        ></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 text-white border-white/30 mb-6">
              <Sparkles className="h-4 w-4 mr-2" />
              Deep Cleaning Services
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Professional Deep Cleaning
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Intensive, detailed cleaning service that reaches every corner of your space for a completely refreshed environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-clentra-accent hover:bg-clentra-accent/90 text-white px-8 py-4 font-semibold">
                  <span className="text-white font-semibold">Book Deep Cleaning</span>
                  <ArrowRight className="h-5 w-5 ml-2 text-white" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white hover:bg-white hover:text-clentra-navy bg-black text-white px-8 py-4 font-semibold">
                <Phone className="h-5 w-5 mr-2 text-white" />
                <span className="text-white font-semibold">Call Now</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-clentra-navy mb-6">
                Complete Deep Cleaning Service
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                Our deep cleaning service goes beyond regular maintenance to provide intensive cleaning of every surface, appliance, and hidden area.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Inside appliance cleaning",
                  "Baseboards & trim",
                  "Light fixtures & fans",
                  "Cabinet interiors",
                  "Behind furniture cleaning",
                  "Grout & tile deep clean",
                  "Vent & duct cleaning",
                  "Move-in/out cleaning"
                ].map((service, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <Link href="/contact">
                  <Button className="bg-clentra-accent hover:bg-clentra-accent/90 text-white font-semibold">
                    <span className="text-white font-semibold">Schedule Deep Clean</span>
                  </Button>
                </Link>
                <Link href="/services/cleaning">
                  <Button variant="outline" className="border-clentra-navy text-clentra-navy hover:bg-clentra-navy hover:text-white font-semibold">
                    <span className="text-clentra-navy font-semibold">Back to Cleaning</span>
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&h=600&q=80"
                alt="Professional deep cleaning"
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

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              Why Choose Our Deep Cleaning?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Thorough, professional deep cleaning that transforms your space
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

      <Footer />
      <ScrollToTop />
    </div>
  );
}