"use client";

import Link from "next/link";
import {
  Languages,
  BookOpen,
  Calculator,
  Atom,
  FlaskConical,
  Dna,
  Globe2,
  Feather,
  Code2,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import type { ComponentType } from "react";

interface Subject {
  name: string;
  icon: ComponentType<{ className?: string }>;
  gradient: string;
  bgSoft: string;
  iconColor: string;
  description: string;
  count: number;
  slug: string;
}

const subjects: Subject[] = [
  {
    name: "English Language",
    icon: Languages,
    gradient: "from-blue-500 to-sky-500",
    bgSoft: "bg-blue-50 dark:bg-blue-950/40",
    iconColor: "text-blue-600 dark:text-blue-400",
    description: "Master grammar, vocabulary, speaking and writing.",
    count: 342,
    slug: "english",
  },
  {
    name: "History",
    icon: BookOpen,
    gradient: "from-amber-500 to-orange-500",
    bgSoft: "bg-amber-50 dark:bg-amber-950/40",
    iconColor: "text-amber-600 dark:text-amber-400",
    description: "Explore world events, civilizations and cultures.",
    count: 186,
    slug: "history",
  },
  {
    name: "Mathematics",
    icon: Calculator,
    gradient: "from-indigo-500 to-blue-600",
    bgSoft: "bg-indigo-50 dark:bg-indigo-950/40",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    description: "From arithmetic to calculus and beyond.",
    count: 428,
    slug: "mathematics",
  },
  {
    name: "Physics",
    icon: Atom,
    gradient: "from-cyan-500 to-blue-500",
    bgSoft: "bg-cyan-50 dark:bg-cyan-950/40",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    description: "Understand the laws of the universe.",
    count: 215,
    slug: "physics",
  },
  {
    name: "Chemistry",
    icon: FlaskConical,
    gradient: "from-emerald-500 to-teal-500",
    bgSoft: "bg-emerald-50 dark:bg-emerald-950/40",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    description: "Elements, reactions and molecular science.",
    count: 174,
    slug: "chemistry",
  },
  {
    name: "Biology",
    icon: Dna,
    gradient: "from-green-500 to-emerald-500",
    bgSoft: "bg-green-50 dark:bg-green-950/40",
    iconColor: "text-green-600 dark:text-green-400",
    description: "Study life, organisms and ecosystems.",
    count: 198,
    slug: "biology",
  },
  {
    name: "Geography",
    icon: Globe2,
    gradient: "from-sky-500 to-cyan-500",
    bgSoft: "bg-sky-50 dark:bg-sky-950/40",
    iconColor: "text-sky-600 dark:text-sky-400",
    description: "Maps, climates, cultures and our planet.",
    count: 128,
    slug: "geography",
  },
  {
    name: "Literature",
    icon: Feather,
    gradient: "from-rose-500 to-pink-500",
    bgSoft: "bg-rose-50 dark:bg-rose-950/40",
    iconColor: "text-rose-600 dark:text-rose-400",
    description: "Classic and modern literary masterpieces.",
    count: 152,
    slug: "literature",
  },
  {
    name: "Computer Science",
    icon: Code2,
    gradient: "from-violet-500 to-purple-600",
    bgSoft: "bg-violet-50 dark:bg-violet-950/40",
    iconColor: "text-violet-600 dark:text-violet-400",
    description: "Programming, algorithms, AI and more.",
    count: 389,
    slug: "computer-science",
  },
  {
    name: "Other Subjects",
    icon: Sparkles,
    gradient: "from-fuchsia-500 to-lavender-500",
    bgSoft: "bg-fuchsia-50 dark:bg-fuchsia-950/40",
    iconColor: "text-fuchsia-600 dark:text-fuchsia-400",
    description: "Art, music, philosophy, languages & more.",
    count: 267,
    slug: "other",
  },
];

export function Subjects() {
  return (
    <section id="subjects" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-lavender-200 bg-lavender-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-lavender-700 dark:border-lavender-800/40 dark:bg-lavender-900/20 dark:text-lavender-300">
            <Sparkles className="h-3 w-3" /> Subjects
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Explore by{" "}
            <span className="gradient-text">Subject</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Browse our curated catalog of academic subjects taught by verified expert teachers from
            around the globe.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {subjects.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.slug}
                href={`/subjects/${s.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-card dark:border-slate-800 dark:bg-slate-900"
              >
                {/* Gradient hover overlay */}
                <div
                  className={`absolute inset-0 -z-0 bg-gradient-to-br ${s.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-[0.06]`}
                />
                <div className="relative flex flex-col">
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${s.bgSoft} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className={`h-6 w-6 ${s.iconColor}`} />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {s.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    {s.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                      {s.count} teachers
                    </span>
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full ${s.bgSoft} ${s.iconColor} transition-all duration-300 group-hover:bg-gradient-to-br group-hover:text-white ${s.gradient.replace("from-", "group-hover:from-").replace(" to-", " group-hover:to-")}`}
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
