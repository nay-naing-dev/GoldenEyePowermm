import { motion } from "motion/react";
import Button from "../components/Button";
import { useLanguage } from "../hooks/useLanguage";
import { company } from "../data/company";
export default function Hero() {
  const { t } = useLanguage();
  return (
    <section id="home" className="hero">
      <div className="inner">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <small>{t.sector}</small>
          <h1>{company.name}</h1>
          <p>{t.intro}</p>
          <div className="actions">
            <Button href="#locations">{t.explore}</Button>
            <Button secondary href="#contact">
              {t.contact}
            </Button>
          </div>
        </motion.div><img className="cover-art" src="/images/pamphlet-cover.jpg" alt="Golden Eye Power Logistics" />
      </div>
    </section>
  );
}
