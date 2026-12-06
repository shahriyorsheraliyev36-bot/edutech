"use client";

import {
  ShieldCheck,
  UserCircle2,
  Search,
  MessageCircle,
  CalendarClock,
  Heart,
  Star,
  Languages,
  Moon,
  Bell,
  Video,
  BarChart3,
  Sparkles,
  Check,
} from "lucide-react";

const featureGroups = [
  {
    title: "Core Platform",
    items: [
      {
        icon: ShieldCheck,
        title: "Secure authentication",
        description: "End-to-end encrypted accounts with email, Google and Apple sign-in.",
      },
      {
        icon: UserCircle2,
        title: "Teacher & student profiles",
        description: "Rich portfolios with bios, credentials, subjects and verified badges.",
      },
      {
        icon: Search,
        title: "Search & advanced filters",
        description: "Find the perfect match by subject, availability, rating, price and more.",
      },
      {
        icon: Video,
        title: "Built-in video lessons",
        description: "HD video calls with screen sharing, whiteboards and class recordings.",
      },
    ],
  },
  {
    title: "Engagement",
    items: [
      {
        icon: MessageCircle,
        title: "Messaging & notifications",
        description: "Real-time chat, class reminders and smart notification center.",
      },
      {
        icon: CalendarClock,
        title: "Lesson scheduling",
        description: "Calendar sync, automatic timezone handling and rescheduling made easy.",
      },
      {
        icon: Heart,
        title: "Favorites & bookmarks",
        description: "Save teachers, subjects and resources for quick access later.",
      },
      {
        icon: Star,
        title: "Reviews & ratings",
        description: "Transparent feedback system with verified reviews after each class.",
      },
    ],
  },
  {
    title: "Accessibility",
    items: [
      {
        icon: Languages,
        title: "Multilingual support",
        description: "Available in Uzbek, English and Russian — with more languages coming.",
      },
      {
        icon: Moon,
        title: "Light & dark modes",
        description: "Beautifully crafted themes that are easy on the eyes, day or night.",
      },
      {
        icon: Bell,
        title: "Smart reminders",
        description: "Never miss a class with email, push and in-app notifications.",
      },
      {
        icon: BarChart3,
        title: "Progress tracking",
        description: "Visual dashboards show learning milestones and improvement over time.",
      },
    ],
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-slate-50/60 py-20 dark:bg-slate-900/30 sm:py-24 lg:py-28"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-slate-800" />
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-brand-100/50 blur-3xl dark:bg-brand-900/10" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-lavender-100/50 blur-3xl dark:bg-lavender-900/10" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-violet-700 dark:border-violet-800/40 dark:bg-violet-900/20 dark:text-violet-300">
            <Sparkles className="h-3 w-3" /> Features
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Everything you need to <span className="gradient-text">learn & teach</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            A full suite of thoughtful features crafted for both students and teachers — so you can
            focus on what matters most: learning.
          </p>
        </div>

        <div className="mt-16 space-y-14">
          {featureGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-6 font-display text-xl font-semibold text-slate-900 dark:text-white">
                {group.title}
              </h3>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {group.items.map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={feat.title}
                      className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-card dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand-800"
                    >
                      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-lavender-500 text-white shadow-premium transition-transform group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                        {feat.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {feat.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Highlight banner */}
        <div className="mt-20 overflow-hidden rounded-3xl gradient-brand p-8 shadow-premium sm:p-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
                <Sparkles className="h-3 w-3" /> EduConnect Premium
              </span>
              <h3 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
                Unlock your full learning potential
              </h3>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-white/90">
                Go further with unlimited messaging, priority teacher matching, AI study plans,
                ad-free experience and offline class recordings.
              </p>
              <ul className="mt-5 grid gap-2 text-sm text-white/95 sm:grid-cols-2">
                {[
                  "Unlimited lesson bookings",
                  "AI-powered study planner",
                  "Offline class recordings",
                  "Priority 24/7 support",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="h-4 w-4" strokeWidth={3} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm">
                <div className="rounded-2xl border border-white/20 bg-white/15 p-6 backdrop-blur">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-white/80">
                        Premium Plan
                      </p>
                      <p className="mt-1 font-display text-4xl font-extrabold text-white">
                        $12<span className="text-base font-medium text-white/80">/mo</span>
                      </p>
                    </div>
                    <div className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
                      30% off
                    </div>
                  </div>
                  <div className="mt-6 space-y-2 text-sm text-white">
                    <div className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2">
                      <span>Monthly price</span>
                      <span className="font-semibold line-through opacity-60">$18</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2">
                      <span>Your price</span>
                      <span className="font-bold">$12</span>
                    </div>
                  </div>
                  <button className="mt-5 w-full rounded-xl bg-white py-2.5 text-sm font-bold text-brand-700 shadow-lg transition-all hover:bg-white/90">
                    Start free 7-day trial
                  </button>
                  <p className="mt-3 text-center text-[11px] text-white/70">
                    No credit card required · Cancel anytime
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
