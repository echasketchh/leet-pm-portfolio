import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SiteProvider } from "@/components/SiteContext";
import { TopBar } from "@/components/TopBar";
import { Hero } from "@/components/Hero";
import { Path } from "@/components/Path";
import { Work } from "@/components/Work";
import { Sdlc } from "@/components/Sdlc";
import { Contact } from "@/components/Contact";
import { CommandPalette } from "@/components/CommandPalette";
import { SourceView } from "@/components/SourceView";
import { EDUCATION, PROFILE } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const [jobTitle, employer] = PROFILE.current.split(" at ");

const PERSON = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: SITE_URL,
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: PROFILE.name,
    url: SITE_URL,
    image: `${SITE_URL}/martin-headshot.jpg`,
    description: PROFILE.title,
    jobTitle,
    worksFor: { "@type": "Organization", name: employer },
    address: { "@type": "PostalAddress", addressLocality: "Denver", addressRegion: "CO", addressCountry: "US" },
    alumniOf: EDUCATION.filter((e) => e.school.startsWith("University")).map((e) => ({
      "@type": "CollegeOrUniversity",
      name: e.school,
    })),
    sameAs: [PROFILE.linkedin],
  },
};

export default function Home() {
  return (
    <SiteProvider>
      <JsonLd data={PERSON} />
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
