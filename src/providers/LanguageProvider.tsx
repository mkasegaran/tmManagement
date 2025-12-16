"use client";

import { createContext, useContext, useEffect, useState } from "react";
import i18n from "../i18n";

type Lang = "fa" | "en";

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  mounted: boolean;
}

const LangContext = createContext<LangContextType>({
  lang: "fa",
  setLang: () => {},
  mounted: false,
});

export const useLang = () => useContext(LangContext);

export default function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>("fa");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = (localStorage.getItem("lang") as Lang) || "fa";

    setLangState(stored);
    i18n.changeLanguage(stored);
    document.documentElement.dir = stored === "fa" ? "rtl" : "ltr";

    setMounted(true);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
    i18n.changeLanguage(l);
    document.documentElement.dir = l === "fa" ? "rtl" : "ltr";
  };

  return (
    <LangContext.Provider value={{ lang, setLang, mounted }}>
      {children}
    </LangContext.Provider>
  );
}
