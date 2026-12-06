"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

type Theme = "light" | "dark";
type Language = "en" | "uz" | "ru";

interface AppContextValue {
  theme: Theme;
  language: Language;
  setTheme: (t: Theme) => void;
  setLanguage: (l: Language) => void;
  toggleTheme: () => void;
  t: (key: string) => string;
}

const AppContext = createContext<AppContextValue | null>(null);

const translations: Record<Language, Record<string, string>> = {
  en: {
    "nav.home": "Home",
    "nav.subjects": "Subjects",
    "nav.findTeachers": "Find Teachers",
    "nav.findStudents": "Find Students",
    "nav.features": "Features",
    "nav.about": "About Us",
    "nav.login": "Log in",
    "nav.signup": "Sign up",
  },
  uz: {
    "nav.home": "Bosh sahifa",
    "nav.subjects": "Fanlar",
    "nav.findTeachers": "Ustozlarni topish",
    "nav.findStudents": "O'quvchilarni topish",
    "nav.features": "Imkoniyatlar",
    "nav.about": "Biz haqimizda",
    "nav.login": "Kirish",
    "nav.signup": "Ro'yxatdan o'tish",
  },
  ru: {
    "nav.home": "Главная",
    "nav.subjects": "Предметы",
    "nav.findTeachers": "Найти учителя",
    "nav.findStudents": "Найти ученика",
    "nav.features": "Возможности",
    "nav.about": "О нас",
    "nav.login": "Войти",
    "nav.signup": "Регистрация",
  },
};

export function AppProviders({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const savedTheme = (typeof window !== "undefined" && localStorage.getItem("ec-theme")) as Theme | null;
    const savedLang = (typeof window !== "undefined" && localStorage.getItem("ec-lang")) as Language | null;
    if (savedTheme === "light" || savedTheme === "dark") setThemeState(savedTheme);
    if (savedLang === "en" || savedLang === "uz" || savedLang === "ru") setLanguageState(savedLang);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    if (typeof window !== "undefined") localStorage.setItem("ec-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("ec-lang", language);
  }, [language]);

  const value = useMemo<AppContextValue>(
    () => ({
      theme,
      language,
      setTheme: setThemeState,
      setLanguage: setLanguageState,
      toggleTheme: () => setThemeState((p) => (p === "light" ? "dark" : "light")),
      t: (key: string) => translations[language][key] ?? key,
    }),
    [theme, language],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProviders");
  return ctx;
}
