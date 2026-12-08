"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { copy } from "@/lib/translations";

const LanguageContext = createContext({ language: "en", setLanguage: () => {}, t: copy.en });
const STORAGE_KEY = "karim-site-language";

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState("en");

  const apply = (next, persist = true) => {
    const safe = next === "ar" ? "ar" : "en";
    if (persist) {
      try { window.localStorage.setItem(STORAGE_KEY, safe); } catch (error) { /* Language still changes for this visit. */ }
    }
    setLanguageState(safe);
    document.documentElement.lang = safe;
    document.documentElement.dir = safe === "ar" ? "rtl" : "ltr";
    document.title = safe === "ar" ? "Karim Ezz — مصمم جرافيك وهويات بصرية" : "Karim Ezz — Graphic Designer & Art Director";
    document.documentElement.classList.remove("language-pending");
  };

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("lang");
    let saved = null;
    try { saved = window.localStorage.getItem(STORAGE_KEY); } catch (error) { /* Default to English if storage is unavailable. */ }
    const next = requested === "ar" || requested === "en" ? requested : saved === "ar" ? "ar" : "en";
    apply(next, requested === "ar" || requested === "en");
  }, []);

  const value = useMemo(() => ({ language, setLanguage: (next) => apply(next), t: copy[language] }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
