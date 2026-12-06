import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FindStudents } from "@/components/FindStudents";

export const metadata = { title: "Find Students | EduConnect" };

export default function StudentsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-slate-950">
      <Header />
      <main className="flex-1 pt-10">
        <FindStudents />
      </main>
      <Footer />
    </div>
  );
}
