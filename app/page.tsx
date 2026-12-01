import { SiteProvider } from "@/components/SiteContext";
import { TopBar } from "@/components/TopBar";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Decisions } from "@/components/Decisions";
import { AiSection } from "@/components/AiSection";
import { Experience } from "@/components/Experience";
import { Principles } from "@/components/Principles";
import { Contact } from "@/components/Contact";
import { CommandPalette } from "@/components/CommandPalette";

export default function Home() {
  return (
    <SiteProvider>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-16 focus:z-50 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to case studies
      </a>
      <TopBar />
      <main>
        <Hero />
        <Work />
        <Decisions />
        <AiSection />
        <Experience />
        <Principles />
        <Contact />
      </main>
      <CommandPalette />
    </SiteProvider>
  );
}
