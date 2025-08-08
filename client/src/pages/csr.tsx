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
      title: "Environmental Responsibility",
      description: "Commitment to sustainable practices and reducing our environmental footprint",
      color: "bg-green-500",
      initiatives: [
        "Use of eco-friendly cleaning products",
        "Sustainable construction materials",
        "Waste reduction and recycling programs",
        "Energy-efficient operations"
      ]
    },
    {
      icon: Users,
      title: "Community Engagement",
      description: "Supporting local communities and contributing to societal well-being",
      color: "bg-blue-500",
      initiatives: [
        "Local charity partnerships",
        "Community service projects",
        "Educational workshops",
        "Youth development programs"
      ]
    },
    {
      icon: Heart,
      title: "Employee Welfare",
      description: "Ensuring the health, safety, and development of our workforce",
      color: "bg-red-500",
      initiatives: [
        "Comprehensive health benefits",
        "Safety training programs",
        "Professional development opportunities",
        "Work-life balance initiatives"
      ]
    },
    {
      icon: Award,
      title: "Ethical Business Practices",
      description: "Operating with integrity, transparency, and fairness in all our dealings",
      color: "bg-purple-500",
      initiatives: [
        "Fair labor practices",
        "Transparent pricing",
        "Supplier code of conduct",
        "Anti-corruption policies"
      ]
    }
  ];

  const environmentalInitiatives = [
    {
      icon: Recycle,
      title: "Waste Reduction",
      description: "Comprehensive recycling and waste minimization across all operations",
      impact: "75% waste reduction achieved in 2024"
    },
    {
      icon: Droplets,
      title: "Water Conservation",
      description: "Efficient water use in landscaping and cleaning services",
      impact: "30% reduction in water consumption"
    },
    {
      icon: Trees,
      title: "Green Landscaping",
      description: "Native plant species and sustainable garden design practices",
      impact: "500+ native plants installed annually"
    },
    {
      icon: Sun,
      title: "Renewable Energy",
      description: "Solar panel installations and energy-efficient equipment",
      impact: "25% of operations powered by renewable energy"
    }
  ];

  const communityProjects = [
    {
      title: "Almere Community Garden",
      description: "Created and maintain a community garden providing fresh produce to local families in need",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&h=400&q=80",
      impact: "200+ families benefited",
      year: "2024"
    },
    {
      title: "Senior Housing Renovation",
      description: "Pro-bono renovation services for senior citizen housing facilities",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&h=400&q=80",
      impact: "3 facilities renovated",
      year: "2024"
    },
    {
      title: "School Cleaning Initiative",
      description: "Free deep cleaning services for local schools during pandemic recovery",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&h=400&q=80",
      impact: "15 schools supported",
      year: "2023-2024"
    }
  ];

  const sustainabilityGoals = [
    {
      title: "Carbon Neutral by 2030",
      description: "Achieve net-zero carbon emissions across all operations",
      progress: 45,
      target: "2030"
    },
    {
      title: "100% Sustainable Materials",
      description: "Use only certified sustainable materials in construction projects",
      progress: 70,
      target: "2027"
    },
    {
      title: "Zero Waste to Landfill",
      description: "Divert all waste from landfills through recycling and reuse",
      progress: 80,
      target: "2026"
    },
    {
      title: "Local Community Investment",
      description: "Invest 5% of annual profits in local community projects",
      progress: 100,
      target: "Achieved"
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
              Corporate Social Responsibility
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Building a Better Future
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Our commitment to environmental sustainability, community development, and ethical business practices drives everything we do at Clentra B.V.
            </p>
            <Button size="lg" className="bg-clentra-accent hover:bg-clentra-accent/90 text-white px-8 py-4">
              <Leaf className="h-5 w-5 mr-2" />
              Learn About Our Impact
            </Button>
          </div>
        </div>
      </section>

      {/* CSR Pillars */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              Our CSR Framework
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our corporate social responsibility strategy is built on four fundamental pillars that guide our commitment to sustainable and ethical business practices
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
              Environmental Initiatives
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We actively work to minimize our environmental impact through innovative practices and sustainable solutions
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
              Community Impact Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We believe in giving back to the communities we serve through meaningful projects that create lasting positive impact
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
              2030 Sustainability Goals
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We've set ambitious targets to ensure our continued commitment to environmental and social responsibility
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
                    Progress: {goal.progress}%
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
              CSR Across Our Services
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Environmental and social responsibility is integrated into every aspect of our business operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Building2,
                title: "Sustainable Construction",
                description: "Eco-friendly materials and energy-efficient building practices"
              },
              {
                icon: Sparkles,
                title: "Green Cleaning",
                description: "Non-toxic, biodegradable cleaning products and water conservation"
              },
              {
                icon: Home,
                title: "Native Landscaping",
                description: "Indigenous plants and sustainable irrigation systems"
              },
              {
                icon: Truck,
                title: "Eco-Friendly Moving",
                description: "Reusable packing materials and optimized routing for reduced emissions"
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
            Partner with Us for a Sustainable Future
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Choose Clentra B.V. for services that not only meet your needs but also contribute to a better world for future generations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-clentra-accent hover:bg-clentra-accent/90 text-white px-8 py-4">
                <Globe className="h-5 w-5 mr-2" />
                Start Sustainable Project
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="border-clentra-navy text-clentra-navy hover:bg-clentra-navy hover:text-white px-8 py-4">
                <ArrowRight className="h-5 w-5 mr-2" />
                View Our Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}