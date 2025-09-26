import { useState } from "react";
import { motion } from "framer-motion";
import Head from 'next/head';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function KrestiyanKolevSite() {
  const [lang, setLang] = useState("EN");

  const toggleLang = () => setLang(lang === "EN" ? "IT" : "EN");

  return (
    <div className="font-sans text-gray-900 bg-white">
      <Head>
        <title>Krestiyan Kolev - International Lawyer & Business Advisor</title>
        <meta name="description" content="Bridging law, trade, and investment across Europe and the Middle East." />
      </Head>

      {/* Header */}
      <header className="p-6 flex justify-between items-center shadow-md sticky top-0 bg-white z-50">
        <h1 className="text-xl font-bold">Krestiyan Kolev</h1>
        <nav className="space-x-6">
          <a href="#home" className="hover:text-blue-600">Home</a>
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#services" className="hover:text-blue-600">Services</a>
          <a href="#insights" className="hover:text-blue-600">Insights</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </nav>
        <Button size="sm" onClick={toggleLang}>{lang === "EN" ? "Italiano" : "English"}</Button>
      </header>

      {/* Hero Section with gradient animation */}
      <section id="home" className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-blue-50 to-white">
        <motion.h2 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-4xl md:text-6xl font-bold mb-4">
          {lang === "EN" ? "International Lawyer & Business Advisor" : "Avvocato Internazionale & Consulente d'Affari"}
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }} className="text-lg md:text-2xl max-w-2xl mb-6">
          {lang === "EN" 
            ? "Bridging law, trade, and investment across Europe and the Middle East."
            : "Collegare diritto, commercio e investimenti tra Europa e Medio Oriente."}
        </motion.p>
        <Button className="px-6 py-3 text-lg" onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}>
          {lang === "EN" ? "Explore Services" : "Esplora Servizi"}
        </Button>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 md:px-20 bg-gray-50">
        <h3 className="text-3xl font-bold mb-6 text-center"> {lang === "EN" ? "About Me" : "Chi Sono"} </h3>
        <div className="max-w-4xl mx-auto space-y-4">
          <p>
            {lang === "EN" 
              ? "I am an international lawyer and business advisor with over a decade of experience at the intersection of law, trade, and cross-border investment..."
              : "Sono un avvocato internazionale e consulente d'affari con oltre un decennio di esperienza all'intersezione tra diritto, commercio e investimenti transfrontalieri..."}
          </p>
        </div>
      </section>

      {/* Services Section with hover animations */}
      <section id="services" className="py-20 px-6 md:px-20">
        <h3 className="text-3xl font-bold mb-6 text-center"> {lang === "EN" ? "Services" : "Servizi"} </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { titleEN: "International Trade & Customs", titleIT: "Commercio Internazionale & Dogane", descEN: "Advising on cross-border transactions, import/export compliance, and customs procedures.", descIT: "Consulenza su transazioni transfrontaliere, conformità import/export e procedure doganali." },
            { titleEN: "Corporate Structuring & Investments", titleIT: "Strutturazione Societaria & Investimenti", descEN: "Setting up legal entities, joint ventures, and investment vehicles across jurisdictions.", descIT: "Costituzione di entità legali, joint venture e veicoli di investimento attraverso diverse giurisdizioni." },
            { titleEN: "Intellectual Property Protection", titleIT: "Protezione della Proprietà Intellettuale", descEN: "Safeguarding trademarks, patents, and copyrights internationally.", descIT: "Protezione di marchi, brevetti e copyright a livello internazionale." },
            { titleEN: "Logistics & Compliance", titleIT: "Logistica & Conformità", descEN: "Ensuring smooth operations in transport, warehousing, and regulatory frameworks.", descIT: "Garantire operazioni fluide in trasporto, magazzinaggio e conformità normativa." },
          ].map((service, i) => (
            <Card key={i} className="shadow-lg rounded-2xl transform transition-transform hover:-translate-y-2 hover:shadow-2xl border-t-4 border-blue-500">
              <CardContent className="p-6">
                <h4 className="font-bold text-xl mb-2">{lang === "EN" ? service.titleEN : service.titleIT}</h4>
                <p>{lang === "EN" ? service.descEN : service.descIT}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Insights Section */}
      <section id="insights" className="py-20 px-6 md:px-20 bg-gray-50">
        <h3 className="text-3xl font-bold mb-6 text-center"> {lang === "EN" ? "Insights" : "Approfondimenti"} </h3>
        <p className="text-center max-w-3xl mx-auto">
          {lang === "EN" ? "Coming soon: articles and updates on international trade, investment structuring, and global mobility trends." : "Prossimamente: articoli e aggiornamenti su commercio internazionale, strutturazione degli investimenti e tendenze della mobilità globale."}
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 md:px-20">
        <h3 className="text-3xl font-bold mb-6 text-center"> {lang === "EN" ? "Contact" : "Contatti"} </h3>
        <div className="max-w-3xl mx-auto space-y-4 text-center">
          <p>{lang === "EN" ? "Looking for trusted legal and business support across Europe and the Gulf?" : "Cerchi supporto legale e commerciale affidabile in Europa e nel Golfo?"}</p>
          <p>Email: <a href="mailto:k.kolev@gosmart.space" className="text-blue-600 hover:underline">k.kolev@gosmart.space</a></p>
          <p>Phone: <a href="tel:+359884233366" className="text-blue-600 hover:underline">+359 884 233 366</a></p>
        </div>
      </section>

      {/* Footer with social icons */}
      <footer className="bg-gray-900 text-white text-center p-6 space-y-2">
        <p>© {new Date().getFullYear()} Krestiyan Kolev. All rights reserved.</p>
        <div className="flex justify-center space-x-4">
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500">LinkedIn</a>
          <a href="#" className="hover:text-blue-500">Twitter</a>
          <a href="#" className="hover:text-blue-500">Instagram</a>
        </div>
      </footer>
    </div>
  );
}
