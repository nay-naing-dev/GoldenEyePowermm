import { createContext, useContext, useState, useEffect } from "react";
import { translations } from "../data/translations";
export const Language = createContext(null);
export const useLanguage = () => useContext(Language);
export function useLanguageState() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("language") === "mm" ? "mm" : "en";
    } catch {
      return "en";
    }
  });
  useEffect(() => {
    document.documentElement.lang = lang === "mm" ? "my" : "en";
    try {
      localStorage.setItem("language", lang);
    } catch {}
  }, [lang]);
  return { lang, setLang, t: translations[lang] };
}
