import { motion } from "motion/react";
export default function SectionHeading({ children }) {
  return (
    <motion.h2
      initial={{ opacity: 0.65 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      {children}
    </motion.h2>
  );
}
