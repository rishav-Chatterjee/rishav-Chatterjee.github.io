import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Results } from "@/components/results";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-note px-4 py-3 font-semibold text-[#14182b] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Results />
        <Experience />
        <Projects />
        <Skills />
      </main>
      <Contact />
    </>
  );
}
