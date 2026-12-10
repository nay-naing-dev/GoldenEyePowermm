import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../hooks/useLanguage";
export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="inner about">
      <img
        src="/images/port-small.webp"
        loading="lazy"
        width="520"
        height="330"
        alt={t.photo}
      />
      <div>
        <small>{t.profile}</small>
        <SectionHeading>{t.about}</SectionHeading>
        <p>{t.background}</p>
        <dl>
          {[t.mission, t.vision].map((x) => (
            <div key={x}>
              <dt>{x}</dt>
              <dd>{t.pending}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
