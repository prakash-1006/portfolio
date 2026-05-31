import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Loader } from "@/components/portfolio/Loader";
import { Nav } from "@/components/portfolio/Nav";
import { CustomCursor } from "@/components/portfolio/CustomCursor";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Achievements } from "@/components/portfolio/Achievements";
import { Creative } from "@/components/portfolio/Creative";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prakash R — Full Stack & Mobile Developer" },
      { name: "description", content: "Premium portfolio of Prakash R — Full Stack & Mobile Developer, UI/UX Designer and Creative Creator." },
      { property: "og:title", content: "Prakash R — Full Stack & Mobile Developer" },
      { property: "og:description", content: "Cinematic developer portfolio: projects, skills, and creative explorations." },
    ],
  }),
  component: Index,
});

function Index() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {loading && <Loader onDone={() => setLoading(false)} />}
      <ScrollProgress />
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Creative />
        <Contact />
      </main>
    </div>
  );
}
