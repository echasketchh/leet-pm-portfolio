"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Linkedin } from "lucide-react";
import { Reveal } from "./Reveal";
import { useSite } from "./SiteContext";
import { PROFILE } from "@/lib/content";
import { copyText } from "@/lib/copy";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const { setSourceOpen } = useSite();

  const copy = async () => {
    if (!(await copyText(PROFILE.email))) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="bg-night text-night-text">
      <div className="mx-auto max-w-5xl px-4 pb-10 pt-20 sm:px-6 sm:pt-28">
        <Reveal>
          <h2 className="font-serif text-[2.6rem] leading-[1.03] tracking-[-0.015em] text-white sm:text-6xl">
            Let&apos;s talk.
          </h2>
          <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-night-text/75">
            Always glad to talk with people building in healthcare. Book a time or reach out below.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 grid gap-3 lg:grid-cols-3">
            <a
              href={PROFILE.cal}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl bg-white px-5 py-4 text-ink transition hover:bg-white/90"
            >
              <span>
                <span className="block text-[12px] text-muted">30 minutes</span>
                <span className="block text-[16px] font-medium">Book a call</span>
              </span>
              <ArrowUpRight size={18} className="shrink-0 text-muted" />
            </a>
            <div className="flex min-w-0 items-stretch rounded-xl border border-night-rule transition hover:border-white/40">
              <a href={`mailto:${PROFILE.email}`} className="min-w-0 flex-1 py-4 pl-5 pr-2">
                <span className="block text-[12px] text-night-muted">Email</span>
                <span className="block truncate text-[15px]">{PROFILE.email}</span>
              </a>
              <button
                onClick={copy}
                className="flex shrink-0 items-center px-4 text-night-muted transition hover:text-white"
                aria-label={copied ? "Email address copied" : "Copy email address"}
                title={copied ? "Copied" : "Copy"}
              >
                {copied ? <Check size={17} className="text-[#7fd3b8]" /> : <Copy size={17} />}
              </button>
            </div>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl border border-night-rule px-5 py-4 transition hover:border-white/40"
            >
              <span>
                <span className="block text-[12px] text-night-muted">LinkedIn</span>
                <span className="block text-[15px]">in/mechavarria1</span>
              </span>
              <Linkedin size={17} className="shrink-0 text-night-muted" />
            </a>
          </div>
        </Reveal>

        <footer className="mt-16 flex flex-col gap-2 border-t border-night-rule pt-6 text-[12px] text-night-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </span>
          <button onClick={() => setSourceOpen(true)} className="-my-2 py-2 text-left hover:text-white sm:text-right">
            Built with Claude Code · View source as FHIR
          </button>
        </footer>
      </div>
    </section>
  );
}
