"use client";

import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GraduationCap, Mail, Lock, User, UserPlus } from "lucide-react";
import type { ComponentType } from "react";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <Header />
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-premium dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-2">
          <div className="relative hidden flex-col justify-between bg-gradient-to-br from-lavender-600 to-brand-600 p-10 text-white lg:flex">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
                  <GraduationCap className="h-5 w-5" strokeWidth={2.4} />
                </div>
                <span className="font-display text-2xl font-bold">EduConnect</span>
              </div>
              <h2 className="mt-14 font-display text-3xl font-bold leading-tight">
                Join 50,000+ learners building their future.
              </h2>
              <p className="mt-4 max-w-sm text-white/85">
                Create your free account and get instant access to world-class teachers, a
                personalized dashboard and a vibrant learning community.
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
              <p className="text-sm italic text-white/95">
                &ldquo;I've learned more in 3 months on EduConnect than a year of traditional
                classes. The teachers are exceptional.&rdquo;
              </p>
              <p className="mt-3 text-xs font-semibold text-white/80">— Sofia W., Student</p>
            </div>
            <div className="pointer-events-none absolute inset-0 bg-dots opacity-20" />
          </div>

          <div className="p-8 sm:p-10">
            <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
              Create your account
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Already have one?{" "}
              <Link href="/login" className="font-semibold text-brand-600 hover:underline">
                Log in
              </Link>
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button className="rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                I'm a student
              </button>
              <button className="rounded-xl gradient-brand py-2.5 text-sm font-semibold text-white shadow-premium">
                I'm a teacher
              </button>
            </div>

            <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-3">
                <Field icon={User} label="First name" type="text" placeholder="Jane" />
                <Field icon={User} label="Last name" type="text" placeholder="Doe" />
              </div>
              <Field icon={Mail} label="Email" type="email" placeholder="you@example.com" />
              <Field icon={Lock} label="Password" type="password" placeholder="Create a password" />

              <label className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                <input type="checkbox" className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600" />
                <span>
                  I agree to the{" "}
                  <a href="#" className="font-semibold text-brand-600">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="font-semibold text-brand-600">
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl gradient-brand py-3 text-sm font-semibold text-white shadow-premium transition-all hover:brightness-110"
              >
                <UserPlus className="h-4 w-4" /> Create account
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  type,
  placeholder,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  type: string;
  placeholder: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
        {label}
      </label>
      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 focus-within:border-brand-400 dark:border-slate-700 dark:bg-slate-800">
        <Icon className="h-4 w-4 text-slate-400" />
        <input
          type={type}
          placeholder={placeholder}
          className="w-full border-0 bg-transparent text-sm outline-none placeholder:text-slate-400 dark:text-white"
        />
      </div>
    </div>
  );
}
