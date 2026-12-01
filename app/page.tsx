import { SiteProvider } from "@/components/SiteContext";
import { TopBar } from "@/components/TopBar";
import { Hero } from "@/components/Hero";
import { Path } from "@/components/Path";
import { Work } from "@/components/Work";
import { Sdlc } from "@/components/Sdlc";
import { Contact } from "@/components/Contact";
import { CommandPalette } from "@/components/CommandPalette";
import { SourceView } from "@/components/SourceView";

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
        <Path />
        <Work />
        <Sdlc />
        <Contact />
      </main>
      <CommandPalette />
      <SourceView />
    </SiteProvider>
  );
}
