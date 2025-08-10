import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flower, Check, Star, ArrowRight, Shield, Clock, Users, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function GardenDesignService() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Shield,
      title: "Custom Design",
      description: "Personalized garden designs tailored to your space and preferences"
    },
    {
      icon: Clock,
      title: "Seasonal Planning",
      description: "Year-round garden planning for continuous beauty"
    },
    {
      icon: Users,
      title: "Expert Installation",
      description: "Professional landscaping team with years of experience"
    },
    {
      icon: Flower,
      title: "Plant Selection",
      description: "Carefully chosen plants suited to Dutch climate conditions"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden text-white"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1920&h=1080&q=90)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 text-white border-white/30 mb-6">
              <Flower className="h-4 w-4 mr-2" />
              {t.gardenDesignService?.hero?.badge || t.landscapingService?.hero?.badge || "Garden Design"}
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              {t.gardenDesignService?.hero?.title || "Custom Garden Design"}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              {t.gardenDesignService?.hero?.subtitle || t.landscapingService?.overview?.description || "Transform your outdoor space with custom garden design featuring beautiful plants, pathways, and landscape elements."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="btn-primary px-8 py-4 font-semibold">
                  <span className="font-semibold">{t.gardenDesignService?.hero?.getQuote || t.commonButtons?.requestQuote || t.getQuote}</span>
                  <ArrowRight className="h-5 w-5 ml-2 text-white" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="btn-secondary px-8 py-4 font-semibold">
                <Phone className="h-5 w-5 mr-2" />
                <span className="font-semibold">{t.commonButtons?.callNow || "Call Now"}</span>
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
                {t.gardenDesignService?.overview?.title || "Professional Garden Design"}
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                {t.gardenDesignService?.overview?.description || "Our garden design service creates beautiful, functional outdoor spaces with carefully selected plants, hardscaping, and landscape features."}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Custom design consultation",
                  "Plant selection & placement",
                  "Hardscape design",
                  "Pathway installation",
                  "Garden lighting",
                  "Irrigation planning",
                  "Maintenance planning",
                  "Seasonal care guidance"
                ].map((service, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <Link href="/contact">
                  <Button className="btn-primary font-semibold">
                   <span className="font-semibold">{t.commonButtons?.getStarted || "Start Design"}</span>
                  </Button>
                </Link>
                <Link href="/services/landscaping">
                  <Button variant="outline" className="btn-secondary font-semibold">
                    <span className="font-semibold">{t.commonButtons?.viewServices || "Back to Landscaping"}</span>
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&h=600&q=80"
                alt="Professional garden design"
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

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.homePage?.whyChoose?.title || "Why Choose Our Garden Design?"}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.features?.excellence?.description || "Professional garden design with beautiful plants and expert installation"}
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