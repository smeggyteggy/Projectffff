import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, Check, Star, ArrowRight, Shield, Clock, Users, Award, Phone, Scissors, Droplets } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function GardenMaintenanceService() {
  const { t } = useLanguage();

  const maintenanceServices = [
    "Lawn mowing",
    "Hedge trimming",
    "Pruning services",
    "Weeding & cleanup",
    "Seasonal maintenance",
    "Irrigation management",
    "Fertilization",
    "Plant care"
  ];

  const serviceFeatures = [
    { icon: Leaf, title: "Regular Care", description: "Consistent maintenance to keep your garden thriving" },
    { icon: Scissors, title: "Expert Pruning", description: "Professional pruning and trimming techniques" },
    { icon: Droplets, title: "Irrigation Support", description: "Proper watering and irrigation management" },
    { icon: Clock, title: "Seasonal Service", description: "Year-round maintenance adapted to seasons" }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden text-white"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1920&h=1080&q=90)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-clentra-accent text-white px-4 py-2 text-sm font-semibold">
              {t.gardenMaintenanceService?.hero?.badge || "Garden Care"}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t.gardenMaintenanceService?.hero?.title || "Garden Maintenance"}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              {t.gardenMaintenanceService?.hero?.subtitle || t.landscapingService?.overview?.description || "Regular maintenance to keep your garden beautiful and healthy throughout all seasons"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-clentra-accent text-white hover:bg-clentra-accent/90 px-8 py-4 font-semibold" data-testid="button-get-quote">
                  <Leaf className="h-5 w-5 mr-2" />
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
                {t.gardenMaintenanceService?.overview?.title || "Professional Garden Maintenance"}
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                {t.gardenMaintenanceService?.overview?.description || "Keep your garden beautiful year-round with our comprehensive maintenance services. We provide regular care to ensure your outdoor space thrives in every season."}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {maintenanceServices.map((service, index) => (
                  <div key={index} className="flex items-center gap-3" data-testid={`maintenance-service-${index}`}>
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&h=600&q=80"
                alt="Garden maintenance"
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
              {t.homePage?.whyChoose?.title || "Why Choose Our Garden Maintenance Services?"}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.features?.excellence?.description || "Expert care, regular service, and seasonal expertise to keep your garden thriving year-round"}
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
            {t.servicesPage?.cta?.title || t.readyToStart || "Ready for a Beautiful Garden?"}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t.servicesPage?.cta?.description || t.contactForQuote || "Contact us today for regular garden maintenance services to keep your outdoor space thriving."}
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