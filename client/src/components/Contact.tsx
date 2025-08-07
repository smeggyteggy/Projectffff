import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, Star, Quote } from "lucide-react";

export default function Contact() {
  const { t } = useLanguage();

  const testimonials = [
    {
      id: 1,
      name: "Maria van der Berg",
      role: "Homeowner",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=200&h=200&q=80",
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

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-clentra-navy mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers across the Netherlands
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="glass-card hover:shadow-xl transition-all duration-300 group">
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
                    <div className="w-12 h-12 rounded-full overflow-hidden transform rotate-45 border-2 border-clentra-accent">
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-semibold text-clentra-navy mb-8">
              Get In Touch
            </h3>

            <div className="space-y-6">
              <Card className="glass-card hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-clentra-accent p-3 rounded-full">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-clentra-navy">Call Us</h4>
                      <p className="text-gray-700">{t.contactInfo?.phone || "+31 20 123 4567"}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-clentra-orange p-3 rounded-full">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-clentra-navy">Email Us</h4>
                      <p className="text-gray-700">{t.contactInfo?.email || "info@clentra.nl"}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-clentra-navy p-3 rounded-full">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-clentra-navy">Visit Us</h4>
                      <p className="text-gray-700">{t.contactInfo?.location || "Amsterdam, Netherlands"}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Business Hours & CTA */}
          <div>
            <Card className="glass-card hover:shadow-lg transition-shadow mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-clentra-navy">
                  <Clock className="h-5 w-5" />
                  Business Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-gray-700">Monday - Friday: 8:00 AM - 6:00 PM</p>
                  <p className="text-gray-700">Saturday: 9:00 AM - 4:00 PM</p>
                  <p className="text-gray-700">Sunday: Emergency Services Only</p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card bg-gradient-to-r from-clentra-accent to-clentra-orange text-white shadow-2xl">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4 text-white">Ready to Start Your Project?</h3>
                <p className="text-lg mb-6 text-white/90">Contact us today for a free consultation and detailed quote.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contact">
                    <Button size="lg" className="bg-white text-clentra-navy hover:bg-gray-100 text-clentra-navy">
                      Get Free Quote
                    </Button>
                  </Link>
                  <Link href="/services">
                    <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-clentra-navy border-white text-white">
                      View Our Services
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}