"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Star,
  MapPin,
  Calendar,
  Filter,
  UserPlus,
  ExternalLink,
  Clock,
  Award,
  CheckCircle2,
  Video,
  Users as UsersIcon,
} from "lucide-react";

interface Teacher {
  id: number;
  name: string;
  subject: string;
  subjectColor: string;
  experience: string;
  bio: string;
  rating: number;
  reviews: number;
  hourlyRate: string;
  schedule: string[];
  avatarGradient: string;
  initials: string;
  format: "Online" | "In-person" | "Hybrid";
  verified: boolean;
  country: string;
}

const teachers: Teacher[] = [
  {
    id: 1,
    name: "Dr. Sarah Mitchell",
    subject: "Mathematics",
    subjectColor: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300",
    experience: "12 years",
    bio: "PhD in Applied Mathematics. I make complex concepts simple with visual examples and real-world problems.",
    rating: 4.9,
    reviews: 247,
    hourlyRate: "$32",
    schedule: ["Mon", "Wed", "Fri"],
    avatarGradient: "from-indigo-400 to-blue-500",
    initials: "SM",
    format: "Online",
    verified: true,
    country: "United Kingdom",
  },
  {
    id: 2,
    name: "Michael Chen",
    subject: "Computer Science",
    subjectColor: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
    experience: "8 years",
    bio: "Ex-Google engineer specializing in Python, JavaScript and algorithms. Mentor for 200+ students now in FAANG.",
    rating: 5.0,
    reviews: 412,
    hourlyRate: "$45",
    schedule: ["Tue", "Thu", "Sat"],
    avatarGradient: "from-violet-400 to-purple-600",
    initials: "MC",
    format: "Hybrid",
    verified: true,
    country: "Singapore",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    subject: "English Language",
    subjectColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
    experience: "10 years",
    bio: "Certified TEFL instructor with a passion for conversational English, IELTS prep and academic writing.",
    rating: 4.8,
    reviews: 318,
    hourlyRate: "$28",
    schedule: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    avatarGradient: "from-blue-400 to-sky-500",
    initials: "ER",
    format: "Online",
    verified: true,
    country: "Spain",
  },
  {
    id: 4,
    name: "Prof. David Okonkwo",
    subject: "Physics",
    subjectColor: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300",
    experience: "15 years",
    bio: "University professor. AP, IB and A-Level Physics specialist. I believe physics is for everyone.",
    rating: 4.9,
    reviews: 189,
    hourlyRate: "$38",
    schedule: ["Wed", "Sat", "Sun"],
    avatarGradient: "from-cyan-400 to-teal-500",
    initials: "DO",
    format: "In-person",
    verified: true,
    country: "Canada",
  },
  {
    id: 5,
    name: "Laura Ivanova",
    subject: "Chemistry",
    subjectColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    experience: "9 years",
    bio: "Organic and inorganic chemistry tutor. Hands-on experiments and personalized study plans for exams.",
    rating: 4.7,
    reviews: 156,
    hourlyRate: "$30",
    schedule: ["Mon", "Thu", "Fri"],
    avatarGradient: "from-emerald-400 to-green-500",
    initials: "LI",
    format: "Online",
    verified: true,
    country: "Germany",
  },
  {
    id: 6,
    name: "James Patterson",
    subject: "History",
    subjectColor: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
    experience: "11 years",
    bio: "Story-driven history lessons that connect past to present. AP European and World History expert.",
    rating: 4.8,
    reviews: 203,
    hourlyRate: "$26",
    schedule: ["Tue", "Wed", "Sun"],
    avatarGradient: "from-amber-400 to-orange-500",
    initials: "JP",
    format: "Hybrid",
    verified: true,
    country: "United States",
  },
];

const formatFilters = ["All", "Online", "In-person", "Hybrid"] as const;
const experienceFilters = ["Any", "<5 years", "5-10 years", "10+ years"] as const;
const subjectFilters = [
  "All Subjects",
  "Mathematics",
  "Computer Science",
  "English",
  "Physics",
  "Chemistry",
  "History",
  "Biology",
];

