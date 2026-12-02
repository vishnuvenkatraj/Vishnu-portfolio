"use client";

import { useEffect, useState } from "react";
import { scrollToElement } from "@/lib/utils";

const RAIL_SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Certificates" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
];

export function SectionRail() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.35;
      for (const sec of RAIL_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActiveId(sec.id);
            break;
          }
        }
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  return (
    <aside
      aria-label="Section quick navigation"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5 print:hidden"
    >
      {RAIL_SECTIONS.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollToElement(sec.id)}
            aria-label={`Scroll to ${sec.label}`}
            className="group flex items-center gap-2.5 cursor-pointer py-0.5 focus:outline-none"
          >
            <span
              className={`px-2 py-0.5 rounded-md text-[10px] font-mono transition-all duration-200 border ${
                isActive
                  ? "opacity-100 translate-x-0 bg-cyan-500/15 light:bg-[#702B40] text-cyan-300 light:text-[#FAF7F2] border-cyan-500/30 light:border-[#702B40] font-semibold"
                  : "opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-[#090e1a]/90 light:bg-[#FAF7F2]/95 text-slate-300 light:text-[#252B29] border-white/10 light:border-[#89958B]/35 shadow-sm"
              }`}
            >
              {sec.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? "w-2.5 h-2.5 bg-cyan-400 light:bg-[#702B40] shadow-[0_0_10px_rgba(34,211,238,0.8)] light:shadow-none ring-4 ring-cyan-400/20 light:ring-[#702B40]/20"
                  : "w-2 h-2 bg-white/25 light:bg-[#89958B]/60 group-hover:bg-cyan-400 light:group-hover:bg-[#702B40] group-hover:scale-125"
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
