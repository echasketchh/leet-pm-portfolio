"use client";

import { useState } from "react";
import { Check, Copy, Link2, Linkedin, Mail } from "lucide-react";
import { Reveal } from "./Reveal";
import { DEPTHS } from "./SiteContext";
import { EDUCATION, PROFILE } from "@/lib/content";

const FHIR = {
  resourceType: "Practitioner",
  id: "martin-echavarria",
  active: true,
  name: [{ use: "official", family: "Echavarria", given: ["Martin"] }],
  telecom: [
    { system: "email", value: PROFILE.email, use: "work" },
    { system: "url", value: PROFILE.linkedin },
  ],
  address: [{ city: "Denver", state: "CO", country: "US" }],
  qualification: EDUCATION.map((e) => ({ code: { text: e.detail }, issuer: { display: e.school } })),
};

export function Contact() {
  const [copied, setCopied] = useState<"email" | "link" | null>(null);

  const copy = (text: string, kind: "email" | "link") => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(kind);
      setTimeout(() => setCopied(null), 1800);
    });
  };

  const briefLink = () => {
    const url = new URL(window.location.href);
    url.search = `?read=${DEPTHS[0].param}`;
    url.hash = "";
    return url.toString();
  };

  return (
    <section id="contact" className="border-t border-rule bg-night text-night-text">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-10 sm:px-6 sm:pt-24">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-night-muted">
            <span className="text-[#7fd3b8]">06</span> · Contact
          </p>
          <h2 className="mt-4 max-w-3xl font-serif text-[2.6rem] leading-[1.03] tracking-[-0.015em] text-white sm:text-6xl">
            Building something clinicians will actually use? Let&apos;s talk.
          </h2>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-night-text/75">
            Currently {PROFILE.current}. Always glad to talk about senior product roles, clinical
            workflow problems, EHR integrations, or making a product team AI-native.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 grid gap-3 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <button
              onClick={() => copy(PROFILE.email, "email")}
              className="flex min-w-0 items-center justify-between gap-3 rounded-xl bg-white px-5 py-4 text-left text-ink transition hover:bg-white/90"
              aria-label={`Copy email address ${PROFILE.email}`}
            >
              <span className="min-w-0">
                <span className="block text-[12px] text-muted">{copied === "email" ? "Copied" : "Email — click to copy"}</span>
                <span className="block truncate text-[16px] font-medium">{PROFILE.email}</span>
              </span>
              {copied === "email" ? <Check size={18} className="shrink-0 text-accent" /> : <Copy size={18} className="shrink-0 text-muted" />}
            </button>
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center justify-center gap-2 rounded-xl border border-night-rule px-5 py-4 text-[15px] transition hover:border-white/40"
            >
              <Mail size={17} /> Send an email
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-night-rule px-5 py-4 text-[15px] transition hover:border-white/40"
            >
              <Linkedin size={17} /> LinkedIn
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 border-t border-night-rule pt-8 md:grid-cols-2">
          <div>
            <p className="text-[14px] font-medium text-white">Sharing this with a hiring team?</p>
            <p className="mt-1 text-[14px] leading-relaxed text-night-muted">
              Send the 30-second version — it opens with only the headlines and outcomes.
            </p>
            <button
              onClick={() => copy(briefLink(), "link")}
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-night-rule px-4 py-2 text-[13px] text-night-text transition hover:border-white/40"
            >
              {copied === "link" ? <Check size={14} className="text-[#7fd3b8]" /> : <Link2 size={14} />}
              {copied === "link" ? "Link copied" : "Copy 30-second link"}
            </button>
          </div>
          <details className="group">
            <summary className="cursor-pointer list-none text-[14px] font-medium text-white marker:hidden">
              <span className="underline decoration-night-rule underline-offset-4 group-open:decoration-white/40">
                View this profile as a FHIR R4 Practitioner resource
              </span>
            </summary>
            <pre className="mt-3 max-h-[320px] overflow-auto rounded-xl border border-night-rule bg-night-2 p-4 font-mono text-[11.5px] leading-[1.65] text-night-text/80">
              {JSON.stringify(FHIR, null, 2)}
            </pre>
          </details>
        </div>

        <footer className="mt-14 flex flex-col gap-2 border-t border-night-rule pt-6 text-[12px] text-night-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}</span>
          <span>Built with Claude Code. Every number on this page is sourced from my work history.</span>
        </footer>
      </div>
    </section>
  );
}
