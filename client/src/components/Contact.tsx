import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/hooks/useLanguage";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock, Sparkles } from "lucide-react";

export default function Contact() {
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Thank you for your message! We will contact you soon.");
    }, 2000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "info@clentra.nl",
      href: "mailto:info@clentra.nl",
      gradient: "bg-gradient-primary"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+31 6 12345678",
      href: "tel:+31612345678",
      gradient: "bg-gradient-secondary"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Netherlands",
      href: "#",
      gradient: "bg-clentra-teal"
    }
  ];

  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-gradient-to-br from-slate-900 to-blue-900">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-primary rounded-full opacity-10 blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-secondary rounded-full opacity-15 blur-3xl animate-float" style={{animationDelay: '3s'}}></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
            <Sparkles className="w-5 h-5 text-clentra-yellow" />
            <span className="text-sm font-semibold text-white">Get In Touch</span>
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-display font-bold text-white mb-8 text-balance">
            {t.contactTitle}
          </h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
            {t.contactDescription}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8 animate-fade-in-left">
            <div className="glass-card rounded-3xl p-8 hover-glow">
              <h3 className="text-3xl font-display font-bold text-white mb-8">
                Contact Information
              </h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <a
                      key={info.title}
                      href={info.href}
                      className="flex items-center group p-4 rounded-2xl hover:bg-white/5 transition-all duration-300"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className={`w-16 h-16 ${info.gradient} rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-blue-200">{info.title}</div>
                        <div className="text-2xl font-display font-bold text-white">{info.value}</div>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Business Hours */}
              <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center mb-4">
                  <Clock className="w-6 h-6 text-clentra-yellow mr-3" />
                  <h4 className="text-xl font-display font-bold text-white">Business Hours</h4>
                </div>
                <div className="space-y-2 text-blue-200">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>8:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>9:00 - 16:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-fade-in-right">
            <div className="glass-card rounded-3xl p-8 hover-glow">
              <h3 className="text-3xl font-display font-bold text-white mb-8">
                Send us a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-blue-200 mb-2">
                      Full Name
                    </label>
                    <Input
                      type="text"
                      placeholder="Your full name"
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-blue-300 focus:border-clentra-teal focus:ring-clentra-teal"
                      data-testid="contact-name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blue-200 mb-2">
                      Email
                    </label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-blue-300 focus:border-clentra-teal focus:ring-clentra-teal"
                      data-testid="contact-email"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-blue-200 mb-2">
                    Service Type
                  </label>
                  <select
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:border-clentra-teal focus:ring-2 focus:ring-clentra-teal/20"
                    data-testid="contact-service"
                  >
                    <option value="">Select a service</option>
                    <option value="construction">{t.construction.title}</option>
                    <option value="cleaning">{t.cleaning.title}</option>
                    <option value="landscaping">{t.landscaping.title}</option>
                    <option value="moving">{t.moving.title}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-blue-200 mb-2">
                    Phone (Optional)
                  </label>
                  <Input
                    type="tel"
                    placeholder="+31 6 12345678"
                    className="bg-white/10 border-white/20 text-white placeholder:text-blue-300 focus:border-clentra-teal focus:ring-clentra-teal"
                    data-testid="contact-phone"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-blue-200 mb-2">
                    Message
                  </label>
                  <Textarea
                    placeholder="Tell us about your project..."
                    required
                    rows={5}
                    className="bg-white/10 border-white/20 text-white placeholder:text-blue-300 focus:border-clentra-teal focus:ring-clentra-teal resize-none"
                    data-testid="contact-message"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-primary hover:opacity-90 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover-glow hover-shine"
                  data-testid="contact-submit"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Sending...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      Send Message
                      <Send className="ml-2 w-5 h-5" />
                    </div>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}