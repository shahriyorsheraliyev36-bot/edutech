"use client";

import Link from "next/link";
import {
  Search,
  Target,
  Send,
  Handshake,
  Sparkles,
  BookOpen,
  Trophy,
  Globe,
  Calendar,
  Filter,
  User,
} from "lucide-react";

const studentProfiles = [
  {
    name: "Alex Johnson",
    age: 17,
    goal: "Prepare for SAT Math & AP Physics",
    subject: "Mathematics · Physics",
    level: "Advanced",
    avatarGradient: "from-blue-400 to-indigo-500",
    initials: "AJ",
    country: "USA",
    availability: "Weekday evenings",
    tag: "Exam prep",
  },
  {
    name: "Yuki Tanaka",
    age: 22,
    goal: "Learn conversational English for IELTS 7.0+",
    subject: "English Language",
    level: "Intermediate",
    avatarGradient: "from-rose-400 to-pink-500",
    initials: "YT",
    country: "Japan",
    availability: "Flexible",
    tag: "Language",
  },
  {
    name: "Carlos Mendes",
    age: 19,
    goal: "Master Python & Data Structures for CS major",
    subject: "Computer Science",
    level: "Beginner",
    avatarGradient: "from-violet-400 to-purple-600",
    initials: "CM",
    country: "Brazil",
    availability: "Weekends",
    tag: "University prep",
  },
  {
    name: "Amina Hassan",
    age: 15,
    goal: "Get top grades in IGCSE Chemistry & Biology",
    subject: "Chemistry · Biology",
    level: "Intermediate",
    avatarGradient: "from-emerald-400 to-teal-500",
    initials: "AH",
    country: "UAE",
    availability: "After school",
    tag: "School help",
  },
];

const howItWorks = [
  {
    icon: Search,
    title: "Search for students",
    description: "Browse student profiles by subject, learning goal or level.",
  },
  {
    icon: Filter,
    title: "Filter by goals",
    description: "Find exam prep, hobby learning, career switchers, and more.",
  },
  {
    icon: Send,
    title: "Send connection requests",
    description: "Pitch a short intro and propose a trial lesson to get started.",
  },
  {
    icon: Handshake,
    title: "Build learning partnerships",
    description: "Create long-term mentorships and watch your students grow.",
  },
];

export function FindStudents() {
  return (
    <section id="students" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 dark:border-brand-800/40 dark:bg-brand-900/20 dark:text-brand-300">
            <Target className="h-3 w-3" /> For Teachers
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Discover motivated{" "}
            <span className="gradient-text">students</span> ready to learn
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Whether you specialize in school support, exam prep or career skills, connect with
            learners actively looking for teachers like you.
          </p>
        </div>

        {/* How it works */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="absolute right-4 top-4 font-display text-4xl font-extrabold text-slate-100 dark:text-slate-800">
                  {i + 1}
                </div>
                <div className="relative">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl gradient-brand text-white shadow-premium">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {s.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Student profiles preview */}
        <div className="mt-16">
          <div className="mb-8 flex items-end justify-between">
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Recent students looking for teachers
            </h3>
            <Link
              href="/students"
              className="hidden items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400 sm:inline-flex"
            >
              View all <span>→</span>
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {studentProfiles.map((s) => (
              <div
                key={s.name}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all hover:shadow-card dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-start sm:gap-5"
              >
                <div className="relative shrink-0">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${s.avatarGradient} text-base font-bold text-white shadow-lg`}
                  >
                    {s.initials}
                  </div>
                </div>
                <div className="mt-4 flex-1 sm:mt-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {s.name}
                    </h4>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      <User className="h-3 w-3" /> {s.age} yrs
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      <Globe className="h-3 w-3" /> {s.country}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
                    <span className="font-medium">Goal:</span> {s.goal}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">
                      <BookOpen className="h-3 w-3" /> {s.subject}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-lavender-50 px-2 py-0.5 text-[11px] font-semibold text-lavender-700 dark:bg-lavender-900/30 dark:text-lavender-300">
                      <Trophy className="h-3 w-3" /> {s.level}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                      <Calendar className="h-3 w-3" /> {s.availability}
                    </span>
                    <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
                      {s.tag}
                    </span>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg gradient-brand px-3 py-2 text-sm font-semibold text-white shadow-premium transition-all hover:brightness-110 sm:flex-none">
                      <Send className="h-3.5 w-3.5" />
                      Send request
                    </button>
                    <button className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:border-brand-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      View profile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center sm:hidden">
            <Link
              href="/students"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              Browse all students <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
