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
      title: "Construction Projects", 
      count: "150+",
      description: "Residential and commercial construction projects",
      color: "bg-blue-500"
    },
    { 
      icon: Sparkles, 
      title: "Cleaning Services", 
      count: "500+",
      description: "Commercial and residential cleaning contracts",
      color: "bg-green-500"
    },
    { 
      icon: Home, 
      title: "Landscaping Projects", 
      count: "200+",
      description: "Garden design and maintenance projects",
      color: "bg-emerald-500"
    },
    { 
      icon: Truck, 
      title: "Moving Services", 
      count: "300+",
      description: "Residential and office relocations",
      color: "bg-orange-500"
    }
  ];

  const featuredProjects = [
    {
      id: 1,
      title: "Modern Office Complex Renovation",
      category: "Construction",
      location: "Amsterdam",
      completedDate: "2024",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Complete renovation of a 5-story office building including modern interior design, HVAC systems, and sustainable materials.",
      services: ["Construction", "Interior Design", "Project Management"]
    },
    {
      id: 2,
      title: "Luxury Residential Garden Design",
      category: "Landscaping",
      location: "Utrecht",
      completedDate: "2024",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Design and installation of a premium garden space with sustainable landscaping and automated irrigation systems.",
      services: ["Garden Design", "Irrigation", "Maintenance"]
    },
    {
      id: 3,
      title: "Corporate Headquarters Relocation",
      category: "Moving",
      location: "The Hague",
      completedDate: "2024",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Seamless relocation of a 200-employee corporate headquarters with minimal downtime and secure handling of sensitive equipment.",
      services: ["Office Moving", "Equipment Handling", "Setup"]
    },
    {
      id: 4,
      title: "Hospital Deep Cleaning Project",
      category: "Cleaning",
      location: "Rotterdam",
      completedDate: "2024",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Comprehensive deep cleaning and sanitization of a major hospital facility with specialized medical-grade procedures.",
      services: ["Deep Cleaning", "Sanitization", "Medical Standards"]
    },
    {
      id: 5,
      title: "Residential Complex Construction",
      category: "Construction",
      location: "Almere",
      completedDate: "2023",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&h=600&q=80",
      description: "New residential complex with 50 units featuring energy-efficient design and modern amenities.",
      services: ["New Construction", "Energy Efficiency", "Modern Design"]
    },
    {
      id: 6,
      title: "Shopping Center Maintenance",
      category: "Cleaning",
      location: "Eindhoven",
      completedDate: "2024",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&h=600&q=80",
      description: "Ongoing maintenance and cleaning services for a large shopping center with high foot traffic.",
      services: ["Daily Cleaning", "Maintenance", "Floor Care"]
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
              Our Work Portfolio
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our Projects
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Explore our extensive portfolio of successful projects across construction, cleaning, landscaping, and moving services
            </p>
          </div>
        </div>
      </section>

      {/* Project Categories Overview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              Project Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Over the years, we've completed hundreds of projects across our four main service areas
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
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover some of our most successful and impactful projects that showcase our expertise and commitment to excellence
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
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.services.map((service, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full group-hover:bg-clentra-navy group-hover:text-white transition-colors">
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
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
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who have trusted Clentra B.V. with their construction, cleaning, landscaping, and moving needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-clentra-accent hover:bg-clentra-accent/90 text-white px-8 py-4">
                <Users className="h-5 w-5 mr-2" />
                Start Your Project
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-clentra-navy px-8 py-4">
                <ArrowRight className="h-5 w-5 mr-2" />
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}