import React from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Check, Star, ArrowRight, Shield, Clock, Users, Award, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function ConstructionService() {
  const { t } = useLanguage();

  const constructionServices = [
    "Kitchen Renovations",
    "Bathroom Remodeling",
    "Home Extensions",
    "Roofing & Repairs",
    "Flooring Installation",
    "Interior Painting",
    "Electrical Work",
    "Plumbing Services"
  ];

  const projectGallery = [
    {
      title: "Modern Kitchen Renovation",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Complete kitchen transformation with modern appliances"
    },
    {
      title: "Bathroom Remodel",
      image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Luxury bathroom renovation with premium fixtures"
    },
    {
      title: "Home Extension",
      image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Beautiful home extension adding extra living space"
    },
    {
      title: "Commercial Project",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Professional office renovation project"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "Licensed & Insured",
      description: "Fully licensed contractors with comprehensive insurance coverage"
    },
    {
      icon: Award,
      title: "Quality Guaranteed",
      description: "We stand behind our work with a satisfaction guarantee"
    },
    {
      icon: Clock,
      title: "On-Time Completion",
      description: "Projects completed on schedule and within budget"
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Skilled craftsmen with years of experience"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden text-white"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&h=1080&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 text-white border-white/30 mb-6">
              <Building2 className="h-4 w-4 mr-2" />
              {t.constructionService.hero.badge}
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              {t.constructionService.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              {t.constructionService.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="btn-primary px-8 py-4">
                  {t.constructionService.hero.getQuote}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="btn-secondary px-8 py-4 font-semibold">
                <Phone className="h-5 w-5 mr-2" />
                <span className="font-semibold">{t.constructionService.hero.callNow}</span>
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
                {t.constructionService.overview.title}
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                {t.constructionService.overview.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {t.constructionService.services?.map((service, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-clentra-navy mb-4">{t.constructionService.overview.specializedServices}</h3>
                <div className="flex flex-wrap gap-3">
                  <Link href="/services/kitchen-renovation">
                    <Button variant="outline" size="sm" className="btn-secondary font-semibold">
                      <span className="font-semibold">{t.constructionService.overview.kitchenRenovation}</span>
                    </Button>
                  </Link>
                  <Link href="/services/bathroom-remodel">
                    <Button variant="outline" size="sm" className="btn-secondary font-semibold">
                      <span className="font-semibold">{t.constructionService.overview.bathroomRemodel}</span>
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex gap-4">
                <Link href="/contact">
                  <Button className="btn-primary">
                    {t.constructionService.overview.getStarted}
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" className="btn-secondary font-semibold">
                    <span className="font-semibold">{t.constructionService.overview.learnMore}</span>
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&h=600&q=80"
                alt="Construction project"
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
              {t.aboutTitle}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.aboutDescription}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(t.constructionService.features).map(([key, feature], index) => {
              const icons = [Shield, Award, Clock, Users];
              const IconComponent = icons[index];
              return (
                <Card key={key} className="text-center hover:shadow-xl transition-shadow group">
                  <CardContent className="p-8">
                    <div className="bg-clentra-accent p-4 rounded-full w-16 h-16 mx-auto mb-6 group-hover:scale-110 transition-transform">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-clentra-navy mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-clentra-navy mb-6 tracking-tight">
              {t.servicesTitle || "Our Construction Services"}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {t.constructionService.overview.description}
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-clentra-accent to-clentra-navy mx-auto mt-6 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { 
                title: t.constructionService.serviceCards.constructionWorkHelpers.title, 
                description: t.constructionService.serviceCards.constructionWorkHelpers.description, 
                route: "/services/construction-work-helpers",
                image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=500&h=400&q=90",
                badge: t.constructionService.serviceCards.constructionWorkHelpers.badge,
                icon: "👷‍♂️"
              },
              { 
                title: t.constructionService.serviceCards.renovations.title, 
                description: t.constructionService.serviceCards.renovations.description, 
                route: "/services/renovations",
                image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=500&h=400&q=90",
                badge: t.constructionService.serviceCards.renovations.badge,
                icon: "🏠"
              },
              { 
                title: t.constructionService.serviceCards.bathroomRemodel.title, 
                description: t.constructionService.serviceCards.bathroomRemodel.description, 
                route: "/services/bathroom-remodel",
                image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=500&h=400&q=90",
                badge: t.constructionService.serviceCards.bathroomRemodel.badge,
                icon: "🛁"
              },
              { 
                title: t.constructionService.serviceCards.kitchenRenovation.title, 
                description: t.constructionService.serviceCards.kitchenRenovation.description, 
                route: "/services/kitchen-renovation",
                image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=500&h=400&q=90",
                badge: t.constructionService.serviceCards.kitchenRenovation.badge,
                icon: "🍳"
              },
              { 
                title: t.constructionService.serviceCards.painting.title, 
                description: t.constructionService.serviceCards.painting.description, 
                route: "/services/painting",
                image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=500&h=400&q=90",
                badge: t.constructionService.serviceCards.painting.badge,
                icon: "🎨"
              },
              { 
                title: t.constructionService.serviceCards.tiling.title, 
                description: t.constructionService.serviceCards.tiling.description, 
                route: "/services/tiling",
                image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=500&h=400&q=90",
                badge: t.constructionService.serviceCards.tiling.badge,
                icon: "🔳"
              },
              { 
                title: t.constructionService.serviceCards.othersOnRequest.title, 
                description: t.constructionService.serviceCards.othersOnRequest.description, 
                route: "/services/construction-others",
                image: "https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&w=500&h=400&q=90",
                badge: t.constructionService.serviceCards.othersOnRequest.badge,
                icon: "🔧"
              }
            ].map((service, index) => (
              <Card key={index} className="group relative bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 overflow-hidden rounded-3xl" data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
                {/* Gradient Border Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-clentra-accent/20 via-transparent to-clentra-navy/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>

                {/* Image Container */}
                <div className="relative aspect-[5/4] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                  {/* Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-clentra-navy px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                      {service.badge}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-xl">{service.icon}</span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-clentra-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-clentra-navy mb-4 group-hover:text-clentra-accent transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                    {service.description}
                  </p>

                  {/* Stats or Features */}
                  <div className="flex items-center gap-4 mb-6 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>4.9</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{t.constructionService.features.onTime.title}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Shield className="w-4 h-4" />
                      <span>{t.constructionService.features.licensed.title}</span>
                    </div>
                  </div>

                  {/* Button */}
                  <Link href={service.route}>
                    <Button className="w-full bg-gradient-to-r from-clentra-accent to-clentra-navy text-white hover:from-clentra-navy hover:to-clentra-accent font-semibold py-4 rounded-2xl transition-all duration-500 shadow-lg hover:shadow-xl group-hover:scale-105" data-testid={`button-learn-more-${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <span className="flex items-center justify-center gap-2">
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                        {t.learnMore}
                      </span>
                    </Button>
                  </Link>
                </div>

                {/* Floating Elements */}
                <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-gradient-to-br from-clentra-accent/10 to-clentra-navy/10 rounded-full opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"></div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-clentra-light-gray">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.constructionService.process.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.constructionService.process.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: t.constructionService.process.steps.consultation.step, title: t.constructionService.process.steps.consultation.title, description: t.constructionService.process.steps.consultation.description },
              { step: t.constructionService.process.steps.planning.step, title: t.constructionService.process.steps.planning.title, description: t.constructionService.process.steps.planning.description },
              { step: t.constructionService.process.steps.construction.step, title: t.constructionService.process.steps.construction.title, description: t.constructionService.process.steps.construction.description },
              { step: t.constructionService.process.steps.completion.step, title: t.constructionService.process.steps.completion.title, description: t.constructionService.process.steps.completion.description }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <Card className="p-6 hover:shadow-xl transition-shadow">
                  <div className="text-3xl font-bold text-clentra-accent mb-4">{phase.step}</div>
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
            {t.constructionService.cta.title}
          </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              {t.constructionService.cta.description}
            </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-clentra-accent text-white hover:bg-clentra-accent/90 px-8 py-3">
                {t.constructionService.cta.getQuote}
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