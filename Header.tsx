"use client";

import { useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Menu,
  X,
  Globe,
  Moon,
  Sun,
  LogIn,
  UserPlus,
  ChevronDown,
} from "lucide-react";
import { useApp } from "./AppProviders";

const navItems = [
  { labelKey: "nav.home", href: "#home" },
  { labelKey: "nav.subjects", href: "#subjects" },
  { labelKey: "nav.findTeachers", href: "#teachers" },
  { labelKey: "nav.findStudents", href: "#students" },
  { labelKey: "nav.features", href: "#features" },
  { labelKey: "nav.about", href: "#about" },
];

const languages = [
  { code: "en" as const, label: "English" },
  { code: "uz" as const, label: "O'zbekcha" },
  { code: "ru" as const, label: "Русский" },
];

export function Header() {
  const { theme, language, setLanguage, toggleTheme, t } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/60 bg-white/80 backdrop-blur-lg dark:border-slate-800/60 dark:bg-slate-950/80">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl gradient-brand shadow-premium">
            <GraduationCap className="h-5 w-5 text-white" strokeWidth={2.4} />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Edu<span className="text-brand-600 dark:text-brand-400">Connect</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-brand-300"
            >
              {t(item.labelKey)}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Language */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60"
            >
              <Globe className="h-4 w-4" />
              <span className="uppercase">{language}</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {langOpen && (
              <div
                className="absolute right-0 mt-2 w-40 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-800 dark:bg-slate-900"
                onMouseLeave={() => setLangOpen(false)}
              >
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setLangOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm transition-colors hover:bg-brand-50 dark:hover:bg-slate-800 ${
                      language === lang.code
                        ? "font-semibold text-brand-600 dark:text-brand-400"
                        : "text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {lang.label}
                    {language === lang.code && <span className="text-brand-500">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60"
          >
            {theme === "light" ? <Moon className="h-4.5 w-4.5" /> : <Sun className="h-4.5 w-4.5" />}
          </button>

          {/* Auth buttons desktop */}
          <div className="hidden items-center gap-2 md:flex">
            <Link
              href="/login"
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/60"
            >
              <LogIn className="h-4 w-4" />
              {t("nav.login")}
            </Link>
            <Link
              href="/signup"
              className="flex items-center gap-1.5 rounded-lg gradient-brand px-4 py-2 text-sm font-semibold text-white shadow-premium transition-all hover:shadow-lg hover:brightness-110"
            >
              <UserPlus className="h-4 w-4" />
              {t("nav.signup")}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/60 lg:hidden"
            aria-label="Open menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {t(item.labelKey)}
              </Link>
            ))}
            <div className="my-2 h-px bg-slate-200 dark:bg-slate-800" />
            <div className="flex items-center gap-2 px-3 py-2">
              <Globe className="h-4 w-4 text-slate-500" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as "en" | "uz" | "ru")}
                className="flex-1 rounded-md border border-slate-200 bg-white px-2 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900"
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link
                href="/login"
                className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium dark:border-slate-700"
              >
                <LogIn className="h-4 w-4" />
                {t("nav.login")}
              </Link>
              <Link
                href="/signup"
                className="flex items-center justify-center gap-1.5 rounded-lg gradient-brand px-3 py-2.5 text-sm font-semibold text-white shadow-premium"
              >
                <UserPlus className="h-4 w-4" />
                {t("nav.signup")}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
