import { motion } from "motion/react";
import Button from "../components/Button";
import { useLanguage } from "../hooks/useLanguage";
import { company } from "../data/company";
export default function Hero() {
  const { t } = useLanguage();
  const entrance = {
    hidden: { opacity: 0, y: 22 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.72, delay: 0.12 + index * 0.13, ease: [0.22, 1, 0.36, 1] },
    }),
  };
  return (
    <section id="home" className="hero">
      <div className="inner">
        <div className="hero-copy">
          <motion.small custom={0} variants={entrance} initial="hidden" animate="visible">{t.sector}</motion.small>
          <motion.h1 custom={1} variants={entrance} initial="hidden" animate="visible">{company.name}</motion.h1>
          <motion.p custom={2} variants={entrance} initial="hidden" animate="visible">{t.intro}</motion.p>
          <motion.div className="actions" custom={3} variants={entrance} initial="hidden" animate="visible">
            <Button href="#locations">{t.explore}</Button>
            <Button secondary href="#contact">
              {t.contact}
            </Button>
          </motion.div>
        </div>
        <motion.img
          className="cover-art"
          src="/images/pamphlet-cover.jpg"
          alt="Golden Eye Power Logistics"
          initial={{ opacity: 0, x: 28, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </section>
  );
}
