import { PortfolioProvider } from "@/components/PortfolioContext";
import { TopBar } from "@/components/TopBar";
import { Hero } from "@/components/Hero";
import { Triage } from "@/components/Triage";
import { Cases } from "@/components/Cases";
import { Decisions } from "@/components/Decisions";
import { AiLab } from "@/components/AiLab";
import { History } from "@/components/History";
import { Discharge } from "@/components/Discharge";
import { CommandPalette } from "@/components/CommandPalette";

export default function Home() {
  return (
    <PortfolioProvider>
      <a
        href="#cases"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-16 focus:z-50 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to case studies
      </a>
      <TopBar />
      <main>
        <Hero />
        <Triage />
        <Cases />
        <Decisions />
        <AiLab />
        <History />
        <Discharge />
      </main>
      <CommandPalette />
    </PortfolioProvider>
  );
}
