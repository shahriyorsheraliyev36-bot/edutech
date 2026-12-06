"use client";

import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sofia Williams",
    role: "High school student",
    text: "EduConnect completely changed how I learn. I went from a C to an A in math in just 3 months, and I actually look forward to my lessons now.",
    avatarGradient: "from-rose-400 to-pink-500",
    initials: "SW",
    rating: 5,
    country: "🇺🇸 USA",
  },
  {
    name: "Dmitry Petrov",
    role: "Computer Science teacher",
    text: "I've tried multiple tutoring platforms. EduConnect is by far the best designed — the tools help me focus on teaching, not admin. My student base grew 4× in a year.",
    avatarGradient: "from-indigo-400 to-blue-500",
    initials: "DP",
    rating: 5,
    country: "🇷🇺 Russia",
  },
  {
    name: "Nodira Karimova",
    role: "University applicant",
    text: "I found the perfect IELTS coach here and scored 8.0. The messaging, scheduling and video tools all work flawlessly. Highly recommended!",
    avatarGradient: "from-violet-400 to-purple-600",
    initials: "NK",
    rating: 5,
    country: "🇺🇿 Uzbekistan",
  },
  {
    name: "James O'Connor",
    role: "Parent",
    text: "As a parent, I love the transparency — I can see progress reports, teacher reviews and session history. My son's grades and confidence have soared.",
    avatarGradient: "from-amber-400 to-orange-500",
    initials: "JO",
    rating: 5,
    country: "🇮🇪 Ireland",
  },
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-200/30 via-lavender-200/30 to-transparent blur-3xl" />
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:border-amber-800/40 dark:bg-amber-900/20 dark:text-amber-300">
            <Star className="h-3 w-3" fill="currentColor" /> Loved worldwide
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Trusted by <span className="gradient-text">learners & educators</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Don't just take our word for it — here's what students, parents and teachers say about
            their experience on EduConnect.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card dark:border-slate-800 dark:bg-slate-900"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-brand-100 dark:text-brand-900/40" />
              <div className="flex items-center gap-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-200">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${t.avatarGradient} text-sm font-bold text-white`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">
                    {t.role} · {t.country}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
