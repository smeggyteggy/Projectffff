import { useLanguage } from "@/hooks/useLanguage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Users, 
  MapPin, 
  Clock, 
  Euro,
  Mail,
  Phone,
  Send,
  Heart,
  TrendingUp,
  Shield,
  Coffee,
  Car,
  GraduationCap,
  Building2,
  Sparkles,
  Home,
  Truck
} from "lucide-react";

export default function CareersPage() {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: Euro,
      title: t.careersPage.benefits.salary.title,
      description: t.careersPage.benefits.salary.description
    },
    {
      icon: Heart,
      title: t.careersPage.benefits.health.title,
      description: t.careersPage.benefits.health.description
    },
    {
      icon: TrendingUp,
      title: t.careersPage.benefits.career.title,
      description: t.careersPage.benefits.career.description
    },
    {
      icon: Coffee,
      title: t.careersPage.benefits.workLife.title,
      description: t.careersPage.benefits.workLife.description
    },
    {
      icon: Car,
      title: t.careersPage.benefits.vehicle.title,
      description: t.careersPage.benefits.vehicle.description
    },
    {
      icon: GraduationCap,
      title: t.careersPage.benefits.training.title,
      description: t.careersPage.benefits.training.description
    }
  ];

  const openPositions = [
    {
      id: 1,
      title: t.careersPage.positions.constructionManager.title,
      department: t.careersPage.positions.constructionManager.department,
      location: t.careersPage.positions.location,
      type: t.careersPage.positions.constructionManager.type,
      salary: "€15-18/hour",
      icon: Building2,
      description: t.careersPage.positions.constructionManager.description,
      requirements: t.careersPage.positions.constructionManager.requirements,
      color: "bg-blue-500"
    },
    {
      id: 2,
      title: t.careersPage.positions.cleaningSpecialist.title,
      department: t.careersPage.positions.cleaningSpecialist.department,
      location: t.careersPage.positions.location,
      type: t.careersPage.positions.cleaningSpecialist.type,
      salary: "€12-15/hour",
      icon: Sparkles,
      description: t.careersPage.positions.cleaningSpecialist.description,
      requirements: t.careersPage.positions.cleaningSpecialist.requirements,
      color: "bg-green-500"
    },
    {
      id: 3,
      title: t.careersPage.positions.landscapeDesigner.title,
      department: t.careersPage.positions.landscapeDesigner.department,
      location: t.careersPage.positions.location,
      type: t.careersPage.positions.landscapeDesigner.type,
      salary: "€13-16/hour",
      icon: Home,
      description: t.careersPage.positions.landscapeDesigner.description,
      requirements: t.careersPage.positions.landscapeDesigner.requirements,
      color: "bg-emerald-500"
    },
    {
      id: 4,
      title: t.careersPage.positions.movingCoordinator.title,
      department: t.careersPage.positions.movingCoordinator.department,
      location: t.careersPage.positions.location,
      type: t.careersPage.positions.movingCoordinator.type,
      salary: "€14-17/hour",
      icon: Truck,
      description: t.careersPage.positions.movingCoordinator.description,
      requirements: t.careersPage.positions.movingCoordinator.requirements,
      color: "bg-orange-500"
    },
    {
      id: 5,
      title: t.careersPage.positions.customerService.title,
      department: t.careersPage.positions.customerService.department,
      location: t.careersPage.positions.location,
      type: t.careersPage.positions.customerService.type,
      salary: "€11-14/hour",
      icon: Users,
      description: t.careersPage.positions.customerService.description,
      requirements: t.careersPage.positions.customerService.requirements,
      color: "bg-purple-500"
    },
    {
      id: 6,
      title: t.careersPage.positions.qualityInspector.title,
      department: t.careersPage.positions.qualityInspector.department,
      location: t.careersPage.positions.location,
      type: t.careersPage.positions.qualityInspector.type,
      salary: "€10-13/hour",
      icon: Shield,
      description: t.careersPage.positions.qualityInspector.description,
      requirements: t.careersPage.positions.qualityInspector.requirements,
      color: "bg-red-500"
    }
  ];

  const companyValues = [
    {
      title: t.careersPage.values.excellence.title,
      description: t.careersPage.values.excellence.description
    },
    {
      title: t.careersPage.values.collaboration.title,
      description: t.careersPage.values.collaboration.description
    },
    {
      title: t.careersPage.values.growth.title,
      description: t.careersPage.values.growth.description
    },
    {
      title: t.careersPage.values.customerFocus.title,
      description: t.careersPage.values.customerFocus.description
    }
  ];

  const handleEmailApplication = () => {
    window.location.href = '/contact';
  };

  const handlePhoneContact = () => {
    window.location.href = '/contact';
  };

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden text-white"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1920&h=1080&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-clentra-accent text-white px-4 py-2 text-sm font-semibold">
              {t.careersPage.hero.badge}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t.careersPage.hero.title}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              {t.careersPage.hero.description}
            </p>
            <Button size="lg" className="bg-clentra-accent hover:bg-clentra-accent/90 text-white px-8 py-4" onClick={handleEmailApplication}>
              <Mail className="h-5 w-5 mr-2" />
              {t.careersPage.hero.applyNow}
            </Button>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.careersPage.values.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.careersPage.values.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyValues.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-clentra-navy mb-3">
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

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.careersPage.benefits.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.careersPage.benefits.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-clentra-accent p-3 rounded-full">
                      <benefit.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-clentra-navy mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-600">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.careersPage.positions.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.careersPage.positions.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {openPositions.map((position) => (
              <Card key={position.id} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`${position.color} p-3 rounded-full`}>
                      <position.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-clentra-navy mb-1">
                        {position.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="outline">{position.department}</Badge>
                        <Badge variant="outline">{position.type}</Badge>
                      </div>
                      <div className="flex items-center text-gray-500 text-sm mb-2">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{position.location}</span>
                        <Euro className="h-4 w-4 ml-4 mr-1" />
                        <span>{position.salary}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4">
                    {position.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-clentra-navy mb-2">{t.careersPage.positions.requirements}</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {position.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-clentra-accent mr-2">•</span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button 
                    className="w-full btn-primary"
                    onClick={handleEmailApplication}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    {t.careersPage.positions.applyPosition}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.careersPage.application.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.careersPage.application.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={handleEmailApplication}>
              <CardContent className="p-8 text-center">
                <div className="bg-clentra-accent p-4 rounded-full w-16 h-16 mx-auto mb-4">
                  <Mail className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-clentra-navy mb-3">
                  {t.careersPage.application.email.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {t.careersPage.application.email.description}
                </p>
                <p className="text-clentra-accent font-semibold">
                  {t.contactInfo.email}
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={handlePhoneContact}>
              <CardContent className="p-8 text-center">
                <div className="bg-clentra-orange p-4 rounded-full w-16 h-16 mx-auto mb-4">
                  <Phone className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-clentra-navy mb-3">
                  {t.careersPage.application.phone.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {t.careersPage.application.phone.description}
                </p>
                <p className="text-clentra-accent font-semibold">
                  {t.contactInfo.phone}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-clentra-navy text-clentra-navy hover:bg-clentra-navy hover:text-white px-8 py-4">
                <Users className="h-5 w-5 mr-2" />
                {t.careersPage.application.visitOffice}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}