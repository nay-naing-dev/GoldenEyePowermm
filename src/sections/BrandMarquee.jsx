import { motion } from "motion/react";
import { useLanguage } from "../hooks/useLanguage";

const rows = [
  [
    ["Inochi", "inochi.jpg"], ["Kubota", "kubota.jpg"], ["Mistine Myanmar", "mistine-myanmar.jpg"],
    ["Bella", "bella.jpg"], ["Sampa Car Spare Part", "sampa-car-spare-part.jpg"], ["Ocean", "ocean.jpg"],
    ["PTT", "ptt.jpg"], ["Fumar Car Spare", "fumar-car-spare.jpg"], ["Mikko", "mikko.jpg"],
    ["Popular Group", "popular-group.jpg"],
  ],
  [
    ["RPT Excavator", "rpt-excavator.jpg"], ["Crocodile Grout", "crocodile-grout.jpg"],
    ["Green House Flavours", "green-house-flavours.jpg"], ["Samudra Bakery", "samudra-bakery.jpg"],
    ["Giordano", "giordano.png"], ["JBL", "jbl.png"], ["FlexOffice", "flexoffice.png"],
    ["Dawn", "dawn.png"], ["Linc", "linc.png"],
  ],
  [
    ["Epson", "epson.jpg"], ["Kodomo", "kodomo.png"],
    ["PEP Milk", "pep-milk.png"], ["Mobil", "mobil.jpg"], ["Cozi Vest", "cozi-vest.png"],
    ["Econase", "econase-anime-food.png"], ["KSH", "ksh.jpg"], ["SuperVIT", "supervit.png"], ["Vixol", "vixol.png"],
  ],
];

function BrandRow({ brands, direction }) {
  return (
    <div className="marquee-window">
      <div className={`marquee-track ${direction}`}>
        {[0, 1].map((copy) => (
          <div className="marquee-set" key={copy} aria-hidden={copy === 1}>
            {brands.map(([name, image]) => (
              <img
                className="brand-logo"
                key={name}
                src={`/images/brands/${image}`}
                alt={copy === 0 ? name : ""}
                decoding="async"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BrandMarquee() {
  const { t } = useLanguage();
  return (
    <section className="brand-panel section" aria-label={t.brands}>
      <div className="inner brand-layout">
        <motion.h2
          initial={{ opacity: 0, x: -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {t.brands}
        </motion.h2>
        <div className="brand-marquee" aria-label="Brands whose goods we transport">
          <BrandRow brands={rows[0]} direction="marquee-left" />
          <BrandRow brands={rows[1]} direction="marquee-right" />
          <BrandRow brands={rows[2]} direction="marquee-left" />
        </div>
      </div>
    </section>
  );
}
