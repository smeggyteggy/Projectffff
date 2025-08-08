import { useLanguage } from "@/hooks/useLanguage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function Privacy() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      <Header />

      <section className="pt-32 pb-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-clentra-navy mb-8">
              Privacy Policy
            </h1>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-8">Last updated: January 2025</p>
              
              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">1. Information We Collect</h2>
              <p className="text-gray-700 mb-6">
                We collect information you provide directly to us, such as when you create an account, 
                request a quote, or contact us for services. This may include your name, email address, 
                phone number, address, and details about the services you're interested in.
              </p>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">2. How We Use Your Information</h2>
              <p className="text-gray-700 mb-6">
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-6">
                <li>Provide and improve our services</li>
                <li>Respond to your inquiries and provide customer support</li>
                <li>Send you service updates and marketing communications</li>
                <li>Comply with legal obligations</li>
              </ul>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">3. Information Sharing</h2>
              <p className="text-gray-700 mb-6">
                We do not sell, trade, or otherwise transfer your personal information to third parties 
                without your consent, except as described in this privacy policy or as required by law.
              </p>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">4. Data Security</h2>
              <p className="text-gray-700 mb-6">
                We implement appropriate security measures to protect your personal information against 
                unauthorized access, alteration, disclosure, or destruction.
              </p>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">5. Your Rights</h2>
              <p className="text-gray-700 mb-6">
                You have the right to access, update, or delete your personal information. 
                You may also opt out of receiving marketing communications from us.
              </p>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">6. Contact Us</h2>
              <p className="text-gray-700 mb-6">
                If you have any questions about this Privacy Policy, please contact us at:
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