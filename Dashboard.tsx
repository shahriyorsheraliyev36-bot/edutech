"use client";

import { BookOpen, Users, LineChart, CalendarDays, Heart, MessageSquare, User as UserIcon } from "lucide-react";

const dashboardItems = [
  { icon: BookOpen, label: "My Courses", count: 8, color: "from-blue-500 to-sky-500" },
  { icon: Users, label: "My Teachers", count: 4, color: "from-violet-500 to-purple-600" },
  { icon: LineChart, label: "Learning Progress", count: "72%", color: "from-emerald-500 to-teal-500" },
  { icon: CalendarDays, label: "Upcoming Lessons", count: 5, color: "from-amber-500 to-orange-500" },
  { icon: Heart, label: "Saved Subjects", count: 12, color: "from-rose-500 to-pink-500" },
  { icon: MessageSquare, label: "Messages", count: 3, color: "from-cyan-500 to-blue-500" },
];

const upcoming = [
  {
    title: "Advanced Algebra",
    teacher: "Dr. Sarah Mitchell",
    time: "Today · 16:00",
    color: "from-indigo-400 to-blue-500",
    initials: "SM",
  },
  {
    title: "Python Fundamentals",
    teacher: "Michael Chen",
    time: "Tomorrow · 10:30",
    color: "from-violet-400 to-purple-600",
    initials: "MC",
  },
  {
    title: "IELTS Speaking",
    teacher: "Emma Rodriguez",
    time: "Wed · 18:00",
    color: "from-blue-400 to-sky-500",
    initials: "ER",
  },
];

export function DashboardPreview() {
  return (
    <section id="dashboard" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:border-emerald-800/40 dark:bg-emerald-900/20 dark:text-emerald-300">
              <LineChart className="h-3 w-3" /> Student Dashboard
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Your personal <span className="gradient-text">learning command center</span>
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              Track courses, message teachers, monitor progress and manage upcoming lessons — all
              from one beautiful, intuitive dashboard built to keep you motivated.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {dashboardItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-200 bg-white p-3 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div
                      className={`mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${item.color} text-white shadow-md`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="text-lg font-bold text-slate-900 dark:text-white">{item.count}</div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {item.label}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <UserIcon className="h-3.5 w-3.5" /> Personal Profile
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <Heart className="h-3.5 w-3.5 text-rose-500" /> Favorites
              </div>
            </div>
          </div>

          {/* Dashboard mockup */}
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-brand-200/40 via-lavender-200/40 to-transparent blur-3xl" />
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-premium dark:border-slate-800 dark:bg-slate-900">
              {/* Top bar */}
              <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/60 px-5 py-3 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <div className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="mx-auto rounded-md bg-white px-3 py-1 text-[10px] font-medium text-slate-500 shadow-inner dark:bg-slate-800 dark:text-slate-400">
                  app.educonnect.io/dashboard
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-500">Welcome back,</p>
                    <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      Sofia Williams 👋
                    </h4>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-pink-500 font-bold text-white">
                    SW
                  </div>
                </div>

                {/* Progress ring */}
                <div className="mt-5 flex items-center gap-4 rounded-2xl bg-gradient-to-br from-brand-50 to-lavender-50 p-4 dark:from-brand-900/20 dark:to-lavender-900/20">
                  <div className="relative h-16 w-16 shrink-0">
                    <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#e0e7ff"
                        strokeWidth="3"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="url(#progressGrad)"
                        strokeWidth="3"
                        strokeDasharray="72, 100"
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="progressGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#2563eb" />
                          <stop offset="100%" stopColor="#a78bfa" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-slate-900 dark:text-white">
                      72%
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Weekly goal almost reached!
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      You have completed 7.2 of 10 hours this week.
                    </p>
                  </div>
                </div>

                {/* Upcoming */}
                <div className="mt-5">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Upcoming lessons
                    </p>
                    <button className="text-xs font-semibold text-brand-600">View all</button>
                  </div>
                  <div className="space-y-2">
                    {upcoming.map((u) => (
                      <div
                        key={u.title}
                        className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-800/50"
                      >
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${u.color} text-xs font-bold text-white`}
                        >
                          {u.initials}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                            {u.title}
                          </p>
                          <p className="truncate text-[11px] text-slate-500">{u.teacher}</p>
                        </div>
                        <span className="shrink-0 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">
                          {u.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating notification */}
            <div className="absolute -left-4 -top-4 hidden animate-float rounded-2xl border border-slate-200 bg-white p-3 shadow-card dark:border-slate-800 sm:block">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
                  <CalendarDays className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-900 dark:text-white">Lesson booked!</p>
                  <p className="text-[10px] text-slate-500">Math · Tomorrow 4PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
