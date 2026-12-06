"use client";

import Link from "next/link";
import { Rocket, Shield, Globe2, Heart, Sparkles } from "lucide-react";

const values = [
  { icon: Rocket, title: "Our Mission", text: "Empower every person to unlock their potential through great teachers and great learning experiences." },
  { icon: Shield, title: "Our Promise", text: "Safe, trusted, verified. Every teacher goes through a rigorous identity and background check." },
  { icon: Globe2, title: "Global Community", text: "Connect across 80+ countries. Learn in English, Uzbek, Russian and many more languages." },
  { icon: Heart, title: "Human First", text: "We build for real people — parents, students, teachers — and their real learning journeys." },
];

export function AboutCTA() {
  return (
    <>
      {/* About */}
      <section id="about" className="relative bg-slate-50/60 py-20 dark:bg-slate-900/30 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 dark:border-brand-800/40 dark:bg-brand-900/20 dark:text-brand-300">
                <Sparkles className="h-3 w-3" /> About EduConnect
              </span>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                Building the world's most <span className="gradient-text">human learning platform</span>
              </h2>
              <p className="mt-5 text-lg text-slate-600 dark:text-slate-300">
                EduConnect was born from a simple belief: everyone deserves access to a great
                teacher. We've built a platform where expertise meets curiosity, where connections
                turn into mentorships, and where learning feels joyful — not like a chore.
              </p>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
                From Boston to Bukhara, from Tokyo to Tashkent, our community of 50,000+ learners
                and 2,400+ teachers proves that great education knows no borders.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-soft transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
                >
                  Learn our story →
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl gradient-brand px-5 py-2.5 text-sm font-semibold text-white shadow-premium transition-all hover:brightness-110"
                >
                  Get in touch
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <div
                    key={v.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-lavender-500 text-white shadow-premium">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {v.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {v.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl gradient-brand p-10 shadow-premium sm:p-16">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute inset-0 bg-dots opacity-20" />

            <div className="relative mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                Ready to start your learning journey?
              </h2>
              <p className="mt-5 text-lg text-white/90">
                Join EduConnect today and connect with teachers and students from around the world.
                It's free to get started.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-3.5 text-base font-bold text-brand-700 shadow-xl transition-all hover:bg-white/90"
                >
                  <Rocket className="h-5 w-5" />
                  Get started free
                </Link>
                <Link
                  href="#share"
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/40 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
                >
                  I'm a teacher
                </Link>
              </div>
              <p className="mt-6 text-sm text-white/80">
                No credit card required · Cancel anytime · 30-day money back guarantee
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
