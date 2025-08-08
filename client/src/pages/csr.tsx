import { useLanguage } from "@/hooks/useLanguage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Leaf, 
  Users, 
  Heart, 
  Recycle,
  Trees,
  Droplets,
  Sun,
  Award,
  Target,
  Globe,
  Building2,
  Sparkles,
  Home,
  Truck,
  ArrowRight,
  CheckCircle
} from "lucide-react";

export default function CSRPage() {
  const { t } = useLanguage();

  const csrPillars = [
    {
      icon: Leaf,
      title: t.csrPage.framework.environmental.title,
      description: t.csrPage.framework.environmental.description,
      color: "bg-green-500",
      initiatives: t.csrPage.framework.environmental.initiatives
    },
    {
      icon: Users,
      title: t.csrPage.framework.community.title,
      description: t.csrPage.framework.community.description,
      color: "bg-blue-500",
      initiatives: t.csrPage.framework.community.initiatives
    },
    {
      icon: Heart,
      title: t.csrPage.framework.employee.title,
      description: t.csrPage.framework.employee.description,
      color: "bg-red-500",
      initiatives: t.csrPage.framework.employee.initiatives
    },
    {
      icon: Award,
      title: t.csrPage.framework.ethical.title,
      description: t.csrPage.framework.ethical.description,
      color: "bg-purple-500",
      initiatives: t.csrPage.framework.ethical.initiatives
    }
  ];

  const environmentalInitiatives = [
    {
      icon: Recycle,
      title: t.csrPage.environmental.wasteReduction.title,
      description: t.csrPage.environmental.wasteReduction.description,
      impact: t.csrPage.environmental.wasteReduction.impact
    },
    {
      icon: Droplets,
      title: t.csrPage.environmental.waterConservation.title,
      description: t.csrPage.environmental.waterConservation.description,
      impact: t.csrPage.environmental.waterConservation.impact
    },
    {
      icon: Trees,
      title: t.csrPage.environmental.greenLandscaping.title,
      description: t.csrPage.environmental.greenLandscaping.description,
      impact: t.csrPage.environmental.greenLandscaping.impact
    },
    {
      icon: Sun,
      title: t.csrPage.environmental.renewableEnergy.title,
      description: t.csrPage.environmental.renewableEnergy.description,
      impact: t.csrPage.environmental.renewableEnergy.impact
    }
  ];

  const communityProjects = [
    {
      title: t.csrPage.community.projects.garden.title,
      description: t.csrPage.community.projects.garden.description,
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&h=400&q=80",
      impact: t.csrPage.community.projects.garden.impact,
      year: "2024"
    },
    {
      title: t.csrPage.community.projects.housing.title,
      description: t.csrPage.community.projects.housing.description,
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&h=400&q=80",
      impact: t.csrPage.community.projects.housing.impact,
      year: "2024"
    },
    {
      title: t.csrPage.community.projects.schools.title,
      description: t.csrPage.community.projects.schools.description,
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&h=400&q=80",
      impact: t.csrPage.community.projects.schools.impact,
      year: "2023-2024"
    }
  ];

  const sustainabilityGoals = [
    {
      title: t.csrPage.goals.carbonNeutral.title,
      description: t.csrPage.goals.carbonNeutral.description,
      progress: 45,
      target: t.csrPage.goals.carbonNeutral.target
    },
    {
      title: t.csrPage.goals.sustainableMaterials.title,
      description: t.csrPage.goals.sustainableMaterials.description,
      progress: 70,
      target: t.csrPage.goals.sustainableMaterials.target
    },
    {
      title: t.csrPage.goals.zeroWaste.title,
      description: t.csrPage.goals.zeroWaste.description,
      progress: 80,
      target: t.csrPage.goals.zeroWaste.target
    },
    {
      title: t.csrPage.goals.communityInvestment.title,
      description: t.csrPage.goals.communityInvestment.description,
      progress: 100,
      target: t.csrPage.goals.communityInvestment.target
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden text-white"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1920&h=1080&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-clentra-accent text-white px-4 py-2 text-sm font-semibold">
              {t.csrPage.hero.badge}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t.csrPage.hero.title}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              {t.csrPage.hero.description}
            </p>
            <Button size="lg" className="bg-clentra-accent hover:bg-clentra-accent/90 text-white px-8 py-4">
              <Leaf className="h-5 w-5 mr-2" />
              {t.csrPage.hero.learnImpact}
            </Button>
          </div>
        </div>
      </section>

      {/* CSR Pillars */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.csrPage.framework.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.csrPage.framework.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {csrPillars.map((pillar, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`${pillar.color} p-3 rounded-full`}>
                      <pillar.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-clentra-navy mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {pillar.initiatives.map((initiative, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {initiative}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Environmental Initiatives */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.csrPage.environmental.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.csrPage.environmental.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {environmentalInitiatives.map((initiative, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-green-500 p-4 rounded-full w-16 h-16 mx-auto mb-4">
                    <initiative.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-clentra-navy mb-2">
                    {initiative.title}
                  </h3>
                  <p className="text-gray-600 mb-3 text-sm">
                    {initiative.description}
                  </p>
                  <Badge className="bg-green-100 text-green-800 text-xs">
                    {initiative.impact}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Community Projects */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.csrPage.community.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.csrPage.community.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {communityProjects.map((project, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-clentra-accent text-white">
                      {project.year}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-clentra-navy mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      {project.impact}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Goals */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.csrPage.goals.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.csrPage.goals.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sustainabilityGoals.map((goal, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-clentra-navy">
                      {goal.title}
                    </h3>
                    <Badge className={goal.progress === 100 ? "bg-green-500 text-white" : "bg-blue-500 text-white"}>
                      {goal.target}
                    </Badge>
                  </div>
                  <p className="text-gray-600 mb-4">
                    {goal.description}
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div 
                      className={`h-2 rounded-full ${goal.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`}
                      style={{ width: `${goal.progress}%` }}
                    ></div>
                  </div>
                  <div className="text-sm text-gray-500">
                    {t.csrPage.goals.progress}: {goal.progress}%
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Impact */}
      <section className="py-20 bg-clentra-navy text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              {t.csrPage.serviceImpact.title}
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              {t.csrPage.serviceImpact.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Building2,
                title: t.csrPage.serviceImpact.construction.title,
                description: t.csrPage.serviceImpact.construction.description
              },
              {
                icon: Sparkles,
                title: t.csrPage.serviceImpact.cleaning.title,
                description: t.csrPage.serviceImpact.cleaning.description
              },
              {
                icon: Home,
                title: t.csrPage.serviceImpact.landscaping.title,
                description: t.csrPage.serviceImpact.landscaping.description
              },
              {
                icon: Truck,
                title: t.csrPage.serviceImpact.moving.title,
                description: t.csrPage.serviceImpact.moving.description
              }
            ].map((service, index) => (
              <Card key={index} className="bg-white/10 border-white/20 text-white hover:bg-white/20 transition-colors">
                <CardContent className="p-6 text-center">
                  <service.icon className="h-12 w-12 text-clentra-accent mx-auto mb-4" />
                  <h3 className="text-lg font-bold mb-3">
                    {service.title}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-clentra-navy mb-6">
            {t.csrPage.cta.title}
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {t.csrPage.cta.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-clentra-accent hover:bg-clentra-accent/90 text-white px-8 py-4">
                <Globe className="h-5 w-5 mr-2" />
                {t.csrPage.cta.startProject}
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="border-clentra-navy text-clentra-navy hover:bg-clentra-navy hover:text-white px-8 py-4">
                <ArrowRight className="h-5 w-5 mr-2" />
                {t.csrPage.cta.viewServices}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}