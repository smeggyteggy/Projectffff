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
      title: t.homePage.whyChoose.reliableService.title,
      description: t.homePage.whyChoose.reliableService.description,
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

        {/* Why Choose Clentra? */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-clentra-navy mb-8 flex items-center justify-center gap-2">
            <span className="text-green-500">✅</span>
            {t.homePage.whyChoose.title}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="card card-hover p-6 text-left">
                <div className="flex items-start gap-4">
                  <div className="bg-clentra-accent p-2 rounded-lg text-white">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>


      </div>
    </section>
  );
}