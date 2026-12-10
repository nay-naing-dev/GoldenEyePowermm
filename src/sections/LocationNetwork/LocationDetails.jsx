import { motion } from "motion/react";
import { useLanguage } from "../../hooks/useLanguage";
export default function LocationDetails({ location: l }) {
  const { lang, t } = useLanguage();
  return (
    <div aria-live="polite">
      <motion.div
        key={l.id}
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        className="details"
      >
        <h3>
          {l.name[lang]} · {t.office}
        </h3>
        <address>{l.address[lang]}</address>
        {l.phone && <a href={"tel:" + l.phone}>{l.phone}</a>}
        <a href={l.directionsUrl}>{t.directions} ↗</a>
      </motion.div>
    </div>
  );
}
