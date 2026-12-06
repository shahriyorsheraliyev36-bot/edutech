import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Languages,
  BookOpen,
  Calculator,
  Atom,
  FlaskConical,
  Dna,
  Globe2,
  Feather,
  Code2,
  Sparkles,
  ArrowLeft,
  GraduationCap,
  Users,
  Star,
} from "lucide-react";
import type { ComponentType } from "react";

interface SubjectInfo {
  name: string;
  icon: ComponentType<{ className?: string }>;
  gradient: string;
  description: string;
  longDescription: string;
  topics: string[];
  teacherCount: number;
  lessonCount: string;
}

const subjectMap: Record<string, SubjectInfo> = {
  english: {
    name: "English Language",
    icon: Languages,
    gradient: "from-blue-500 to-sky-500",
    description: "Master grammar, vocabulary, speaking and writing.",
    longDescription:
      "From beginner grammar to advanced academic writing and IELTS/TOEFL preparation, our English tutors help you gain fluency and confidence. Practice real conversations, master business English or ace your exams.",
    topics: ["Grammar", "Vocabulary", "Conversation", "Writing", "IELTS Prep", "Business English", "Literature"],
    teacherCount: 342,
    lessonCount: "12,400+",
  },
  history: {
    name: "History",
    icon: BookOpen,
    gradient: "from-amber-500 to-orange-500",
    description: "Explore world events, civilizations and cultures.",
    longDescription:
      "History comes alive with our passionate teachers. From ancient civilizations to modern world events, develop critical thinking and a deep understanding of how the past shapes our present.",
    topics: ["Ancient History", "Medieval", "Modern History", "World Wars", "AP History", "Art History"],
    teacherCount: 186,
    lessonCount: "6,200+",
  },
  mathematics: {
    name: "Mathematics",
    icon: Calculator,
    gradient: "from-indigo-500 to-blue-600",
    description: "From arithmetic to calculus and beyond.",
    longDescription:
      "Build a rock-solid foundation in math — from arithmetic and algebra to calculus, linear algebra and statistics. Our teachers make even the most complex problems feel approachable.",
    topics: ["Algebra", "Geometry", "Trigonometry", "Calculus", "Statistics", "SAT Math", "Olympiad"],
    teacherCount: 428,
    lessonCount: "15,800+",
  },
  physics: {
    name: "Physics",
    icon: Atom,
    gradient: "from-cyan-500 to-blue-500",
    description: "Understand the laws of the universe.",
    longDescription:
      "Classical mechanics, electromagnetism, thermodynamics, quantum physics and relativity — learn from tutors who break down complex physics into intuitive, visual lessons.",
    topics: ["Mechanics", "Electromagnetism", "Thermodynamics", "Quantum Physics", "AP Physics", "IB Physics"],
    teacherCount: 215,
    lessonCount: "7,500+",
  },
  chemistry: {
    name: "Chemistry",
    icon: FlaskConical,
    gradient: "from-emerald-500 to-teal-500",
    description: "Elements, reactions and molecular science.",
    longDescription:
      "Discover the building blocks of matter. From high school chemistry to university-level organic chemistry, our teachers guide you through reactions, lab work and exam prep.",
    topics: ["General Chemistry", "Organic Chemistry", "Inorganic", "Physical Chemistry", "Biochemistry", "AP Chemistry"],
    teacherCount: 174,
    lessonCount: "5,900+",
  },
  biology: {
    name: "Biology",
    icon: Dna,
    gradient: "from-green-500 to-emerald-500",
    description: "Study life, organisms and ecosystems.",
    longDescription:
      "From cell biology to genetics, ecology and human anatomy, learn biology through vivid illustrations, real-world examples and exam-focused tutoring.",
    topics: ["Cell Biology", "Genetics", "Ecology", "Human Anatomy", "Evolution", "AP Biology", "Pre-med"],
    teacherCount: 198,
    lessonCount: "6,800+",
  },
  geography: {
    name: "Geography",
    icon: Globe2,
    gradient: "from-sky-500 to-cyan-500",
    description: "Maps, climates, cultures and our planet.",
    longDescription:
      "Understand the physical and human geography of our planet — from plate tectonics and weather patterns to urbanization and global development.",
    topics: ["Physical Geography", "Human Geography", "Cartography", "Climate", "Geopolitics", "GCSE Geography"],
    teacherCount: 128,
    lessonCount: "4,100+",
  },
  literature: {
    name: "Literature",
    icon: Feather,
    gradient: "from-rose-500 to-pink-500",
    description: "Classic and modern literary masterpieces.",
    longDescription:
      "Dive into the world's great books — from Shakespeare and Tolstoy to contemporary voices. Analyze themes, craft essays and develop a lifelong love of reading.",
    topics: ["Classics", "Modern Literature", "Poetry", "Shakespeare", "Literary Analysis", "AP Literature"],
    teacherCount: 152,
    lessonCount: "5,200+",
  },
  "computer-science": {
    name: "Computer Science",
    icon: Code2,
    gradient: "from-violet-500 to-purple-600",
    description: "Programming, algorithms, AI and more.",
    longDescription:
      "Learn to code with professional engineers. From Python and JavaScript basics to algorithms, data structures, web development, machine learning and interview prep.",
    topics: ["Python", "JavaScript", "Web Dev", "Algorithms", "Data Structures", "Machine Learning", "Interview Prep"],
    teacherCount: 389,
    lessonCount: "14,200+",
  },
  other: {
    name: "Other Subjects",
    icon: Sparkles,
    gradient: "from-fuchsia-500 to-purple-500",
    description: "Art, music, philosophy, languages & more.",
    longDescription:
      "Beyond the core academic subjects, explore music, art, philosophy, economics, psychology, and dozens of world languages with our diverse network of expert tutors.",
    topics: ["Music", "Art", "Philosophy", "Economics", "Psychology", "Arabic", "French", "German", "Spanish", "Mandarin"],
    teacherCount: 267,
    lessonCount: "8,900+",
  },
};

