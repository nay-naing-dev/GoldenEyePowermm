import { useLanguage } from "../../hooks/useLanguage";
export default function LocationCard({ location, active, onSelect }) {
  const { lang, t } = useLanguage();
  return (
    <button className="place" onClick={onSelect} aria-pressed={active}>
      <span className="num">{String(location.number).padStart(2, "0")}</span>
      <strong>{location.name[lang]}</strong>
      <span>{t[location.country]}</span>
      <b aria-hidden="true">{active ? "✓" : "↗"}</b>
    </button>
  );
}
