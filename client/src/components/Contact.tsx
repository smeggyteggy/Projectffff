
import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, Star, Quote, Shield, Award, Users, CheckCircle } from "lucide-react";

export default function Contact() {
  const { t } = useLanguage();

  const testimonials = [
    {
      id: 1,
      name: t.homePage.testimonials.clients.maria.name,
      role: t.homePage.testimonials.clients.maria.role,
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      text: t.homePage.testimonials.clients.maria.text
    },
    {
      id: 2,
      name: t.homePage.testimonials.clients.jan.name,
      role: t.homePage.testimonials.clients.jan.role,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      text: t.homePage.testimonials.clients.jan.text
    },
    {
      id: 3,
      name: t.homePage.testimonials.clients.sophie.name,
      role: t.homePage.testimonials.clients.sophie.role,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      text: t.homePage.testimonials.clients.sophie.text
    },
    {
      id: 4,
      name: t.homePage.testimonials.clients.erik.name,
      role: t.homePage.testimonials.clients.erik.role,
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      text: t.homePage.testimonials.clients.erik.text
    },
    {
      id: 5,
      name: t.homePage.testimonials.clients.lisa.name,
      role: t.homePage.testimonials.clients.lisa.role,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      text: t.homePage.testimonials.clients.lisa.text
    }
  ];

  const trustFeatures = [
    {
      icon: Shield,
      title: t.homePage.trustedPartner.features.licensed.title,
      description: t.homePage.trustedPartner.features.licensed.description
    },
    {
      icon: Award,
      title: t.homePage.trustedPartner.features.rated.title,
      description: t.homePage.trustedPartner.features.rated.description
    },
    {
      icon: Users,
      title: t.homePage.trustedPartner.features.experienced.title,
      description: t.homePage.trustedPartner.features.experienced.description
    },
    {
      icon: CheckCircle,
      title: t.homePage.trustedPartner.features.guarantee.title,
      description: t.homePage.trustedPartner.features.guarantee.description
    }
  ];

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-clentra-navy mb-4">
            {t.homePage.testimonials.title}
          </h2>
          <p className="text-xl text-clentra-gray max-w-3xl mx-auto">
            {t.homePage.testimonials.subtitle}
          </p>
        </div>

        {/* Testimonials Grid - Diamond Pattern Layout */}
        <div className="relative mb-16">
          {/* Desktop Diamond Pattern */}
          <div className="hidden lg:block max-w-7xl mx-auto px-4">
            {/* Row 1: 2 testimonials */}
            <div className="flex justify-center gap-8 mb-8">
              {testimonials.slice(0, 2).map((testimonial) => (
                <Card key={testimonial.id} className="glass-card hover:shadow-xl transition-all duration-300 group w-80">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                      ))}
                    </div>
                    <Quote className="h-8 w-8 text-clentra-accent mb-4 opacity-60" />
                    <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-clentra-accent bg-white">
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-clentra-navy">{testimonial.name}</h4>
                        <p className="text-gray-600 text-sm">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {/* Row 2: 3 testimonials (center) */}
            <div className="flex justify-center gap-6 mb-8">
              {testimonials.slice(2, 5).map((testimonial) => (
                <Card key={testimonial.id} className="glass-card hover:shadow-xl transition-all duration-300 group w-72">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                      ))}
                    </div>
                    <Quote className="h-8 w-8 text-clentra-accent mb-4 opacity-60" />
                    <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-clentra-accent bg-white">
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-clentra-navy">{testimonial.name}</h4>
                        <p className="text-gray-600 text-sm">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet: Grid Layout */}
          <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto px-4">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="glass-card hover:shadow-xl transition-all duration-300 group w-full">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-clentra-accent mb-4 opacity-60" />
                  <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-clentra-accent bg-white">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-clentra-navy">{testimonial.name}</h4>
                      <p className="text-gray-600 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Trust Builder Section */}
        <div className="text-center">
          <div className="bg-white shadow-xl rounded-xl max-w-4xl mx-auto p-12">
            <h3 className="text-4xl font-bold mb-6 text-clentra-navy">{t.homePage.trustedPartner.title}</h3>
            <p className="text-xl mb-8 text-gray-700 max-w-2xl mx-auto">
              {t.homePage.trustedPartner.subtitle}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              {trustFeatures.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="bg-clentra-accent p-3 rounded-full w-16 h-16 mx-auto mb-4 text-white">
                    <feature.icon className="h-10 w-10 mx-auto" />
                  </div>
                  <h4 className="font-bold text-lg text-clentra-navy mb-2">{feature.title}</h4>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/contact">
                <Button size="lg" className="btn-primary px-8 py-4 text-lg">
                  <Phone className="h-5 w-5 mr-2" />
                  <span className="font-semibold">{t.homePage.trustedPartner.buttons.getFreeQuote}</span>
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="btn-secondary px-8 py-4 text-lg">
                  <Mail className="h-5 w-5 mr-2" />
                  <span className="font-semibold">{t.homePage.trustedPartner.buttons.viewServices}</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
