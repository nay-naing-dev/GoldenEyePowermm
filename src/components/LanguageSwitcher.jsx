import { useLanguage } from "../hooks/useLanguage";
export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  return (
    <span className="switch">
      {["en", "mm"].map((l) => (
        <button
          key={l}
          aria-label={l === "en" ? "English" : "မြန်မာ"}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </span>
  );
}
