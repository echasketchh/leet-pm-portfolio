import type { CaseStudy } from "@/lib/content";

// Shared by the home page cards and the case study pages.

export function CaseRole({ c }: { c: CaseStudy }) {
  return (
    <>
      {c.role}, {c.org}
      {c.team && ` · ${c.team}`}
    </>
  );
}

export function CaseStats({ c }: { c: CaseStudy }) {
  return (
    <>
      <div>
        <dt className="sr-only">{c.result.label}</dt>
        <dd className="text-[2.6rem] font-semibold leading-none tracking-[-0.02em] text-accent tnum">{c.result.value}</dd>
        <dd className="mt-1.5 text-[13px] text-muted">{c.result.label}</dd>
      </div>
      {c.support.map((s) => (
        <div key={s.label}>
          <dt className="sr-only">{s.label}</dt>
          <dd className="text-[1.4rem] font-semibold leading-none text-ink tnum">{s.value}</dd>
          <dd className="mt-1.5 text-[13px] text-muted">{s.label}</dd>
        </div>
      ))}
    </>
  );
}

export function ShippedList({ items, className }: { items: string[]; className: string }) {
  return (
    <ul className="mt-2 space-y-1.5">
      {items.map((s) => (
        <li key={s} className={`flex gap-2.5 leading-snug text-ink-2 ${className}`}>
          <span className="mt-[0.65em] h-px w-2.5 shrink-0 bg-accent" />
          {s}
        </li>
      ))}
    </ul>
  );
}
