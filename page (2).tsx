"use client";

import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GraduationCap, Mail, Lock, LogIn } from "lucide-react";
import type { ComponentType } from "react";

// Note: metadata is handled in a separate server wrapper if needed; this is a client page.

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <Header />
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-premium dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-2">
          {/* Left panel */}
          <div className="relative hidden flex-col justify-between gradient-brand p-10 text-white lg:flex">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
                  <GraduationCap className="h-5 w-5" strokeWidth={2.4} />
                </div>
                <span className="font-display text-2xl font-bold">EduConnect</span>
              </div>
              <h2 className="mt-14 font-display text-3xl font-bold leading-tight">
                Welcome back.
                <br />
                Your next lesson awaits.
              </h2>
              <p className="mt-4 max-w-sm text-white/85">
                Log in to continue your learning journey, manage upcoming lessons and connect with
                your teachers.
              </p>
            </div>
            <div className="space-y-3">
              <Feature text="Pick up where you left off across devices" />
              <Feature text="See new messages and lesson updates" />
              <Feature text="Track your progress and streaks" />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-dots opacity-20" />
          </div>

          {/* Right: form */}
          <div className="p-8 sm:p-10">
            <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
              Log in
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              New here?{" "}
              <Link href="/signup" className="font-semibold text-brand-600 hover:underline">
                Create an account
              </Link>
            </p>

            <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
              <Field icon={Mail} label="Email" type="email" placeholder="you@example.com" />
              <Field icon={Lock} label="Password" type="password" placeholder="••••••••" />
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-brand-600" />
                  Remember me
                </label>
                <a className="font-medium text-brand-600 hover:underline" href="#">
                  Forgot password?
                </a>
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl gradient-brand py-3 text-sm font-semibold text-white shadow-premium transition-all hover:brightness-110"
              >
                <LogIn className="h-4 w-4" /> Log in
              </button>
            </form>

            <div className="my-6 flex items-center gap-3 text-xs text-slate-400">
              <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
              OR CONTINUE WITH
              <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                Google
              </button>
              <button className="rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                Apple
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Feature({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2 text-sm text-white/90">
      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">✓</div>
      {text}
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
