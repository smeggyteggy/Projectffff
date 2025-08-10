import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Award, Shield, Clock, Star, CheckCircle, Target, Heart } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function About() {
  const { t } = useLanguage();

  const values = [
    {
      icon: Award,
      title: t.aboutPage.values.excellence.title,
      description: t.aboutPage.values.excellence.description,
      color: "bg-blue-500"
    },
    {
      icon: Shield,
      title: t.aboutPage.values.reliability.title,
      description: t.aboutPage.values.reliability.description,
      color: "bg-green-500"
    },
    {
      icon: Heart,
      title: t.aboutPage.values.customer.title,
      description: t.aboutPage.values.customer.description,
      color: "bg-red-500"
    },
    {
      icon: Target,
      title: t.aboutPage.values.innovation.title,
      description: t.aboutPage.values.innovation.description,
      color: "bg-purple-500"
    }
  ];

  const team = [
    {
      name: "Jan van der Berg",
      role: t.aboutPage.team.founder.role,
      description: t.aboutPage.team.founder.description,
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=400&q=80"
    },
    {
      name: "Maria Jansen",
      role: t.aboutPage.team.operations.role,
      description: t.aboutPage.team.operations.description,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=400&h=400&q=80"
    },
    {
      name: "Pieter de Vries",
      role: t.aboutPage.team.construction.role,
      description: t.aboutPage.team.construction.description,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=400&q=80"
    }
  ];

  const achievements = [
    { number: "500+", label: t.stats.projects },
    { number: "200+", label: t.stats.clients },
    { number: "5+", label: t.stats.years },
    { number: "99%", label: t.aboutPage.achievements.satisfaction }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-20 bg-clentra-navy overflow-hidden">
        <div className="absolute inset-0 hero-glass-bg"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              {t.aboutPage.title}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              {t.aboutPage.subtitle}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-4 py-2">
                <Award className="h-4 w-4 mr-2 text-white" />
                {t.aboutPage.badges.certified}
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-4 py-2">
                <Shield className="h-4 w-4 mr-2 text-white" />
                {t.aboutPage.badges.insured}
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 px-4 py-2">
                <Star className="h-4 w-4 mr-2 text-white" />
                {t.aboutPage.badges.rated}
              </Badge>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-clentra-navy mb-6">
                {t.aboutPage.story.title}
              </h2>
              <div className="space-y-4 text-lg text-gray-700">
                <p>{t.aboutPage.story.paragraph1}</p>
                <p>{t.aboutPage.story.paragraph2}</p>
                <p>{t.aboutPage.story.paragraph3}</p>
              </div>
              <div className="mt-8">
                <Link href="/contact">
                  <Button size="lg" className="bg-clentra-accent hover:bg-clentra-accent/90 text-white">
                    {t.aboutPage.story.cta}
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&h=600&q=80"
                alt="Clentra team at work"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl">
                <div className="text-center">
                  <div className="text-3xl font-bold text-clentra-navy">5+</div>
                  <div className="text-sm text-gray-600">{t.aboutPage.experience}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-clentra-light-gray to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.aboutPage.achievements.title}
            </h2>
            <p className="text-xl text-gray-600">
              {t.aboutPage.achievements.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-4xl lg:text-5xl font-bold text-clentra-accent mb-2">
                    {achievement.number}
                  </div>
                  <div className="text-gray-700 font-medium">
                    {achievement.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.aboutPage.values.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.aboutPage.values.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow group">
                <CardContent className="p-8">
                  <div className={`${value.color} p-4 rounded-full w-16 h-16 mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-clentra-navy mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.aboutPage?.whyChoose?.title || "Why Choose Clentra B.V.?"}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.aboutPage?.whyChoose?.subtitle || "We are your trusted partner for comprehensive multiservice solutions across the Netherlands"}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="bg-clentra-accent p-4 rounded-full w-16 h-16 mx-auto mb-6">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-clentra-navy mb-3">
                  {t.aboutPage?.whyChoose?.licensed?.title || "Licensed & Insured"}
                </h3>
                <p className="text-gray-600">
                  {t.aboutPage?.whyChoose?.licensed?.description || "Fully licensed contractor with comprehensive insurance coverage for complete peace of mind"}
                </p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="bg-clentra-orange p-4 rounded-full w-16 h-16 mx-auto mb-6">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-clentra-navy mb-3">
                  {t.aboutPage?.whyChoose?.expertTeam?.title || "Expert Team"}
                </h3>
                <p className="text-gray-600">
                  {t.aboutPage?.whyChoose?.expertTeam?.description || "Skilled professionals with years of experience in construction, cleaning, landscaping, and moving services"}
                </p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="bg-green-500 p-4 rounded-full w-16 h-16 mx-auto mb-6">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-clentra-navy mb-3">
                  {t.aboutPage?.whyChoose?.qualityGuarantee?.title || "Quality Guarantee"}
                </h3>
                <p className="text-gray-600">
                  {t.aboutPage?.whyChoose?.qualityGuarantee?.description || "100% satisfaction guarantee on all our services with transparent pricing and reliable delivery"}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-clentra-navy">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {t.aboutPage?.cta?.title || t.readyToStart || "Ready to Work Together?"}
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              {t.aboutPage?.cta?.description || t.contactForQuote || "Let's discuss your project and find the perfect solution for your needs."}
            </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services">
              <Button size="lg" className="bg-white text-clentra-navy hover:bg-gray-100 font-semibold">
                  <span className="text-clentra-navy font-semibold">{t.aboutPage?.cta?.services || t.commonButtons?.viewServices || "View Our Services"}</span>
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-clentra-navy font-semibold">
                  <span className="text-white font-semibold">{t.commonButtons?.getFreeQuote || t.getQuote}</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}