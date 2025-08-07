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

        {/* Why Choose Clentra? */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-clentra-navy mb-8 flex items-center justify-center gap-2">
            <span className="text-green-500">✅</span>
            Why Choose Clentra?
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="card card-hover p-6 text-left">
              <div className="flex items-start gap-4">
                <span className="text-2xl">🧰</span>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">One contractor for all essential facility & property needs</h4>
                </div>
              </div>
            </div>
            
            <div className="card card-hover p-6 text-left">
              <div className="flex items-start gap-4">
                <span className="text-2xl">🤝</span>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Trusted partner for private clients, landlords, and companies</h4>
                </div>
              </div>
            </div>
            
            <div className="card card-hover p-6 text-left">
              <div className="flex items-start gap-4">
                <span className="text-2xl">📍</span>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Operating throughout the Netherlands</h4>
                </div>
              </div>
            </div>
            
            <div className="card card-hover p-6 text-left">
              <div className="flex items-start gap-4">
                <span className="text-2xl">🧑‍🔧</span>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Flexible team, competitive pricing, and on-request customization</h4>
                </div>
              </div>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}