import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import FAQ from "./sections/FAQ";
import News from "./sections/News";
import LocationNetwork from "./sections/LocationNetwork/LocationNetwork";
import Contact from "./sections/Contact";
import { Language, useLanguageState } from "./hooks/useLanguage";
export default function App() {
  const language = useLanguageState();
  return (
    <Language.Provider value={language}>
      <MotionConfig reducedMotion="user">
        <a href="#content" className="skip">
          {language.t.skip}
        </a>
        <Navbar />
        <main id="content">
          <Hero />
          <About />
          <Services />
          <section className="brand-panel"><div className="inner section"><h2>{language.t.brands}</h2><img loading="lazy" src="/images/pamphlet-brands.jpg" alt="Popular Group, SCG SmartBoard, Fortune Tires, Huhtamaki, Gyproc, SCGC, Dawn, ABC, Heineken, Epson, FlexOffice, Giordano, JBL, Kodomo, KSH, PEP, Mobil, Ovaltine and other brands from the company brochure" /></div></section>
          <News />
          <LocationNetwork />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </Language.Provider>
  );
}
