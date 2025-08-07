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

  const stats = [
    { number: t.stats.projects, label: "Projects Completed" },
    { number: t.stats.clients, label: "Happy Clients" },
    { number: t.stats.years, label: "Years Experience" },
    { number: "100%", label: "Satisfaction Rate" },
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

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center card card-hover p-6"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-3xl md:text-4xl font-bold text-clentra-navy mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}