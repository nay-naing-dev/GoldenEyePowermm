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
import BrandMarquee from "./sections/BrandMarquee";
import { Language, useLanguageState } from "./hooks/useLanguage";
import LoadingScreen from "./components/LoadingScreen";
export default function App() {
  const language = useLanguageState();
  return (
    <Language.Provider value={language}>
      <MotionConfig reducedMotion="user">
        <LoadingScreen />
        <a href="#content" className="skip">
          {language.t.skip}
        </a>
        <Navbar />
        <main id="content">
          <Hero />
          <About />
          <Services />
          <BrandMarquee />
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
