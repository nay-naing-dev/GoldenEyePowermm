import { Brand } from "./Navbar";
import { company } from "../data/company";
import { sections } from "../data/translations";
import { useLanguage } from "../hooks/useLanguage";
export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer>
      <div className="inner">
        <Brand />
        <p>{t.intro}</p>
        <div className="footlinks">
          {sections.map((s, i) => (
            <a key={s} href={"#" + s}>
              {t.nav[i]}
            </a>
          ))}
          <a href={"mailto:" + company.email}>{t.email}</a>
          {company.facebook && <a href={company.facebook}>Facebook</a>}
        </div>
        <p>
          © {new Date().getFullYear()} {company.name}
        </p>
      </div>
    </footer>
  );
}
