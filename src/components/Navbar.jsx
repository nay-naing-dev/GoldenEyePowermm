import { useEffect, useState, useRef } from "react";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { company } from "../data/company";
import { sections } from "../data/translations";
import { useLanguage } from "../hooks/useLanguage";
export function Brand() {
  return (
    <a className="brand" href="#home">
      <img
        alt=""
        width="224"
        height="134"
        src="/mark.svg"
      />
      <span className="brand-name">{company.name}</span>
    </a>
    
  );
}
export default function Navbar() {
  const { t } = useLanguage(),
    [open, setOpen] = useState(false),
    [solid, setSolid] = useState(false),
    toggle = useRef(null);
  useEffect(() => {
    const update = () => setSolid(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      className={solid || open ? "solid" : ""}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          toggle.current.focus();
        }
      }}
    >
      <div className="bar">
        <Brand />
        <nav id="navigation" className={open ? "open" : ""}>
          {sections.map((s, i) => (
            <a key={s} href={"#" + s} onClick={() => setOpen(false)}>
              {t.nav[i]}
            </a>
          ))}
        </nav>
        <LanguageSwitcher />
        <a className="navcta" href="#contact">
          {t.contact} ↗
        </a>
        <button
          ref={toggle}
          className="hamb"
          aria-label={t.menu}
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