interface Params {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(subjectMap).map((slug) => ({ slug }));
}

export default async function SubjectPage({ params }: Params) {
  const { slug } = await params;
  const subject = subjectMap[slug];
  if (!subject) notFound();

  const Icon = subject.icon;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden py-12 sm:py-16">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_75%)]" />
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/#subjects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-brand-600 dark:text-slate-400"
            >
              <ArrowLeft className="h-4 w-4" /> Back to subjects
            </Link>

            <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-5">
                <div
                  className={`flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${subject.gradient} text-white shadow-premium`}
                >
                  <Icon className="h-10 w-10" />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    <GraduationCap className="h-3 w-3" /> Subject
                  </span>
                  <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                    {subject.name}
                  </h1>
                  <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-300">
                    {subject.description}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="rounded-xl gradient-brand px-5 py-2.5 text-sm font-semibold text-white shadow-premium">
                  Find a teacher
                </button>
                <button className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white">
                  Browse courses
                </button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <StatCard icon={Users} label="Expert teachers" value={subject.teacherCount.toString()} />
              <StatCard icon={BookOpen} label="Lessons delivered" value={subject.lessonCount} />
              <StatCard icon={Star} label="Average rating" value="4.9 / 5" />
            </div>
          </div>
        </section>

        <section className="pb-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    About this subject
                  </h2>
                  <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
                    {subject.longDescription}
                  </p>

                  <h3 className="mt-8 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    Topics you can learn
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {subject.topics.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="space-y-4">
                <div className="rounded-2xl gradient-brand p-6 text-white shadow-premium">
                  <h3 className="font-display text-lg font-bold">Start learning today</h3>
                  <p className="mt-2 text-sm text-white/90">
                    Book a free 30-minute trial lesson with a top {subject.name.toLowerCase()} teacher.
                  </p>
                  <button className="mt-4 w-full rounded-xl bg-white py-2.5 text-sm font-bold text-brand-700 shadow-lg">
                    Find my teacher
                  </button>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    Why learn with EduConnect?
                  </h3>
                  <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    <li>✓ Verified, experienced teachers</li>
                    <li>✓ Flexible scheduling, any timezone</li>
                    <li>✓ HD video lessons with whiteboards</li>
                    <li>✓ Money-back guarantee</li>
                    <li>✓ Multilingual support (EN, UZ, RU)</li>
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className="font-display text-xl font-bold text-slate-900 dark:text-white">{value}</div>
          <div className="text-xs text-slate-500">{label}</div>
        </div>
      </div>
    </div>
  );
}
