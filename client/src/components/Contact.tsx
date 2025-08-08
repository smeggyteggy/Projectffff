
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
      name: "Maria van der Berg",
      role: "Homeowner",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      text: "Clentra transformed our home with their excellent construction work. Professional, reliable, and the quality exceeded our expectations!"
    },
    {
      id: 2,
      name: "Jan Bakker",
      role: "Business Owner",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      text: "Their cleaning service is outstanding. My office has never looked better. The team is thorough and always on time."
    },
    {
      id: 3,
      name: "Sophie de Vries",
      role: "Property Manager",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      text: "From moving to landscaping, Clentra handles all our property needs. One call, multiple services - it's that simple!"
    },
    {
      id: 4,
      name: "Erik Jansen",
      role: "Homeowner",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      text: "Their landscaping team created our dream garden. Beautiful design, quality work, and excellent customer service throughout."
    },
    {
      id: 5,
      name: "Lisa Vermeer",
      role: "Restaurant Owner",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      text: "Helped us relocate our restaurant efficiently. Professional moving service with care for our equipment. Highly recommended!"
    }
  ];

  const trustFeatures = [
    {
      icon: Shield,
      title: "Fully Licensed & Insured",
      description: "Complete protection for your peace of mind"
    },
    {
      icon: Award,
      title: "5-Star Rated Service",
      description: "Consistently excellent customer satisfaction"
    },
    {
      icon: Users,
      title: "Experienced Professionals",
      description: "Years of expertise across all service areas"
    },
    {
      icon: CheckCircle,
      title: "Satisfaction Guarantee",
      description: "We stand behind our work 100%"
    }
  ];

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-clentra-navy mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-clentra-gray max-w-3xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers across the Netherlands
          </p>
        </div>

        {/* Testimonials Grid with Diamond Shapes - Mobile Responsive */}
        <div className="relative mb-16">
          {/* Mobile: Horizontal scroll */}
          <div className="md:hidden reviews-mobile">
            <div className="flex gap-4 px-4 pb-4" style={{ width: 'max-content' }}>
              {testimonials.map((testimonial) => (
                <Card key={testimonial.id} className="glass-card hover:shadow-xl transition-all duration-300 group review-card-mobile">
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
          
          {/* Desktop: Diamond layout */}
          <div className="hidden md:flex flex-col items-center space-y-8">
            {/* Top row - 1 testimonial */}
            <div className="flex justify-center">
              <Card className="glass-card hover:shadow-xl transition-all duration-300 group w-80">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonials[0].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-clentra-accent mb-4 opacity-60" />
                  <p className="text-gray-700 mb-6 italic">"{testimonials[0].text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-none overflow-hidden transform rotate-45 border-2 border-clentra-accent bg-white">
                        <img
                          src={testimonials[0].image}
                          alt={testimonials[0].name}
                          className="w-full h-full object-cover transform -rotate-45 scale-150"
                        />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-clentra-navy">{testimonials[0].name}</h4>
                      <p className="text-gray-600 text-sm">{testimonials[0].role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Middle row - 2 testimonials */}
            <div className="flex justify-center gap-8">
              {testimonials.slice(1, 3).map((testimonial) => (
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
                        <div className="w-12 h-12 rounded-none overflow-hidden transform rotate-45 border-2 border-clentra-accent bg-white">
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="w-full h-full object-cover transform -rotate-45 scale-150"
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

            {/* Bottom row - 2 testimonials */}
            <div className="flex justify-center gap-8">
              {testimonials.slice(3, 5).map((testimonial) => (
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
                        <div className="w-12 h-12 rounded-none overflow-hidden transform rotate-45 border-2 border-clentra-accent bg-white">
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="w-full h-full object-cover transform -rotate-45 scale-150"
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
        </div>

        {/* Trust Builder Section */}
        <div className="text-center">
          <div className="bg-white shadow-xl rounded-xl max-w-4xl mx-auto p-12">
            <h3 className="text-4xl font-bold mb-6 text-clentra-navy">Your Trusted Partner Since 2015</h3>
            <p className="text-xl mb-8 text-gray-700 max-w-2xl mx-auto">
              With over 10 years of experience serving clients across the Netherlands, Clentra B.V. has built a reputation for excellence, reliability, and customer satisfaction.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="bg-clentra-accent p-3 rounded-full w-16 h-16 mx-auto mb-4">
                  <Shield className="h-10 w-10 text-white mx-auto" />
                </div>
                <h4 className="font-bold text-lg text-clentra-navy mb-2">Fully Licensed</h4>
                <p className="text-gray-600">Certified contractor with all required licenses and insurance</p>
              </div>
              <div className="text-center">
                <div className="bg-clentra-orange p-3 rounded-full w-16 h-16 mx-auto mb-4">
                  <Award className="h-10 w-10 text-white mx-auto" />
                </div>
                <h4 className="font-bold text-lg text-clentra-navy mb-2">10+ Years Experience</h4>
                <p className="text-gray-600">Decade of proven expertise in multiservice contracting</p>
              </div>
              <div className="text-center">
                <div className="bg-green-500 p-3 rounded-full w-16 h-16 mx-auto mb-4">
                  <CheckCircle className="h-10 w-10 text-white mx-auto" />
                </div>
                <h4 className="font-bold text-lg text-clentra-navy mb-2">100% Satisfaction</h4>
                <p className="text-gray-600">Committed to delivering exceptional results every time</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-clentra-accent hover:bg-clentra-accent/90 text-white font-semibold px-8 py-4 text-lg">
                  <Phone className="h-5 w-5 mr-2 text-white" />
                  <span className="text-white font-semibold">Get Free Quote</span>
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="border-2 border-clentra-accent text-clentra-accent hover:bg-clentra-accent hover:text-white font-semibold px-8 py-4 text-lg">
                  <Mail className="h-5 w-5 mr-2" />
                  <span className="font-semibold">View Our Services</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
