import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Teachers } from "@/components/Teachers";

export const metadata = { title: "Find Teachers | EduConnect" };

export default function TeachersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-slate-950">
      <Header />
      <main className="flex-1 pt-10">
        <Teachers />
      </main>
      <Footer />
    </div>
  );
}
