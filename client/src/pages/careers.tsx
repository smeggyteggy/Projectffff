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
      title: "Competitive Salary",
      description: "Market-competitive wages with performance bonuses"
    },
    {
      icon: Heart,
      title: "Health Insurance",
      description: "Comprehensive health and dental coverage"
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Clear advancement paths and skill development"
    },
    {
      icon: Coffee,
      title: "Work-Life Balance",
      description: "Flexible hours and generous vacation time"
    },
    {
      icon: Car,
      title: "Company Vehicle",
      description: "Vehicle provided for relevant positions"
    },
    {
      icon: GraduationCap,
      title: "Training Programs",
      description: "Ongoing professional development and certification"
    }
  ];

  const openPositions = [
    {
      id: 1,
      title: "Construction Project Manager",
      department: "Construction",
      location: "Almere, Netherlands",
      type: "Full-time",
      salary: "€45,000 - €55,000",
      icon: Building2,
      description: "Lead construction projects from planning to completion. Manage teams, coordinate with clients, and ensure quality delivery.",
      requirements: [
        "5+ years construction management experience",
        "Project management certification preferred",
        "Strong leadership and communication skills",
        "Knowledge of Dutch building regulations"
      ],
      color: "bg-blue-500"
    },
    {
      id: 2,
      title: "Senior Cleaning Specialist",
      department: "Cleaning Services",
      location: "Almere, Netherlands",
      type: "Full-time",
      salary: "€32,000 - €38,000",
      icon: Sparkles,
      description: "Provide high-quality cleaning services for commercial and residential clients. Train junior staff and maintain quality standards.",
      requirements: [
        "3+ years professional cleaning experience",
        "Knowledge of cleaning chemicals and safety",
        "Attention to detail and reliability",
        "Valid driver's license"
      ],
      color: "bg-green-500"
    },
    {
      id: 3,
      title: "Landscape Designer",
      department: "Landscaping",
      location: "Almere, Netherlands",
      type: "Full-time",
      salary: "€38,000 - €45,000",
      icon: Home,
      description: "Design and implement landscape projects. Work with clients to create beautiful and functional outdoor spaces.",
      requirements: [
        "Degree in Landscape Architecture or related field",
        "Portfolio of previous work",
        "Knowledge of plants and landscaping materials",
        "CAD software proficiency"
      ],
      color: "bg-emerald-500"
    },
    {
      id: 4,
      title: "Moving Services Coordinator",
      department: "Moving Services",
      location: "Almere, Netherlands",
      type: "Full-time",
      salary: "€35,000 - €42,000",
      icon: Truck,
      description: "Coordinate moving services, manage logistics, and ensure smooth relocations for residential and commercial clients.",
      requirements: [
        "2+ years logistics or coordination experience",
        "Excellent organizational skills",
        "Customer service orientation",
        "Physical ability to handle moving equipment"
      ],
      color: "bg-orange-500"
    },
    {
      id: 5,
      title: "Customer Service Representative",
      department: "Administration",
      location: "Almere, Netherlands",
      type: "Full-time",
      salary: "€28,000 - €34,000",
      icon: Users,
      description: "Handle customer inquiries, schedule services, and provide excellent customer support across all service departments.",
      requirements: [
        "High school diploma or equivalent",
        "Excellent communication skills",
        "Proficiency in Dutch and English",
        "Computer literacy and phone skills"
      ],
      color: "bg-purple-500"
    },
    {
      id: 6,
      title: "Quality Control Inspector",
      department: "Quality Assurance",
      location: "Almere, Netherlands",
      type: "Part-time",
      salary: "€25,000 - €30,000",
      icon: Shield,
      description: "Inspect completed work across all departments to ensure quality standards are met and maintained.",
      requirements: [
        "Previous inspection or quality control experience",
        "Detail-oriented with strong analytical skills",
        "Knowledge of industry standards",
        "Reliable transportation"
      ],
      color: "bg-red-500"
    }
  ];

  const companyValues = [
    {
      title: "Excellence in Everything",
      description: "We strive for the highest quality in every project and interaction"
    },
    {
      title: "Team Collaboration",
      description: "We believe in the power of teamwork and mutual support"
    },
    {
      title: "Professional Growth",
      description: "We invest in our employees' development and career advancement"
    },
    {
      title: "Customer Focus",
      description: "Our clients' satisfaction drives everything we do"
    }
  ];

  const handleEmailApplication = () => {
    window.location.href = `mailto:${t.contactInfo.email}?subject=Job Application - Clentra B.V.&body=Dear Hiring Team,%0D%0A%0D%0AI am interested in applying for a position at Clentra B.V.%0D%0A%0D%0APlease find my details below:%0D%0AName: %0D%0APosition of Interest: %0D%0AExperience: %0D%0A%0D%0AThank you for your consideration.%0D%0A%0D%0ABest regards`;
  };

  const handlePhoneContact = () => {
    window.location.href = `tel:${t.contactInfo.phone}`;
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
              Join Our Team
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Careers at Clentra B.V.
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Build your career with the Netherlands' leading multiservice contractor. Join our team of professionals delivering excellence across construction, cleaning, landscaping, and moving services.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-clentra-accent hover:bg-clentra-accent/90 text-white px-8 py-4">
                <Mail className="h-5 w-5 mr-2" />
                Apply Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              At Clentra B.V., we foster a culture of excellence, collaboration, and continuous growth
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
              Employee Benefits
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer comprehensive benefits and a supportive work environment that helps our team members thrive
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
              Open Positions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover exciting career opportunities across our various departments and find your perfect role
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
                    <h4 className="font-semibold text-clentra-navy mb-2">Requirements:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {position.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-clentra-accent mr-2">•</span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Link href="/contact">
                    <Button className="w-full bg-clentra-navy hover:bg-clentra-light-navy text-white">
                      <Send className="h-4 w-4 mr-2" />
                      Apply for Position
                    </Button>
                  </Link>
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
              How to Apply
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to join our team? Get in touch with us today to start your career at Clentra B.V.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={handleEmailApplication}>
              <CardContent className="p-8 text-center">
                <div className="bg-clentra-accent p-4 rounded-full w-16 h-16 mx-auto mb-4">
                  <Mail className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-clentra-navy mb-3">
                  Email Application
                </h3>
                <p className="text-gray-600 mb-4">
                  Send your CV and cover letter directly to our HR team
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
                  Call Us
                </h3>
                <p className="text-gray-600 mb-4">
                  Speak directly with our hiring team about opportunities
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
                Visit Our Office
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}