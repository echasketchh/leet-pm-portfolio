"use client";

import { BeforeAfter, ShareBar } from "./BeforeAfter";
import { CASES } from "@/lib/content";

/** Looks the case up by slug because metrics carry format functions, which a server page can't pass as props. */
export function CaseMetrics({ slug, onChange }: { slug: string; onChange?: () => void }) {
  const c = CASES.find((x) => x.slug === slug);
  if (c?.metrics) return <BeforeAfter metrics={c.metrics} onChange={onChange} />;
  return c?.share ? <ShareBar {...c.share} /> : null;
}
