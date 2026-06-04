import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/layout/Hero";
// import ProjectCard from "@/components/cards/ProjectCard";
import ProjectsSection from "@/components/cards/ProjectSection";

export default function Home() {
  return (
    <main className="min-h-screenbg-[#0f0f0f] text-white">
      <Navbar />
      <Hero />
      <ProjectsSection />
    </main>
  );
}