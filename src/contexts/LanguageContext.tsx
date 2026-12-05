import React, { createContext, useContext, useState } from "react";

export type ScriptLang = "en" | "roman" | "hi" | "ur";

export interface MultiScriptText {
  en: string;
  roman: string;
  hi: string;
  ur: string;
}

interface LanguageContextType {
  lang: ScriptLang;
  setLang: (lang: ScriptLang) => void;
  isRTL: boolean;
  t: (text: MultiScriptText) => string;
  scriptClass: string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<ScriptLang>("en");

  const isRTL = lang === "ur";
  const scriptClass =
    lang === "ur"
      ? "font-urdu leading-[2.4] text-right"
      : lang === "hi"
        ? "font-hindi leading-relaxed"
        : "font-sans leading-relaxed";

  const t = (text: MultiScriptText) => text[lang] || text.en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, isRTL, t, scriptClass }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
