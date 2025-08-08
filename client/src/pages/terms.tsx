import { useLanguage } from "@/hooks/useLanguage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function Terms() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      <Header />

      <section className="pt-32 pb-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-clentra-navy mb-8">
              Terms of Service
            </h1>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-8">Last updated: January 2025</p>
              
              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-700 mb-6">
                By accessing and using Clentra B.V.'s services, you accept and agree to be bound by 
                the terms and provision of this agreement.
              </p>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">2. Services</h2>
              <p className="text-gray-700 mb-6">
                Clentra B.V. provides multiservice contractor solutions including construction, 
                cleaning, landscaping, and moving services throughout the Netherlands.
              </p>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">3. Payment Terms</h2>
              <p className="text-gray-700 mb-6">
                Payment terms will be specified in individual service agreements. 
                All prices are in Euros and include applicable taxes unless otherwise stated.
              </p>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">4. Service Guarantee</h2>
              <p className="text-gray-700 mb-6">
                We guarantee the quality of our work and will address any issues within a reasonable 
                timeframe. Specific warranty terms may vary by service type.
              </p>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">5. Limitation of Liability</h2>
              <p className="text-gray-700 mb-6">
                Clentra B.V. is fully insured and licensed. Our liability is limited to the terms 
                specified in individual service contracts and applicable Dutch law.
              </p>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">6. Cancellation Policy</h2>
              <p className="text-gray-700 mb-6">
                Cancellation terms vary by service type and will be specified in your service agreement. 
                Generally, 24-48 hours notice is required for cancellations.
              </p>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">7. Governing Law</h2>
              <p className="text-gray-700 mb-6">
                These terms are governed by Dutch law and any disputes will be resolved in 
                the courts of the Netherlands.
              </p>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">8. Contact Information</h2>
              <p className="text-gray-700 mb-6">
                For questions about these terms, please contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 font-semibold">Clentra B.V.</p>
                <p className="text-gray-700">Email: info@clentra.nl</p>
                <p className="text-gray-700">Phone: +31 (6) 86131907</p>
                <p className="text-gray-700">Address: Operetteweg 21R, 1323 VK, Almere</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}