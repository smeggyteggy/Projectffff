import { useLanguage } from "@/hooks/useLanguage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function Privacy() {
  const { t, currentLanguage } = useLanguage();

  return (
    <div className="min-h-screen">
      <Header />

      <section className="pt-32 pb-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-clentra-navy mb-8">
              {currentLanguage === 'nl' ? "Privacybeleid" : "Privacy Policy"}
            </h1>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-8">{currentLanguage === 'nl' ? "Laatst bijgewerkt: Januari 2025" : "Last updated: January 2025"}</p>
              
              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">
                {currentLanguage === 'nl' ? "1. Informatie die We Verzamelen" : "1. Information We Collect"}
              </h2>
              <p className="text-gray-700 mb-6">
                {currentLanguage === 'nl' 
                  ? "We verzamelen informatie die u rechtstreeks aan ons verstrekt, zoals wanneer u een account aanmaakt, een offerte aanvraagt of contact met ons opneemt voor diensten. Dit kan uw naam, e-mailadres, telefoonnummer, adres en details over de diensten waarin u geïnteresseerd bent omvatten."
                  : "We collect information you provide directly to us, such as when you create an account, request a quote, or contact us for services. This may include your name, email address, phone number, address, and details about the services you're interested in."
                }
              </p>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">
                {currentLanguage === 'nl' ? "2. Hoe We Uw Informatie Gebruiken" : "2. How We Use Your Information"}
              </h2>
              <p className="text-gray-700 mb-6">
                {currentLanguage === 'nl' ? "We gebruiken de informatie die we verzamelen om:" : "We use the information we collect to:"}
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-6">
                <li>{currentLanguage === 'nl' ? "Onze diensten te leveren en te verbeteren" : "Provide and improve our services"}</li>
                <li>{currentLanguage === 'nl' ? "Te reageren op uw vragen en klantenservice te bieden" : "Respond to your inquiries and provide customer support"}</li>
                <li>{currentLanguage === 'nl' ? "U service-updates en marketingcommunicatie te sturen" : "Send you service updates and marketing communications"}</li>
                <li>{currentLanguage === 'nl' ? "Te voldoen aan wettelijke verplichtingen" : "Comply with legal obligations"}</li>
              </ul>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">
                {currentLanguage === 'nl' ? "3. Delen van Informatie" : "3. Information Sharing"}
              </h2>
              <p className="text-gray-700 mb-6">
                {currentLanguage === 'nl' 
                  ? "We verkopen, verhandelen of dragen uw persoonlijke informatie niet over aan derden zonder uw toestemming, behalve zoals beschreven in dit privacybeleid of zoals vereist door wetgeving."
                  : "We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this privacy policy or as required by law."
                }
              </p>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">
                {currentLanguage === 'nl' ? "4. Gegevensbeveiliging" : "4. Data Security"}
              </h2>
              <p className="text-gray-700 mb-6">
                {currentLanguage === 'nl' 
                  ? "We implementeren passende beveiligingsmaatregelen om uw persoonlijke informatie te beschermen tegen ongeautoriseerde toegang, wijziging, openbaarmaking of vernietiging."
                  : "We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction."
                }
              </p>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">
                {currentLanguage === 'nl' ? "5. Uw Rechten" : "5. Your Rights"}
              </h2>
              <p className="text-gray-700 mb-6">
                {currentLanguage === 'nl' 
                  ? "U heeft het recht om toegang te krijgen tot, bij te werken of uw persoonlijke informatie te verwijderen. U kunt zich ook afmelden voor het ontvangen van marketingcommunicatie van ons."
                  : "You have the right to access, update, or delete your personal information. You may also opt out of receiving marketing communications from us."
                }
              </p>

              <h2 className="text-2xl font-semibold text-clentra-navy mb-4">
                {currentLanguage === 'nl' ? "6. Contact Opnemen" : "6. Contact Us"}
              </h2>
              <p className="text-gray-700 mb-6">
                {currentLanguage === 'nl' 
                  ? "Als u vragen heeft over dit Privacybeleid, neem dan contact met ons op via:"
                  : "If you have any questions about this Privacy Policy, please contact us at:"
                }
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 font-semibold">Clentra B.V.</p>
                <p className="text-gray-700">{currentLanguage === 'nl' ? "E-mail:" : "Email:"} info@clentra.nl</p>
                <p className="text-gray-700">{currentLanguage === 'nl' ? "Telefoon:" : "Phone:"} +31 (6) 86131907</p>
                <p className="text-gray-700">{currentLanguage === 'nl' ? "Adres:" : "Address:"} Operetteweg 21R, 1323 VK, Almere</p>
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