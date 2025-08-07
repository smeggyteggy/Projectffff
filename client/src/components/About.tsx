import { useLanguage } from "@/hooks/useLanguage";
import { Award, CheckCircle, Shield, Users, Trophy, Clock } from "lucide-react";

export default function About() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Award,
      title: t.features.excellence.title,
      description: t.features.excellence.description,
      gradient: "bg-gradient-primary"
    },
    {
      icon: CheckCircle,
      title: t.features.oneStop.title,
      description: t.features.oneStop.description,
      gradient: "bg-gradient-secondary"
    },
    {
      icon: Shield,
      title: t.features.trusted.title,
      description: t.features.trusted.description,
      gradient: "bg-clentra-teal"
    }
  ];

  const stats = [
    {
      icon: Users,
      number: "500+",
      label: "Projects",
      gradient: "bg-gradient-primary"
    },
    {
      icon: Trophy,
      number: "200+",
      label: "Happy Clients",
      gradient: "bg-gradient-secondary"
    },
    {
      icon: Clock,
      number: "5+",
      label: "Years",
      gradient: "bg-clentra-teal"
    }
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white to-blue-50"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-left">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/60 backdrop-blur-sm rounded-full border border-white/40 mb-8">
              <Award className="w-5 h-5 text-clentra-navy" />
              <span className="text-sm font-semibold text-clentra-dark-navy">About Clentra</span>
            </div>
            
            <h2 className="text-5xl lg:text-6xl font-display font-bold text-clentra-dark-navy mb-8 text-balance">
              {t.aboutTitle}
            </h2>
            
            <p className="text-xl text-gray-700 mb-12 leading-relaxed">
              {t.aboutDescription}
            </p>

            <div className="space-y-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex items-start animate-fade-in-up"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className={`w-16 h-16 ${feature.gradient} rounded-2xl flex items-center justify-center mr-6 flex-shrink-0 shadow-lg`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-display font-semibold text-gray-900 mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Content */}
          <div className="relative animate-fade-in-right">
            {/* Main Image */}
            <div className="glass-card rounded-3xl p-8 hover-glow">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800"
                alt="Modern professional office representing quality business services"
                className="rounded-2xl w-full h-auto shadow-2xl"
              />
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-8 -left-8 right-8 glass-card rounded-2xl p-8 shadow-2xl">
              <div className="grid grid-cols-3 gap-6 text-center">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="animate-fade-in-up" style={{ animationDelay: `${index * 100 + 400}ms` }}>
                      <div className={`w-12 h-12 ${stat.gradient} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-3xl font-display font-bold text-clentra-dark-navy">{stat.number}</div>
                      <div className="text-sm font-medium text-gray-600">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}