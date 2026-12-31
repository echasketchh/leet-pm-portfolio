"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar, Code2, Copy, FileText, Linkedin, Mail, Search } from "lucide-react";
import { useSite } from "./SiteContext";
import { NAV } from "./TopBar";
import { CASES, PROFILE } from "@/lib/content";
import { caseUrl } from "@/lib/site";
import { copyText } from "@/lib/copy";

type Item = { id: string; group: string; label: string; hint?: string; keywords?: string; icon: React.ReactNode; run: () => void };

export function CommandPalette() {
  const { paletteOpen, setPaletteOpen, goToSection, setSourceOpen } = useSite();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const items: Item[] = useMemo(() => {
    const close = () => setPaletteOpen(false);
    const go = (id: string) => {
      close();
      setTimeout(() => goToSection(id), 30);
    };
    return [
      ...CASES.map((c) => ({
        id: `case-${c.id}`,
        group: "Case studies",
        label: c.title,
        hint: c.org,
        keywords: [c.org, c.problem, c.result.label, ...c.support.map((x) => `${x.value} ${x.label}`), ...c.shipped].join(" "),
        icon: <FileText size={15} />,
        run: () => {
          close();
          router.push(caseUrl(c.slug));
        },
      })),
      ...NAV.map((n) => ({
        id: `nav-${n.id}`,
        group: "Sections",
        label: n.label,
        icon: <ArrowRight size={15} />,
        run: () => go(n.id),
      })),
      {
        id: "book",
        group: "Contact",
        label: "Book a call",
        hint: "cal.com",
        icon: <Calendar size={15} />,
        run: () => {
          window.open(PROFILE.cal, "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "source",
        group: "Fun",
        label: "View this page as FHIR source",
        icon: <Code2 size={15} />,
        run: () => {
          close();
          setSourceOpen(true);
        },
      },
      {
        id: "copy-email",
        group: "Contact",
        label: "Copy email address",
        hint: PROFILE.email,
        icon: <Copy size={15} />,
        run: () => {
          copyText(PROFILE.email).then((ok) => setToast(ok ? "Email copied" : PROFILE.email));
          close();
        },
      },
      {
        id: "email",
        group: "Contact",
        label: "Send an email",
        icon: <Mail size={15} />,
        run: () => {
          window.location.href = `mailto:${PROFILE.email}`;
          close();
        },
      },
      {
        id: "linkedin",
        group: "Contact",
        label: "Open LinkedIn",
        icon: <Linkedin size={15} />,
        run: () => {
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
          close();
        },
      },
    ];
  }, [goToSection, router, setSourceOpen, setPaletteOpen]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter((i) => `${i.label} ${i.group} ${i.hint ?? ""} ${i.keywords ?? ""}`.toLowerCase().includes(s));
  }, [q, items]);

  useEffect(() => {
    if (!paletteOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    const opener = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
      opener?.focus?.({ preventScroll: true });
    };
  }, [paletteOpen]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (paletteOpen) document.getElementById(`opt-${filtered[idx]?.id}`)?.scrollIntoView({ block: "nearest" });
  }, [paletteOpen, idx, filtered]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setPaletteOpen(false);
    else if (e.key === "Tab") {
      // keep focus inside the dialog: input <-> close button
      e.preventDefault();
      (e.target === inputRef.current ? closeRef.current : inputRef.current)?.focus();
    } else if (e.target !== inputRef.current) return;
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIdx((i) => Math.max(0, Math.min(filtered.length - 1, i + 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[idx]?.run();
    }
  };

  let lastGroup = "";

  return (
    <>
      <AnimatePresence
        onExitComplete={() => {
          setQ("");
          setIdx(0);
        }}
      >
        {paletteOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-start justify-center bg-ink/30 px-3 pt-16 backdrop-blur-sm sm:pt-[14vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPaletteOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Search"
              onClick={(e) => e.stopPropagation()}
              onKeyDown={onKeyDown}
              initial={{ y: -8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -6, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-rule bg-surface shadow-[0_30px_80px_-20px_rgba(15,20,18,0.35)]"
            >
              <div className="flex items-center gap-3 border-b border-rule px-4">
                <Search size={17} className="shrink-0 text-muted" />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setIdx(0);
                  }}
                  placeholder="Search case studies, sections…"
                  className="h-14 min-w-0 flex-1 bg-transparent text-[16px] text-ink placeholder:text-faint focus:outline-none"
                  aria-label="Search"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="palette-results"
                  aria-autocomplete="list"
                  aria-activedescendant={filtered[idx] ? `opt-${filtered[idx].id}` : undefined}
                />
                <button
                  ref={closeRef}
                  onClick={() => setPaletteOpen(false)}
                  aria-label="ESC, close search"
                  className="shrink-0 rounded-md border border-rule px-1.5 py-0.5 font-mono text-[11px] text-muted"
                >
                  ESC
                </button>
              </div>
              <p role="status" className={filtered.length ? "sr-only" : "px-3 py-6 text-center text-sm text-muted"}>
                {filtered.length ? `${filtered.length} results` : "No results."}
              </p>
              <ul
                className="max-h-[60vh] overflow-y-auto overscroll-contain p-2"
                role="listbox"
                id="palette-results"
                aria-label="Results"
              >
                {filtered.map((item, i) => {
                  const header = item.group !== lastGroup ? item.group : null;
                  lastGroup = item.group;
                  return (
                    <li key={item.id} role="presentation">
                      {header && (
                        <p aria-hidden="true" className="px-3 pb-1 pt-3 text-[12px] font-medium text-muted">{header}</p>
                      )}
                      <button
                        role="option"
                        id={`opt-${item.id}`}
                        tabIndex={-1}
                        aria-selected={i === idx}
                        onMouseMove={() => setIdx(i)}
                        onClick={item.run}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[14px] transition-colors ${
                          i === idx ? "bg-ink/[0.05] text-ink" : "text-ink-2"
                        }`}
                      >
                        <span className={i === idx ? "text-accent" : "text-faint"}>{item.icon}</span>
                        <span className="min-w-0 flex-1 truncate">{item.label}</span>
                        {item.hint && <span className="hidden shrink-0 text-[12px] text-muted sm:inline">{item.hint}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0 }}
            className="fixed inset-x-0 bottom-6 z-50 mx-auto w-fit rounded-full bg-ink px-4 py-2 text-[13px] text-white shadow-lg"
            role="status"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
