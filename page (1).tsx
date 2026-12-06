import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DashboardPreview } from "@/components/Dashboard";
import {
  BookOpen,
  Users,
  LineChart,
  CalendarDays,
  Heart,
  MessageSquare,
  Bell,
  Settings,
  LogOut,
  CheckCircle2,
} from "lucide-react";

export const metadata = { title: "Student Dashboard | EduConnect" };

const navItems = [
  { icon: BookOpen, label: "My Courses", active: true },
  { icon: Users, label: "My Teachers" },
  { icon: LineChart, label: "Progress" },
  { icon: CalendarDays, label: "Schedule" },
  { icon: Heart, label: "Saved" },
  { icon: MessageSquare, label: "Messages", badge: 3 },
];

const courses = [
  { name: "Advanced Mathematics", teacher: "Dr. Sarah Mitchell", progress: 78, color: "from-indigo-500 to-blue-600" },
  { name: "Python for Beginners", teacher: "Michael Chen", progress: 45, color: "from-violet-500 to-purple-600" },
  { name: "IELTS Preparation", teacher: "Emma Rodriguez", progress: 92, color: "from-blue-500 to-sky-500" },
  { name: "Classical Physics", teacher: "Prof. David Okonkwo", progress: 30, color: "from-cyan-500 to-teal-500" },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <Header />
      <main className="flex-1">
        <DashboardPreview />
        <section className="pb-20">
          <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            {/* Sidebar */}
            <aside className="lg:col-span-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-pink-500 font-bold text-white">
                    SW
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">Sofia Williams</p>
                    <p className="text-xs text-slate-500">Student · Premium</p>
                  </div>
                </div>
                <nav className="mt-4 space-y-1">
                  {navItems.map((n) => {
                    const Icon = n.icon;
                    return (
                      <button
                        key={n.label}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                          n.active
                            ? "gradient-brand text-white shadow-premium"
                            : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4" /> {n.label}
                        </span>
                        {n.badge && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                            {n.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
                <div className="mt-4 space-y-1 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <button className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                    <Bell className="h-4 w-4" /> Notifications
                  </button>
                  <button className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                    <Settings className="h-4 w-4" /> Settings
                  </button>
                  <button className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
                    <LogOut className="h-4 w-4" /> Log out
                  </button>
                </div>
              </div>
            </aside>

            {/* Main content */}
            <div className="space-y-6 lg:col-span-9">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    My Courses
                  </h2>
                  <button className="text-sm font-semibold text-brand-600">View all</button>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {courses.map((c) => (
                    <div
                      key={c.name}
                      className="rounded-xl border border-slate-100 p-4 transition-colors hover:border-brand-200 hover:bg-brand-50/40 dark:border-slate-800 dark:hover:border-brand-900 dark:hover:bg-brand-950/20"
                    >
                      <div className="flex items-start justify-between">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${c.color} text-white shadow-md`}
                        >
                          <BookOpen className="h-5 w-5" />
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" /> Active
                        </span>
                      </div>
                      <h3 className="mt-3 font-semibold text-slate-900 dark:text-white">{c.name}</h3>
                      <p className="text-xs text-slate-500">{c.teacher}</p>
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
                          <span>Progress</span>
                          <span className="font-bold text-slate-900 dark:text-white">{c.progress}%</span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${c.color}`}
                            style={{ width: `${c.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
