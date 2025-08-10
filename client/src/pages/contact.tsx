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
      <section className="relative pt-32 pb-20 bg-clentra-navy overflow-hidden">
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
                className="bg-white text-clentra-navy border-2 border-white hover:bg-gray-100 px-8 py-4"
              >
                <Phone className="h-5 w-5 mr-2" />
                {t.urgentService.callNow}
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={handleEmailUs}
                className="bg-white text-clentra-navy border-2 border-white hover:bg-gray-100 px-8 py-4 font-semibold"
              >
                <Mail className="h-5 w-5 mr-2" />
                <span className="font-semibold">{t.commonButtons?.emailUs || "Email Us"}</span>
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
                      <div className="bg-white p-3 rounded-full group-hover:scale-110 transition-transform border-2 border-gray-200">
                        <Phone className="h-6 w-6 text-clentra-navy" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-clentra-navy">{t.contactPage?.contactMethods?.callUs?.title || "Call Us Now"}</h3>
                        <p className="text-gray-700 text-lg">{t.contactInfo.phone}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card hover:shadow-xl transition-all duration-300 group cursor-pointer"
                      onClick={handleEmailUs}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-white p-3 rounded-full group-hover:scale-110 transition-transform border-2 border-gray-200">
                        <Mail className="h-6 w-6 text-clentra-navy" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-clentra-navy">{t.contactPage?.contactMethods?.emailUs?.title || t.commonButtons?.emailUs || "Email Us"}</h3>
                        <p className="text-gray-700 text-lg">{t.contactInfo.email}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-white p-3 rounded-full border-2 border-gray-200">
                        <MapPin className="h-6 w-6 text-clentra-navy" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-clentra-navy">{t.contactPage?.contactMethods?.location?.title || "Our Location"}</h3>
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
              <h2 className="text-4xl font-bold text-clentra-navy mb-8 flex items-center gap-2">
                <span className="text-green-500">✅</span>
                {t.homePage?.whyChoose?.title || "Why Choose Clentra?"}
              </h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                  <span className="text-2xl">🧰</span>
                  <span className="text-gray-700 font-medium">{t.features?.oneStop?.description || "One contractor for all essential facility & property needs"}</span>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                  <span className="text-2xl">🤝</span>
                  <span className="text-gray-700 font-medium">{t.features?.trusted?.description || "Trusted partner for private clients, landlords, and companies"}</span>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                  <span className="text-2xl">📍</span>
                  <span className="text-gray-700 font-medium">{t.homePage?.trustedPartner?.subtitle || "Operating throughout the Netherlands"}</span>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                  <span className="text-2xl">🧑‍🔧</span>
                  <span className="text-gray-700 font-medium">{t.aboutPage?.values?.subtitle || "Flexible team, competitive pricing, and on-request customization"}</span>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/services">
                  <Button size="lg" className="w-full bg-clentra-accent hover:bg-clentra-accent/90 text-white">
                    {t.commonButtons?.viewServices || "View Our Services"}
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
              {t.contactPage?.servicesOverview?.title || "Our Professional Services"}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.contactPage?.servicesOverview?.subtitle || "Get expert service across construction, cleaning, landscaping, and moving"}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/services/construction">
              <Card className="hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="bg-clentra-accent p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-clentra-navy mb-2">{t.construction.title}</h3>
                  <p className="text-gray-600 text-sm">{t.construction.description || "Professional construction & renovation services"}</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/services/cleaning">
              <Card className="hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="bg-clentra-accent p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-clentra-navy mb-2">{t.cleaning.title}</h3>
                  <p className="text-gray-600 text-sm">{t.cleaning.description || "Comprehensive cleaning solutions"}</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/services/landscaping">
              <Card className="hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="bg-clentra-accent p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-clentra-navy mb-2">{t.landscaping.title}</h3>
                  <p className="text-gray-600 text-sm">{t.landscaping.description || "Expert landscaping & garden care"}</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/services/moving">
              <Card className="hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="bg-clentra-accent p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8 5a1 1 0 100 2h5.586l-1.293 1.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L13.586 5H8zM12 15a1 1 0 100-2H6.414l1.293-1.293a1 1 0 10-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L6.414 15H12z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-clentra-navy mb-2">{t.moving.title}</h3>
                  <p className="text-gray-600 text-sm">{t.moving.description || "Stress-free relocation services"}</p>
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