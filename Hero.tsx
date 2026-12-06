"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, BookOpen, UserPlus, PlayCircle, Star, Users, Award } from "lucide-react";

const stats = [
  { icon: Users, value: "50K+", label: "Active Students" },
  { icon: Award, value: "2,400+", label: "Expert Teachers" },
  { icon: Star, value: "4.9/5", label: "Average Rating" },
  { icon: BookOpen, value: "120+", label: "Subjects" },
];

function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Soft gradient glow */}
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-brand-200/50 via-lavender-200/40 to-brand-100/30 blur-3xl" />

      {/* Main illustration card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white p-6 shadow-premium">
        <svg viewBox="0 0 520 420" className="h-auto w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#eff6ff" />
              <stop offset="50%" stopColor="#f5f3ff" />
              <stop offset="100%" stopColor="#faf5ff" />
            </linearGradient>
            <linearGradient id="blueGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
            <linearGradient id="purpleGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c4b5fd" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
            <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fed7aa" />
              <stop offset="100%" stopColor="#fdba74" />
            </linearGradient>
          </defs>

          {/* Backdrop */}
          <rect x="0" y="0" width="520" height="420" rx="24" fill="url(#bgGrad)" />

          {/* Decorative blobs */}
          <circle cx="80" cy="70" r="50" fill="#dbeafe" opacity="0.8" />
          <circle cx="450" cy="360" r="70" fill="#e9d5ff" opacity="0.7" />
          <circle cx="460" cy="80" r="28" fill="#bfdbfe" opacity="0.6" />

          {/* Laptop base */}
          <rect x="100" y="260" width="320" height="18" rx="6" fill="#1e293b" />
          <rect x="130" y="150" width="260" height="170" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          {/* Laptop screen content */}
          <rect x="140" y="160" width="240" height="120" rx="6" fill="url(#blueGrad)" />
          <text x="260" y="195" textAnchor="middle" fill="white" fontSize="16" fontWeight="700" fontFamily="sans-serif">
            Welcome to EduConnect
          </text>
          <rect x="160" y="215" width="90" height="28" rx="6" fill="white" opacity="0.95" />
          <rect x="260" y="215" width="110" height="28" rx="6" fill="white" opacity="0.95" />
          <text x="205" y="233" textAnchor="middle" fill="#2563eb" fontSize="11" fontWeight="700">
            Join Class
          </text>
          <text x="315" y="233" textAnchor="middle" fill="#7c3aed" fontSize="11" fontWeight="700">
            Browse Courses
          </text>
          <rect x="160" y="252" width="210" height="20" rx="5" fill="white" opacity="0.7" />

          {/* Student character */}
          {/* Head */}
          <circle cx="260" cy="115" r="42" fill="url(#skinGrad)" />
          {/* Hair */}
          <path
            d="M220 110 Q220 68 260 68 Q300 68 300 108 Q295 95 275 90 Q250 88 230 98 Q222 103 220 110 Z"
            fill="#1e293b"
          />
          {/* Face */}
          <circle cx="247" cy="118" r="3.5" fill="#1e293b" />
          <circle cx="273" cy="118" r="3.5" fill="#1e293b" />
          <path d="M250 132 Q260 140 270 132" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Shirt */}
          <path
            d="M218 155 Q225 148 260 148 Q295 148 302 155 L310 200 Q260 210 210 200 Z"
            fill="url(#purpleGrad)"
          />
          <circle cx="260" cy="170" r="6" fill="white" opacity="0.9" />

          {/* Floating book */}
          <g className="animate-float" style={{ transformOrigin: "100px 230px" }}>
            <rect x="60" y="215" width="60" height="42" rx="4" fill="#ffffff" stroke="#7c3aed" strokeWidth="2" />
            <line x1="90" y1="215" x2="90" y2="257" stroke="#7c3aed" strokeWidth="1.5" />
            <line x1="70" y1="228" x2="85" y2="228" stroke="#c4b5fd" strokeWidth="2" strokeLinecap="round" />
            <line x1="70" y1="238" x2="85" y2="238" stroke="#c4b5fd" strokeWidth="2" strokeLinecap="round" />
            <line x1="95" y1="228" x2="110" y2="228" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />
            <line x1="95" y1="238" x2="110" y2="238" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Floating pencil */}
          <g className="animate-float-slow" style={{ transformOrigin: "430px 170px" }}>
            <rect x="400" y="150" width="8" height="60" rx="1" fill="#fbbf24" transform="rotate(25 404 180)" />
            <polygon points="400,210 412,210 406,225" fill="#1e293b" transform="rotate(25 406 217)" />
            <rect x="400" y="145" width="8" height="10" rx="1" fill="#ef4444" transform="rotate(25 404 150)" />
          </g>

          {/* Graduation cap floating */}
          <g className="animate-float" style={{ transformOrigin: "420px 250px" }}>
            <polygon points="390,240 440,220 490,240 440,260" fill="#1e293b" />
            <rect x="438" y="220" width="4" height="20" fill="#1e293b" />
            <circle cx="440" cy="212" r="5" fill="#fbbf24" />
          </g>

          {/* Video call mini-card */}
          <g className="animate-float-slow" style={{ transformOrigin: "90px 100px" }}>
            <rect x="40" y="60" width="110" height="70" rx="12" fill="white" stroke="#e2e8f0" strokeWidth="2" />
            <circle cx="65" cy="88" r="14" fill="#dbeafe" />
            <circle cx="65" cy="82" r="5" fill="#2563eb" />
            <path d="M55 97 Q65 108 75 97" stroke="#2563eb" strokeWidth="2" fill="none" strokeLinecap="round" />
            <rect x="88" y="78" width="52" height="6" rx="3" fill="#cbd5e1" />
            <rect x="88" y="90" width="38" height="5" rx="2.5" fill="#e2e8f0" />
            <circle cx="135" cy="115" r="10" fill="#10b981" />
            <path d="M132 115 l2 2 l4 -4" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Progress/achievement badge */}
          <g>
            <circle cx="420" cy="340" r="36" fill="white" stroke="#e2e8f0" strokeWidth="2" />
            <circle cx="420" cy="340" r="28" fill="url(#purpleGrad)" />
            <path d="M408 340 l8 8 l16 -18" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>

      {/* Floating rating card */}
      <div className="absolute -left-4 top-10 hidden animate-float rounded-2xl border border-slate-200/60 bg-white p-3 shadow-card sm:block">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            <div className="h-7 w-7 rounded-full border-2 border-white bg-gradient-to-br from-amber-300 to-orange-400" />
            <div className="h-7 w-7 rounded-full border-2 border-white bg-gradient-to-br from-blue-400 to-indigo-500" />
            <div className="h-7 w-7 rounded-full border-2 border-white bg-gradient-to-br from-purple-400 to-pink-500" />
          </div>
          <div>
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-[11px] font-medium text-slate-600">Trusted by 50K+ learners</p>
          </div>
        </div>
      </div>

      {/* Floating "Live Class" badge */}
      <div className="absolute -right-4 bottom-16 hidden animate-float-slow rounded-2xl border border-slate-200/60 bg-white p-3 shadow-card sm:block">
        <div className="flex items-center gap-2">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-red-50">
            <PlayCircle className="h-5 w-5 text-red-500" fill="currentColor" />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white animate-pulse" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-900">Live Class</p>
            <p className="text-[11px] text-slate-500">Mathematics · Starting now</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const [search, setSearch] = useState("");

  return (
    <section id="home" className="relative overflow-hidden pt-10 pb-20 sm:pt-14 lg:pt-20 lg:pb-28">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-200/40 via-lavender-200/30 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -right-40 top-40 -z-10 h-80 w-80 rounded-full bg-lavender-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-brand-100/50 blur-3xl" />

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Left column */}
        <div className="flex flex-col justify-center">
          <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-brand-200/80 bg-brand-50/70 px-3 py-1.5 text-xs font-medium text-brand-700 dark:border-brand-800/40 dark:bg-brand-900/20 dark:text-brand-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
            </span>
            New: AI-powered study planner is here
          </div>

          <h1 className="font-display text-balance text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-[64px]">
            Learn, Teach,{" "}
            <span className="gradient-text">Grow Together!</span>
          </h1>

          <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Connect with expert teachers and motivated students worldwide. Discover personalized
            learning journeys, master new subjects, and build a thriving knowledge community — all
            in one beautiful platform.
          </p>

          {/* Search bar */}
          <div className="mt-8 w-full max-w-xl">
            <div className="group flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-card transition-all focus-within:border-brand-400 focus-within:shadow-premium dark:border-slate-800 dark:bg-slate-900">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400">
                <Search className="h-5 w-5" />
              </div>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="text"
                placeholder="Search for a subject or teacher..."
                className="flex-1 border-0 bg-transparent text-base text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
              />
              <button className="hidden rounded-xl gradient-brand px-5 py-2.5 text-sm font-semibold text-white shadow-premium transition-all hover:brightness-110 sm:block">
                Search
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>Popular:</span>
              {["Mathematics", "English", "Python", "Physics", "History"].map((p) => (
                <button
                  key={p}
                  onClick={() => setSearch(p)}
                  className="rounded-full border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-600 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-brand-700 dark:hover:bg-brand-900/30"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="#subjects"
              className="group inline-flex items-center gap-2 rounded-2xl gradient-brand px-6 py-3.5 text-base font-semibold text-white shadow-premium transition-all hover:brightness-110 hover:shadow-xl"
            >
              <BookOpen className="h-5 w-5" />
              Start Learning
              <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href="#share"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-base font-semibold text-slate-900 shadow-soft transition-all hover:border-lavender-300 hover:bg-lavender-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-lavender-700 dark:hover:bg-slate-800"
            >
              <UserPlus className="h-5 w-5 text-lavender-600 dark:text-lavender-400" />
              Become a Teacher
            </Link>
          </div>

          {/* Trust / stats */}
          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-slate-200 pt-8 sm:grid-cols-4 dark:border-slate-800">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col">
                <div className="flex items-center gap-2">
                  <s.icon className="h-4 w-4 text-brand-500" />
                  <span className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {s.value}
                  </span>
                </div>
                <span className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="flex items-center justify-center">
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}
