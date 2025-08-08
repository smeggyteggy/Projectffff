import { useLanguage } from "@/hooks/useLanguage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle, 
  Calendar, 
  Shield, 
  Clock, 
  Phone,
  Mail,
  Star
} from "lucide-react";

export default function HouseCleaningService() {
  const { t } = useLanguage();

  const qualityFeatures = [
    {
      icon: CheckCircle,
      title: t.houseCleaningService.features.thorough.title,
      description: t.houseCleaningService.features.thorough.description
    },
    {
      icon: Calendar,
      title: t.houseCleaningService.features.flexible.title, 
      description: t.houseCleaningService.features.flexible.description
    },
    {
      icon: Shield,
      title: t.houseCleaningService.features.trusted.title,
      description: t.houseCleaningService.features.trusted.description
    },
    {
      icon: Clock,
      title: t.houseCleaningService.features.supplies.title,
      description: t.houseCleaningService.features.supplies.description
    }
  ];

  const handleGetQuote = () => {
    window.location.href = '/contact';
  };

  const handleCallNow = () => {
    window.location.href = '/contact';
  };

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden text-white"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1920&h=1080&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-clentra-accent text-white px-4 py-2 text-sm font-semibold">
              {t.houseCleaningService.hero.badge}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t.houseCleaningService.hero.title}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              {t.houseCleaningService.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-clentra-accent hover:bg-clentra-accent/90 text-white px-8 py-4" onClick={handleGetQuote}>
                <Mail className="h-5 w-5 mr-2" />
                {t.houseCleaningService.hero.getQuote}
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-clentra-navy px-8 py-4" onClick={handleCallNow}>
                <Phone className="h-5 w-5 mr-2" />
                {t.houseCleaningService.hero.callNow}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-clentra-navy mb-6">
                {t.houseCleaningService.overview.title}
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                {t.houseCleaningService.overview.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {t.houseCleaningService.services.map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <CheckCircle className="h-8 w-8 text-clentra-accent mx-auto mb-3" />
                    <h3 className="font-semibold text-clentra-navy">{service}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quality Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.qualityFeatures}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              What sets our house cleaning services apart from the competition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {qualityFeatures.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-clentra-accent p-3 rounded-full w-16 h-16 mx-auto mb-4">
                    <feature.icon className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-clentra-navy mb-3">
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

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.houseCleaningService.process.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.houseCleaningService.process.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-clentra-navy text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              {t.houseCleaningService.cta.title}
            </h2>
            <p className="text-xl mb-8 text-white/90">
              {t.houseCleaningService.cta.description}
            </p>
            <Button size="lg" className="bg-clentra-accent hover:bg-clentra-accent/90 text-white px-8 py-4" onClick={handleGetQuote}>
              <Mail className="h-5 w-5 mr-2" />
              {t.houseCleaningService.cta.getQuote}
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}