import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BecomeTeacher } from "@/components/BecomeTeacher";
import { Features } from "@/components/Features";

export const metadata = { title: "Become a Teacher | EduConnect" };

export default function BecomeTeacherPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-slate-950">
      <Header />
      <main className="flex-1 pt-10">
        <BecomeTeacher />
        <Features />
      </main>
      <Footer />
    </div>
  );
}