export function Teachers() {
  const [subject, setSubject] = useState<string>("All Subjects");
  const [format, setFormat] = useState<string>("All");
  const [exp, setExp] = useState<string>("Any");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = teachers.filter((t) => {
    if (subject !== "All Subjects" && t.subject !== subject) return false;
    if (format !== "All" && t.format !== format) return false;
    if (exp === "10+ years" && !t.experience.includes("10") && !t.experience.includes("12") && !t.experience.includes("15"))
      return false;
    if (exp === "5-10 years" && !(t.experience.includes("8") || t.experience.includes("9"))) return false;
    if (exp === "<5 years" && !t.experience.includes("3")) return false;
    return true;
  });

  return (
    <section id="teachers" className="relative bg-slate-50/60 py-20 dark:bg-slate-900/30 sm:py-24 lg:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-slate-800" />
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 dark:border-brand-800/40 dark:bg-brand-900/20 dark:text-brand-300">
              <Award className="h-3 w-3" /> Find Teachers
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Learn from <span className="gradient-text">world-class experts</span>
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              Hand-picked, verified teachers with proven track records. Filter by subject, experience
              and availability to find your perfect match.
            </p>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-soft transition-colors hover:border-brand-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 md:hidden"
          >
            <Filter className="h-4 w-4" />
            Filters
          </button>
        </div>

        {/* Filter bar */}
        <div
          className={`${showFilters ? "flex" : "hidden"} mt-8 flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900 md:flex md:flex-row md:items-center md:gap-4 md:p-5`}
        >
          <FilterGroup label="Subject" value={subject} setValue={setSubject} options={subjectFilters} />
          <FilterGroup label="Experience" value={exp} setValue={setExp} options={experienceFilters as unknown as string[]} />
          <FilterGroup label="Format" value={format} setValue={setFormat} options={formatFilters as unknown as string[]} />
          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm text-slate-500">
              <span className="font-semibold text-slate-900 dark:text-white">{filtered.length}</span> teachers
            </span>
          </div>
        </div>

        {/* Teacher cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <TeacherCard key={t.id} teacher={t} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/teachers"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-soft transition-colors hover:border-brand-300 hover:bg-brand-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-brand-700 dark:hover:bg-slate-800"
          >
            Browse all teachers <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ArrowRight() {
  return <span>→</span>;
}

function FilterGroup({
  label,
  value,
  setValue,
  options,
}: {
  label: string;
  value: string;
  setValue: (v: string) => void;
  options: string[];
}) {
  return (
    <div className="flex-1">
      <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {label}
      </label>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => setValue(opt)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              value === opt
                ? "gradient-brand text-white shadow-premium"
                : "border border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function TeacherCard({ teacher }: { teacher: Teacher }) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="relative shrink-0">
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${teacher.avatarGradient} text-lg font-bold text-white shadow-lg`}
          >
            {teacher.initials}
          </div>
          {teacher.verified && (
            <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-brand-500 text-white dark:border-slate-900">
              <CheckCircle2 className="h-3.5 w-3.5" />
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate font-display text-lg font-semibold text-slate-900 dark:text-white">
                {teacher.name}
              </h3>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <MapPin className="h-3 w-3" />
                {teacher.country}
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-slate-900 dark:text-white">{teacher.hourlyRate}</div>
              <div className="text-[10px] uppercase tracking-wide text-slate-400">/ hour</div>
            </div>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${teacher.subjectColor}`}>
              {teacher.subject}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {teacher.format === "Online" ? <Video className="h-3 w-3" /> : <UsersIcon className="h-3 w-3" />}
              {teacher.format}
            </span>
          </div>
        </div>
      </div>

      <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {teacher.bio}
      </p>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="text-sm font-bold text-slate-900 dark:text-white">{teacher.rating}</span>
          </div>
          <div className="text-[10px] text-slate-500">({teacher.reviews} reviews)</div>
        </div>
        <div className="border-x border-slate-200 text-center dark:border-slate-700">
          <div className="flex items-center justify-center gap-1">
            <Clock className="h-3.5 w-3.5 text-brand-500" />
            <span className="text-sm font-bold text-slate-900 dark:text-white">{teacher.experience}</span>
          </div>
          <div className="text-[10px] text-slate-500">Experience</div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-lavender-500" />
          </div>
          <div className="mt-0.5 flex justify-center gap-0.5">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => {
              const isAvail = teacher.schedule.some((s) =>
                s.startsWith(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i])
              );
              return (
                <span
                  key={i}
                  className={`flex h-4 w-4 items-center justify-center rounded text-[8px] font-bold ${
                    isAvail
                      ? "bg-gradient-to-br from-brand-500 to-lavender-500 text-white"
                      : "bg-slate-200 text-slate-400 dark:bg-slate-700"
                  }`}
                >
                  {d}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 flex gap-2">
        <button className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-300 hover:bg-brand-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
          <ExternalLink className="h-4 w-4" />
          View Profile
        </button>
        <button className="flex flex-1 items-center justify-center gap-1.5 rounded-xl gradient-brand px-3 py-2.5 text-sm font-semibold text-white shadow-premium transition-all hover:brightness-110">
          <UserPlus className="h-4 w-4" />
          Connect
        </button>
      </div>
    </div>
  );
}
