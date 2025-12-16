import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import fa from "./fa.json";
import en from "./en.json";

const storedLang =
  typeof window !== "undefined" ? localStorage.getItem("lang") : "fa";

i18n.use(initReactI18next).init({
  resources: {
    fa: { translation: fa },
    en: { translation: en },
  },
  lng: storedLang || "fa",
  fallbackLng: "fa",
});

export default i18n;
