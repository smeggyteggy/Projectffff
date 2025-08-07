import { useLanguage } from "@/hooks/useLanguage";
import { Award, Users, Clock, Shield } from "lucide-react";

export default function About() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Award,
      title: t.features.excellence.title,
      description: t.features.excellence.description,
    },
    {
      icon: Users,
      title: t.features.oneStop.title,
      description: t.features.oneStop.description,
    },
    {
      icon: Shield,
      title: t.features.trusted.title,
      description: t.features.trusted.description,
    },
    {
      icon: Clock,
      title: "Reliable",
      description: "On-time service delivery",
    },
  ];



  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t.aboutTitle}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.aboutDescription}
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="card card-hover text-center p-8"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <feature.icon className="h-12 w-12 text-clentra-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}