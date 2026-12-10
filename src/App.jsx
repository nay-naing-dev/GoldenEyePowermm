import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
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
          <LocationNetwork />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </Language.Provider>
  );
}
