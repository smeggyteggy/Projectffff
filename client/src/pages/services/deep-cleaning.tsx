
import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Check, Star, ArrowRight, Shield, Clock, Users, Award, Phone, Brush, Zap } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function DeepCleaningService() {
  const { t } = useLanguage();

  const processSteps = [
    {
      icon: Users,
      title: "Assessment",
      description: "Thorough evaluation of cleaning needs"
    },
    {
      icon: Brush,
      title: "Deep Clean",
      description: "Intensive cleaning of every surface"
    },
    {
      icon: Zap,
      title: "Sanitization", 
      description: "Complete sanitization and disinfection"
    },
    {
      icon: Shield,
      title: "Quality Check",
      description: "Final inspection and quality assurance"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden text-white"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1584622781564-1d987ba011c1?auto=format&fit=crop&w=1920&h=1080&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-clentra-accent text-white px-4 py-2 text-sm font-semibold">
              {t.deepCleaningService.hero.badge}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t.deepCleaningService.hero.title}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              {t.deepCleaningService.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-clentra-accent hover:bg-clentra-accent/90 text-white px-8 py-4">
                  <Sparkles className="h-5 w-5 mr-2" />
                  {t.deepCleaningService.hero.getQuote}
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-clentra-navy px-8 py-4">
                <Phone className="h-5 w-5 mr-2" />
                {t.deepCleaningService.hero.callNow}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-clentra-navy mb-6">
                {t.deepCleaningService.overview.title}
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {t.deepCleaningService.overview.description}
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {t.deepCleaningService.services.map((service, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&h=400&q=80"
                alt="Deep Cleaning Service"
                className="rounded-lg shadow-xl w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-clentra-accent text-white p-6 rounded-lg shadow-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="h-5 w-5 fill-current" />
                  <span className="font-bold">4.9/5</span>
                </div>
                <p className="text-sm">Customer Rating</p>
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
              Why Choose Our Deep Cleaning
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional deep cleaning services that go beyond the surface
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Sparkles,
                title: t.deepCleaningService.features.comprehensive.title,
                description: t.deepCleaningService.features.comprehensive.description
              },
              {
                icon: Check,
                title: t.deepCleaningService.features.detailed.title,
                description: t.deepCleaningService.features.detailed.description
              },
              {
                icon: Award,
                title: t.deepCleaningService.features.equipment.title,
                description: t.deepCleaningService.features.equipment.description
              },
              {
                icon: Shield,
                title: t.deepCleaningService.features.satisfaction.title,
                description: t.deepCleaningService.features.satisfaction.description
              }
            ].map((feature, index) => (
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

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.deepCleaningService.process.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.deepCleaningService.process.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-clentra-navy p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                  <step.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-lg font-bold text-clentra-navy mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-clentra-navy">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {t.deepCleaningService.cta.title}
            </h2>
            <p className="text-xl text-white/90 mb-8">
              {t.deepCleaningService.cta.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-clentra-accent hover:bg-clentra-accent/90 text-white px-8 py-4">
                  <Sparkles className="h-5 w-5 mr-2" />
                  {t.deepCleaningService.cta.getQuote}
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-clentra-navy px-8 py-4">
                <Phone className="h-5 w-5 mr-2" />
                {t.contactInfo.phone}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
