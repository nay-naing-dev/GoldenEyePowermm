import { company } from "../data/company";
import { locations } from "../data/locations";
import { useLanguage } from "../hooks/useLanguage";
import SectionHeading from "../components/SectionHeading";
export default function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="inner section">
      <small>{t.enquiry}</small>
      <SectionHeading>{t.contact}</SectionHeading>
      <div className="contactgrid">
        <div>
          <h3>{t.email}</h3>
          <a href={"mailto:" + company.email}>{company.email}</a>
        </div>
        <div>
          <h3>{t.phone}</h3>
          {company.phones.map((p) => (
            <a key={p} href={"tel:" + p}>
              {p}
            </a>
          ))}
        </div>
        <div>
          <h3>{t.nav[3]}</h3>
          <a href={locations[0].directionsUrl}>{t.directions} ↗</a>
          {company.facebook ? (
            <a href={company.facebook}>Facebook</a>
          ) : (
            <p>{t.social}</p>
          )}
        </div>
      </div>
    </section>
  );
}
