import { Boxes, Globe, Ship, BriefcaseBusiness } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { services } from "../data/services";
import { useLanguage } from "../hooks/useLanguage";
const icons = [Boxes, Globe, Ship, BriefcaseBusiness];
export default function Services() {
  const { lang, t } = useLanguage();
  return (
    <section id="services" className="wash">
      <div className="inner section">
        <SectionHeading>{t.services}</SectionHeading>
        <p>{t.draft}</p>
        <div className="services">
          {services.map((s, i) => {
            const Icon = icons[i];
            return (
              <article key={i}>
                <Icon />
                <h3>{s[lang][0]}</h3>
                <p>{s[lang][1]}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
