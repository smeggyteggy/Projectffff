import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Send,
  CheckCircle,
  Star,
  Users
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function Contact() {
  const { t } = useLanguage();

  const handleCallNow = () => {
    window.location.href = `tel:${t.contactInfo.phone}`;
  };

  const handleEmailUs = () => {
    window.location.href = `mailto:${t.contactInfo.email}`;
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-clentra-navy via-clentra-light-navy to-clentra-accent overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-repeat bg-center" style={{backgroundImage: "radial-gradient(circle, white 2px, transparent 2px)", backgroundSize: "60px 60px"}}></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              {t.contactTitle}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              {t.contactSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={handleCallNow}
                className="bg-clentra-orange hover:bg-clentra-orange/90 text-white px-8 py-4"
              >
                <Phone className="h-5 w-5 mr-2" />
                {t.urgentService.callNow}
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={handleEmailUs}
                className="border-white text-white hover:bg-white hover:text-clentra-navy px-8 py-4"
              >
                <Mail className="h-5 w-5 mr-2" />
                Email Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Information */}
            <div>
              <h2 className="text-4xl font-bold text-clentra-navy mb-8">
                {t.contactInfo.title}
              </h2>
              
              <div className="space-y-6 mb-8">
                <Card className="glass-card hover:shadow-xl transition-all duration-300 group cursor-pointer"
                      onClick={handleCallNow}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-clentra-orange p-3 rounded-full group-hover:scale-110 transition-transform">
                        <Phone className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-clentra-navy">Call Us Now</h3>
                        <p className="text-gray-700 text-lg">{t.contactInfo.phone}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card hover:shadow-xl transition-all duration-300 group cursor-pointer"
                      onClick={handleEmailUs}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-clentra-accent p-3 rounded-full group-hover:scale-110 transition-transform">
                        <Mail className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-clentra-navy">Email Us</h3>
                        <p className="text-gray-700 text-lg">{t.contactInfo.email}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-clentra-navy p-3 rounded-full">
                        <MapPin className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-clentra-navy">Our Location</h3>
                        <p className="text-gray-700 text-lg">{t.contactInfo.location}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Business Hours */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-clentra-navy">
                    <Clock className="h-5 w-5" />
                    {t.businessHours.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-gray-700">{t.businessHours.weekdays}</p>
                    <p className="text-gray-700">{t.businessHours.saturday}</p>
                    <p className="text-gray-700">{t.businessHours.sunday}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Stats & Features */}
            <div>
              <h2 className="text-4xl font-bold text-clentra-navy mb-8">
                Why Choose Clentra B.V.?
              </h2>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <Card className="text-center p-6 glass-card">
                  <div className="text-3xl font-bold text-clentra-orange mb-2">500+</div>
                  <div className="text-gray-700">{t.stats.projects}</div>
                </Card>
                <Card className="text-center p-6 glass-card">
                  <div className="text-3xl font-bold text-clentra-accent mb-2">200+</div>
                  <div className="text-gray-700">{t.stats.clients}</div>
                </Card>
                <Card className="text-center p-6 glass-card">
                  <div className="text-3xl font-bold text-clentra-navy mb-2">5+</div>
                  <div className="text-gray-700">{t.stats.years}</div>
                </Card>
                <Card className="text-center p-6 glass-card">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <Star className="h-5 w-5 text-yellow-500 fill-current" />
                    <span className="text-3xl font-bold text-yellow-500">4.9</span>
                  </div>
                  <div className="text-gray-700">Rating</div>
                </Card>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">Licensed & Insured Contractor</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">Free Consultations & Quotes</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">24/7 Emergency Service Available</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">Satisfaction Guarantee</span>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/services">
                  <Button size="lg" className="w-full bg-clentra-accent hover:bg-clentra-accent/90 text-white">
                    View Our Services
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Service CTA */}
      <section className="py-16 bg-gradient-to-r from-red-500 to-red-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="glass-card-dark text-center p-8 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-4">
              {t.urgentService.title}
            </h2>
            <p className="text-xl text-white/90 mb-6">
              {t.urgentService.description}
            </p>
            <Button 
              size="lg" 
              onClick={handleCallNow}
              className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4"
            >
              <Phone className="h-5 w-5 mr-2" />
              {t.urgentService.callNow}: {t.contactInfo.phone}
            </Button>
          </Card>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              Our Professional Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get expert service across construction, cleaning, landscaping, and moving
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/services/construction">
              <Card className="hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="bg-blue-500 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-clentra-navy mb-2">{t.construction.title}</h3>
                  <p className="text-gray-600 text-sm">Professional construction & renovation services</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/services/cleaning">
              <Card className="hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="bg-green-500 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-clentra-navy mb-2">{t.cleaning.title}</h3>
                  <p className="text-gray-600 text-sm">Comprehensive cleaning solutions</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/services/landscaping">
              <Card className="hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="bg-emerald-500 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-clentra-navy mb-2">{t.landscaping.title}</h3>
                  <p className="text-gray-600 text-sm">Expert landscaping & garden care</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/services/moving">
              <Card className="hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="bg-orange-500 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8 5a1 1 0 100 2h5.586l-1.293 1.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L13.586 5H8zM12 15a1 1 0 100-2H6.414l1.293-1.293a1 1 0 10-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L6.414 15H12z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-clentra-navy mb-2">{t.moving.title}</h3>
                  <p className="text-gray-600 text-sm">Stress-free relocation services</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}