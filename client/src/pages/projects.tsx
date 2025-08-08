import { useLanguage } from "@/hooks/useLanguage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Building2, 
  Home, 
  Sparkles, 
  Truck, 
  Calendar,
  MapPin,
  Users,
  Eye,
  ArrowRight
} from "lucide-react";

export default function ProjectsPage() {
  const { t } = useLanguage();

  const projectCategories = [
    { 
      icon: Building2, 
      title: t.projectsPage.categories.construction.title, 
      count: t.projectsPage.categories.construction.count,
      description: t.projectsPage.categories.construction.description,
      color: "bg-blue-500"
    },
    { 
      icon: Sparkles, 
      title: t.projectsPage.categories.cleaning.title, 
      count: t.projectsPage.categories.cleaning.count,
      description: t.projectsPage.categories.cleaning.description,
      color: "bg-green-500"
    },
    { 
      icon: Home, 
      title: t.projectsPage.categories.landscaping.title, 
      count: t.projectsPage.categories.landscaping.count,
      description: t.projectsPage.categories.landscaping.description,
      color: "bg-emerald-500"
    },
    { 
      icon: Truck, 
      title: t.projectsPage.categories.moving.title, 
      count: t.projectsPage.categories.moving.count,
      description: t.projectsPage.categories.moving.description,
      color: "bg-orange-500"
    }
  ];

  const featuredProjects = [
    {
      id: 1,
      title: t.projectsPage.featured.projects.officeRenovation.title,
      category: t.projectsPage.featured.projects.officeRenovation.category,
      location: t.projectsPage.featured.projects.officeRenovation.location,
      completedDate: "2024",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&h=600&q=80",
      description: t.projectsPage.featured.projects.officeRenovation.description,
      services: t.projectsPage.featured.projects.officeRenovation.services
    },
    {
      id: 2,
      title: t.projectsPage.featured.projects.gardenDesign.title,
      category: t.projectsPage.featured.projects.gardenDesign.category,
      location: t.projectsPage.featured.projects.gardenDesign.location,
      completedDate: "2024",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&h=600&q=80",
      description: t.projectsPage.featured.projects.gardenDesign.description,
      services: t.projectsPage.featured.projects.gardenDesign.services
    },
    {
      id: 3,
      title: t.projectsPage.featured.projects.relocation.title,
      category: t.projectsPage.featured.projects.relocation.category,
      location: t.projectsPage.featured.projects.relocation.location,
      completedDate: "2024",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&h=600&q=80",
      description: t.projectsPage.featured.projects.relocation.description,
      services: t.projectsPage.featured.projects.relocation.services
    },
    {
      id: 4,
      title: t.projectsPage.featured.projects.hospitalCleaning.title,
      category: t.projectsPage.featured.projects.hospitalCleaning.category,
      location: t.projectsPage.featured.projects.hospitalCleaning.location,
      completedDate: "2024",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&h=600&q=80",
      description: t.projectsPage.featured.projects.hospitalCleaning.description,
      services: t.projectsPage.featured.projects.hospitalCleaning.services
    },
    {
      id: 5,
      title: t.projectsPage.featured.projects.residential.title,
      category: t.projectsPage.featured.projects.residential.category,
      location: t.projectsPage.featured.projects.residential.location,
      completedDate: "2023",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&h=600&q=80",
      description: t.projectsPage.featured.projects.residential.description,
      services: t.projectsPage.featured.projects.residential.services
    },
    {
      id: 6,
      title: t.projectsPage.featured.projects.shopping.title,
      category: t.projectsPage.featured.projects.shopping.category,
      location: t.projectsPage.featured.projects.shopping.location,
      completedDate: "2024",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&h=600&q=80",
      description: t.projectsPage.featured.projects.shopping.description,
      services: t.projectsPage.featured.projects.shopping.services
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
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-clentra-accent text-white px-4 py-2 text-sm font-semibold">
              {t.projectsPage.hero.badge}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t.projectsPage.hero.title}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              {t.projectsPage.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Project Categories Overview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.projectsPage.categories.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.projectsPage.categories.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {projectCategories.map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <category.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-clentra-navy mb-2">
                    {category.title}
                  </h3>
                  <div className="text-3xl font-bold text-clentra-accent mb-2">
                    {category.count}
                  </div>
                  <p className="text-gray-600">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.projectsPage.featured.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.projectsPage.featured.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <Card key={project.id} className="overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-clentra-accent text-white">
                      {project.category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-clentra-navy mb-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center text-gray-500 mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{project.location}</span>
                    <Calendar className="h-4 w-4 ml-4 mr-1" />
                    <span className="text-sm">{project.completedDate}</span>
                  </div>
                  <p className="text-gray-600 mb-4 text-sm">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.services.map((service, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-clentra-navy text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            {t.projectsPage.cta.title}
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            {t.projectsPage.cta.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="btn-primary px-8 py-4">
                <Users className="h-5 w-5 mr-2" />
                {t.projectsPage.cta.startProject}
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-clentra-navy px-8 py-4">
                <ArrowRight className="h-5 w-5 mr-2" />
                {t.projectsPage.cta.viewServices}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}