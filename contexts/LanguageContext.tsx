"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Lang = "fr" | "ar";

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
}>({ lang: "fr", setLang: () => {} });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    const stored = localStorage.getItem("drbricona_lang") as Lang | null;
    if (stored === "ar" || stored === "fr") {
      setLangState(stored);
      applyDir(stored);
    }
  }, []);

  function applyDir(l: Lang) {
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = l === "ar" ? "ar" : "fr";
  }

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("drbricona_lang", l);
    applyDir(l);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
