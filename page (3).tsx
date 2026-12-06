import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Subjects } from "@/components/Subjects";
import { Teachers } from "@/components/Teachers";
import { BecomeTeacher } from "@/components/BecomeTeacher";
import { FindStudents } from "@/components/FindStudents";
import { DashboardPreview } from "@/components/Dashboard";
import { Features } from "@/components/Features";
import { Testimonials } from "@/components/Testimonials";
import { AboutCTA } from "@/components/AboutCTA";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Subjects />
        <Teachers />
        <BecomeTeacher />
        <FindStudents />
        <DashboardPreview />
        <Features />
        <Testimonials />
        <AboutCTA />
      </main>
      <Footer />
    </div>
  );
}
