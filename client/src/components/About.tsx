import { useLanguage } from "@/hooks/useLanguage";
import { Award, CheckCircle, Shield } from "lucide-react";

export default function About() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Award,
      title: t.features.excellence.title,
      description: t.features.excellence.description,
      color: "bg-clentra-navy"
    },
    {
      icon: CheckCircle,
      title: t.features.oneStop.title,
      description: t.features.oneStop.description,
      color: "bg-clentra-teal"
    },
    {
      icon: Shield,
      title: t.features.trusted.title,
      description: t.features.trusted.description,
      color: "bg-clentra-orange"
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8 text-balance">
              {t.aboutTitle}
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {t.aboutDescription}
            </p>

            <div className="space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex items-start animate-slide-up"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className={`w-12 h-12 ${feature.color} rounded-full flex items-center justify-center mr-4 flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative animate-slide-up">
            {/* Modern office buildings representing professional services */}
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=800"
              alt="Modern professional office representing quality business services"
              className="rounded-2xl shadow-2xl w-full h-auto hover-lift"
            />

            {/* Overlay Stats */}
            <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div data-testid="stat-projects">
                  <div className="text-2xl font-bold text-clentra-navy">500+</div>
                  <div className="text-sm text-gray-600">Projects</div>
                </div>
                <div data-testid="stat-clients">
                  <div className="text-2xl font-bold text-clentra-navy">200+</div>
                  <div className="text-sm text-gray-600">Happy Clients</div>
                </div>
                <div data-testid="stat-years">
                  <div className="text-2xl font-bold text-clentra-navy">5+</div>
                  <div className="text-sm text-gray-600">Years</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
