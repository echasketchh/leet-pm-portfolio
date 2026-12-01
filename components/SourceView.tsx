"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useSite } from "./SiteContext";
import { EDUCATION, PROFILE } from "@/lib/content";

// This page, expressed as a valid FHIR R4 Bundle.
const BUNDLE = {
  resourceType: "Bundle",
  type: "collection",
  entry: [
    {
      resource: {
        resourceType: "Practitioner",
        id: "martin-echavarria",
        active: true,
        name: [{ use: "official", family: "Echavarria", given: ["Martin"] }],
        telecom: [
          { system: "email", value: PROFILE.email, use: "work" },
          { system: "url", value: PROFILE.linkedin },
          { system: "url", value: PROFILE.cal },
        ],
        address: [{ city: "Denver", state: "CO", country: "US" }],
        qualification: EDUCATION.map((e) => ({ code: { text: e.detail }, issuer: { display: e.school } })),
      },
    },
    {
      resource: {
        resourceType: "PractitionerRole",
        id: "martin-echavarria-fortyau",
        active: true,
        practitioner: { reference: "Practitioner/martin-echavarria" },
        organization: { display: "FortyAU" },
        code: [{ text: "Senior Manager, Product Management" }],
        specialty: [{ text: "Health tech product" }],
      },
    },
  ],
};

export function SourceView() {
  const { sourceOpen, setSourceOpen } = useSite();
  const closeRef = useRef<HTMLButtonElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sourceOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSourceOpen(false);
      if (e.key === "Tab") {
        // keep focus inside the dialog: close button <-> code area
        e.preventDefault();
        (document.activeElement === closeRef.current ? codeRef.current : closeRef.current)?.focus();
      }
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => closeRef.current?.focus(), 30);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus?.();
    };
  }, [sourceOpen, setSourceOpen]);

  return (
    <AnimatePresence>
      {sourceOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="This page as a FHIR R4 Bundle"
          className="fixed inset-0 z-50 flex flex-col bg-night text-night-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
            <div className="min-w-0">
              <p className="text-[15px] font-medium text-white">View source</p>
              <p className="text-[13px] text-night-muted">This page as a FHIR R4 Bundle, the format EHRs use to exchange data.</p>
            </div>
            <button
              ref={closeRef}
              onClick={() => setSourceOpen(false)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-night-rule hover:border-white/40"
              aria-label="Close source view"
            >
              <X size={16} />
            </button>
          </div>
          <div ref={codeRef} tabIndex={0} aria-label="FHIR source" className="min-h-0 flex-1 overflow-auto border-t border-night-rule focus:outline-none">
            <pre className="mx-auto max-w-5xl px-4 py-6 font-mono text-[12px] leading-[1.7] text-night-text/85 sm:px-6 sm:text-[13px]">
              <Highlighted json={JSON.stringify(BUNDLE, null, 2)} />
            </pre>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Highlighted({ json }: { json: string }) {
  const parts = json.split(/("(?:[^"\\]|\\.)*"\s*:?|\btrue\b|\bfalse\b)/g);
  return (
    <code>
      {parts.map((p, i) => {
        if (/^".*":\s*$/.test(p)) return <span key={i} className="text-[#8fb8ff]">{p}</span>;
        if (/^"/.test(p)) return <span key={i} className="text-[#8fe0c6]">{p}</span>;
        if (p === "true" || p === "false") return <span key={i} className="text-[#ffc97a]">{p}</span>;
        return <span key={i}>{p}</span>;
      })}
    </code>
  );
}
