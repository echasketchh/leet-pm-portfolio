"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Copy, FileText, Linkedin, Mail, Search, Stethoscope } from "lucide-react";
import { usePortfolio } from "./PortfolioContext";
import { NAV } from "./TopBar";
import { CASES, PROFILE } from "@/lib/content";

type Item = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
};

export function CommandPalette() {
  const { paletteOpen, setPaletteOpen, openCase } = usePortfolio();
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const close = () => setPaletteOpen(false);
  const go = (id: string) => {
    close();
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));
  };

  const items: Item[] = useMemo(
    () => [
      ...CASES.map((c) => ({
        id: `case-${c.id}`,
        group: "Open a case",
        label: c.title,
        hint: c.code,
        icon: <Stethoscope size={15} />,
        run: () => {
          close();
          openCase(c.id);
        },
      })),
      ...NAV.map((n) => ({
        id: `nav-${n.id}`,
        group: "Go to",
        label: n.label,
        icon: <ArrowRight size={15} />,
        run: () => go(n.id),
      })),
      {
        id: "copy-email",
        group: "Contact",
        label: "Copy email address",
        hint: PROFILE.email,
        icon: <Copy size={15} />,
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).then(
            () => setToast("Email copied"),
            () => setToast(PROFILE.email)
          );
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
      {
        id: "fhir",
        group: "Fun",
        label: "View me as a FHIR Practitioner resource",
        icon: <FileText size={15} />,
        run: () => go("fhir"),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [openCase]
  );

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter((i) => `${i.label} ${i.group} ${i.hint ?? ""}`.toLowerCase().includes(s));
  }, [q, items]);

  useEffect(() => {
    if (paletteOpen) {
      setQ("");
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [paletteOpen]);

  useEffect(() => setIdx(0), [q]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-idx="${idx}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [idx]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIdx((i) => Math.min(filtered.length - 1, i + 1));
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
      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-3 pt-[12vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Orders"
              onClick={(e) => e.stopPropagation()}
              onKeyDown={onKeyDown}
              initial={{ y: -12, scale: 0.98, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: -8, scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="on-dark w-full max-w-xl overflow-hidden rounded-2xl border border-mon-line bg-mon-bg text-mon-text shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-mon-line px-4">
                <Search size={16} className="text-sig-green" />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Place an order… (try “FHIR” or “churn”)"
                  className="h-14 w-full bg-transparent text-[15px] text-mon-text placeholder:text-mon-dim focus:outline-none"
                  aria-label="Search orders"
                />
                <kbd className="hidden sm:inline rounded border border-mon-line px-1.5 py-0.5 font-mono text-[10px] text-mon-dim">
                  ESC
                </kbd>
              </div>
              <ul ref={listRef} className="max-h-[55vh] overflow-y-auto p-2" role="listbox">
                {filtered.length === 0 && (
                  <li className="px-3 py-6 text-center text-sm text-mon-dim">No matching orders.</li>
                )}
                {filtered.map((item, i) => {
                  const header = item.group !== lastGroup ? item.group : null;
                  lastGroup = item.group;
                  return (
                    <li key={item.id}>
                      {header && (
                        <p className="px-3 pt-3 pb-1 font-mono text-[10px] tracking-[0.14em] uppercase text-mon-dim">
                          {header}
                        </p>
                      )}
                      <button
                        data-idx={i}
                        role="option"
                        aria-selected={i === idx}
                        onMouseMove={() => setIdx(i)}
                        onClick={item.run}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                          i === idx ? "bg-sig-green/10 text-white" : "text-mon-text/80"
                        }`}
                      >
                        <span className={i === idx ? "text-sig-green" : "text-mon-dim"}>{item.icon}</span>
                        <span className="flex-1 truncate">{item.label}</span>
                        {item.hint && (
                          <span className="hidden sm:inline font-mono text-[10px] text-mon-dim">
                            {item.hint}
                          </span>
                        )}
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
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-4 py-2 font-mono text-xs text-white shadow-lg"
            role="status"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
