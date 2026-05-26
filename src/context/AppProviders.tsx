"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { translations, type Locale } from "@/data/translations";

type AppContextType = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (typeof translations)[Locale];
  isAuthenticated: boolean;
  setAuthenticated: (v: boolean) => void;
  onboardingComplete: boolean;
  setOnboardingComplete: (v: boolean) => void;
  role: "trainee" | "manager" | "admin";
  setRole: (r: "trainee" | "manager" | "admin") => void;
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProviders({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const [isAuthenticated, setAuthenticated] = useState(false);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [role, setRole] = useState<"trainee" | "manager" | "admin">("trainee");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("safi-lms");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.locale) setLocale(data.locale);
        if (data.isAuthenticated) setAuthenticated(true);
        if (data.onboardingComplete) setOnboardingComplete(true);
        if (data.role) setRole(data.role);
      } catch {
        /* ignore */
      }
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem(
      "safi-lms",
      JSON.stringify({ locale, isAuthenticated, onboardingComplete, role })
    );
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale, isAuthenticated, onboardingComplete, role, mounted]);

  const t = translations[locale];

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        t,
        isAuthenticated,
        setAuthenticated,
        onboardingComplete,
        setOnboardingComplete,
        role,
        setRole,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProviders");
  return ctx;
}
