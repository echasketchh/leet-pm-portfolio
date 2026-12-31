import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CaseRole, CaseStats, ShippedList } from "@/components/CaseParts";
import { CaseMetrics } from "@/components/CaseMetrics";
import { CommandPalette } from "@/components/CommandPalette";
import { Contact } from "@/components/Contact";
import { JsonLd } from "@/components/JsonLd";
import { SiteProvider } from "@/components/SiteContext";
import { SourceView } from "@/components/SourceView";
import { TopBar } from "@/components/TopBar";
import { CASES, PROFILE } from "@/lib/content";
import { SITE_URL, caseUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = CASES.find((x) => x.slug === slug);
  if (!c) return {};
  const { title, description } = c.seo;
  return {
    title: `${title} | ${PROFILE.name}`,
    description,
    alternates: { canonical: caseUrl(slug) },
    openGraph: { title, description, type: "article", url: caseUrl(slug), siteName: PROFILE.name },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const c = CASES.find((x) => x.slug === slug);
  if (!c) notFound();
  const url = `${SITE_URL}${caseUrl(slug)}`;

  return (
    <SiteProvider>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: c.seo.title,
              description: c.seo.description,
              url,
              image: `${url}/opengraph-image`,
              author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: PROFILE.name, url: SITE_URL },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: PROFILE.name, item: SITE_URL },
                { "@type": "ListItem", position: 2, name: c.title, item: url },
              ],
            },
          ],
        }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-16 focus:z-50 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to case study
      </a>
      <TopBar />
      <main id="main">
        <article className="mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-6 sm:pb-28 sm:pt-36">
          <Link href="/#work" className="inline-flex items-center gap-1.5 py-2 text-[14px] text-muted hover:text-ink">
            <ArrowLeft size={15} /> All work
          </Link>
          <p className="mt-6 text-[14px] text-muted">
            <CaseRole c={c} />
          </p>
          <h1 className="mt-3 font-serif text-[2.4rem] leading-[1.05] tracking-[-0.015em] sm:text-[3.4rem]">{c.title}</h1>

          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
            <CaseStats c={c} />
          </dl>

          <Section title="The problem">{c.problem}</Section>
          <Section title="Research">{c.research}</Section>
          <Section title="Diagnosis">{c.diagnosis}</Section>
          <section className="mt-10">
            <h2 className="text-[1.25rem] font-semibold tracking-[-0.01em]">What shipped</h2>
            <ShippedList items={c.shipped} className="text-[17px]" />
          </section>
          <section className="mt-10">
            <h2 className="text-[1.25rem] font-semibold tracking-[-0.01em]">Results</h2>
            <div className="mt-4 rounded-xl border border-rule bg-surface p-5 sm:p-6">
              <CaseMetrics slug={slug} />
            </div>
          </section>

          <nav className="mt-16 border-t border-rule pt-8" aria-label="More case studies">
            <h2 className="text-[1.25rem] font-semibold tracking-[-0.01em]">More work</h2>
            <ul className="mt-3 divide-y divide-rule">
              {CASES.filter((x) => x.slug !== slug).map((x) => (
                <li key={x.slug}>
                  <Link
                    href={caseUrl(x.slug)}
                    className="flex items-center justify-between gap-4 py-4 text-[16px] text-ink-2 hover:text-accent"
                  >
                    {x.title} <ArrowRight size={16} className="shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </article>
        <Contact />
      </main>
      <CommandPalette />
      <SourceView />
    </SiteProvider>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-[1.25rem] font-semibold tracking-[-0.01em]">{title}</h2>
      <p className="mt-2 text-[17px] leading-relaxed text-ink-2">{children}</p>
    </section>
  );
}
