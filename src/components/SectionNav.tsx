"use client";

import { useEffect, useRef, useState } from "react";

const SECTIONS = [
  { id: "hero", label: "Úvod" },
  { id: "co-je", label: "Co je RJ" },
  { id: "principy", label: "Principy" },
  { id: "vyuziti", label: "Využití" },
  { id: "proc", label: "Proč to funguje" },
  { id: "zaver", label: "Zkuste to" },
];

export default function SectionNav() {
  const [active, setActive] = useState(0);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = SECTIONS.findIndex((s) => s.id === entry.target.id);
            if (index !== -1) setActive(index);
          }
        });
      },
      { threshold: 0.5 }
    );

    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <nav
      aria-label="Navigace po sekcích"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-4 sm:flex md:right-8"
    >
      {SECTIONS.map((section, index) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className="group relative flex items-center justify-end"
        >
          <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-md bg-neutral-900 px-2 py-1 text-xs font-medium text-neutral-50 opacity-0 shadow-sm transition-opacity group-hover:opacity-100 dark:bg-neutral-100 dark:text-neutral-900">
            {section.label}
          </span>
          <span
            className={`h-2.5 w-2.5 rounded-full border transition-all ${
              active === index
                ? "scale-125 border-teal-600 bg-teal-600 dark:border-teal-400 dark:bg-teal-400"
                : "border-neutral-400 bg-transparent hover:border-teal-600 dark:border-neutral-600 dark:hover:border-teal-400"
            }`}
          />
        </a>
      ))}
    </nav>
  );
}
