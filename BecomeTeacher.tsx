"use client";

import Link from "next/link";
import {
  UserCircle,
  BookMarked,
  Clock,
  CalendarCheck,
  MessagesSquare,
  LayoutDashboard,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Wallet,
} from "lucide-react";

const steps = [
  {
    icon: UserCircle,
    title: "Create your profile",
    description: "Sign up in minutes and build a standout teacher profile with your credentials.",
  },
  {
    icon: BookMarked,
    title: "Add your subjects",
    description: "Choose the subjects you teach, set your level, and craft a compelling bio.",
  },
  {
    icon: Clock,
    title: "Share your experience",
    description: "Highlight your degrees, certifications and teaching philosophy.",
  },
  {
    icon: CalendarCheck,
    title: "Set your schedule",
    description: "Define your available hours and preferred teaching format.",
  },
  {
    icon: MessagesSquare,
    title: "Connect with students",
    description: "Receive connection requests, chat and arrange trial lessons.",
  },
  {
    icon: LayoutDashboard,
    title: "Manage sessions",
    description: "Track lessons, progress, payments and reviews in one dashboard.",
  },
];

const perks = [
  { icon: TrendingUp, label: "Grow your personal brand and reach global students" },
  { icon: Wallet, label: "Set your own rates and earn doing what you love" },
  { icon: CheckCircle2, label: "Verified teacher badge & trust system" },
];

export function BecomeTeacher() {
  return (
    <section id="share" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      {/* Gradient background */}
      <div className="absolute inset-0 -z-10 gradient-soft dark:bg-none" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-brand-200/40 via-lavender-200/30 to-transparent blur-3xl dark:from-brand-900/20 dark:via-lavender-900/20" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
          {/* Left content */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-lavender-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-lavender-700 shadow-soft dark:border-lavender-800/40 dark:bg-slate-900 dark:text-lavender-300">
              <BookMarked className="h-3 w-3" /> Share Your Knowledge
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Turn your expertise into a <span className="gradient-text">thriving career</span>
            </h2>
            <p className="mt-5 text-lg text-slate-600 dark:text-slate-300">
              Join thousands of educators on EduConnect. Build your profile, set your own schedule,
              and connect with students eager to learn from someone like you.
            </p>

            <ul className="mt-6 space-y-3">
              {perks.map((p) => (
                <li key={p.label} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full gradient-brand text-white">
                    <p.icon className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </div>
                  <span className="text-slate-700 dark:text-slate-200">{p.label}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/become-teacher"
                className="group inline-flex items-center gap-2 rounded-2xl gradient-brand px-6 py-3.5 text-base font-semibold text-white shadow-premium transition-all hover:brightness-110"
              >
                Start teaching today
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-base font-semibold text-slate-900 shadow-soft transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
              >
                Learn more
              </Link>
            </div>

            {/* Teacher testimonial */}
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 font-bold text-white">
                  AK
                </div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Anna Kuznetsova</p>
                  <p className="text-xs text-slate-500">English Teacher · 3 years on EduConnect</p>
                </div>
              </div>
              <p className="mt-3 text-sm italic leading-relaxed text-slate-600 dark:text-slate-300">
                &ldquo;EduConnect transformed my freelance tutoring. I now have students from 14
                countries and earn 3× more than before. The tools are gorgeous and the community is
                incredible.&rdquo;
              </p>
            </div>
          </div>

          {/* Right: steps grid */}
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-white/60 to-lavender-50/30 blur-xl dark:from-slate-900/60" />
            <div className="grid gap-4 sm:grid-cols-2">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.title}
                    className="group relative rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="absolute right-4 top-4 text-xs font-bold text-slate-300 dark:text-slate-700">
                      0{i + 1}
                    </div>
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-lavender-500 text-white shadow-premium">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{s.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
