import { company } from "../data/company";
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
          <h3>{t.website}</h3><a href="https://www.goldeneyepowermm.com">www.goldeneyepowermm.com</a>
          <h3>{t.social}</h3><a href="https://www.facebook.com/share/1dKZfR2nZa/">www.facebook.com/goldeneyepowermm</a>
        </div>
      </div>
    </section>
  );
}
