"use client";

import { useApp } from "@/context/AppProviders";
import { motion } from "framer-motion";

export function LanguageToggle() {
  const { locale, setLocale } = useApp();
  return (
    <div className="flex rounded-full bg-chocolate/5 p-1 border border-chocolate/10">
      {(["en", "ar"] as const).map((lang) => (
        <button
          key={lang}
          onClick={() => setLocale(lang)}
          className="relative px-3 py-1.5 text-xs font-semibold rounded-full transition-colors"
        >
          {locale === lang && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 bg-turquoise rounded-full"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span
            className={`relative z-10 ${
              locale === lang ? "text-white" : "text-chocolate/70"
            }`}
          >
            {lang === "en" ? "EN" : "عربي"}
          </span>
        </button>
      ))}
    </div>
  );
}
