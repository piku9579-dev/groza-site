import type { ReactNode } from "react";
import AnimateOnScroll from "./AnimateOnScroll";
import { INDUSTRIES } from "../lib/constants";

const iconClass = "h-6 w-6 text-accent transition-transform duration-500 group-hover:scale-110";

const industryIcons: Record<string, ReactNode> = {
  "CNC Machining": (
    <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m0 12v3M3 12h3m12 0h3M6.3 6.3l2.1 2.1m7.2 7.2l2.1 2.1M6.3 17.7l2.1-2.1m7.2-7.2l2.1-2.1" />
      <circle cx="12" cy="12" r="4" strokeWidth={1.5} />
      <path strokeLinecap="round" d="M12 8v4l2.5 1.5" strokeWidth={1.5} />
    </svg>
  ),
  "Die & Mold Manufacturing": (
    <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 8l2-4h12l2 4" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 14h6M10 11h4" />
    </svg>
  ),
  "Heavy Engineering": (
    <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 18h18M6 18V9l6-4 6 4v9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 18v-5h6v5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v3M8 11h8" />
    </svg>
  ),
  "Automotive Components": (
    <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 17H3l2.5-7h13L21 17h-2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 10l2-4h6l2 4" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 13h4" />
    </svg>
  ),
  "Energy & Power": (
    <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-1.5 3-4 4.5-4 8a4 4 0 008 0c0-3.5-2.5-5-4-8z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 21h8M10 18h4" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 11v3" />
    </svg>
  ),
  "General Engineering": (
    <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.3 6.3a3.5 3.5 0 015.4 0l1.8 1.8a3.5 3.5 0 010 5.4l-1.8 1.8a3.5 3.5 0 01-5.4 0l-1.8-1.8a3.5 3.5 0 010-5.4l1.8-1.8z" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v2M12 20v2M2 12h2M20 12h2" />
    </svg>
  ),
};

export default function Industries() {
  return (
    <section id="industries" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 metallic-gradient opacity-40" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-metallic-border to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <AnimateOnScroll className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Industries Served
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-wide text-white sm:text-5xl">
            Machining &amp; Precision Tooling
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            GROZA tooling supports critical manufacturing sectors where accuracy,
            rigidity and process reliability define production success.
          </p>
        </AnimateOnScroll>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, index) => (
            <AnimateOnScroll key={industry.name} delay={index * 0.1}>
              <div className="group metallic-border flex h-full flex-col rounded-2xl bg-metallic/30 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-accent/20 hover:bg-metallic-light/40 hover:shadow-lg hover:shadow-accent/10 lg:p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 ring-1 ring-accent/20 transition-all duration-500 group-hover:bg-accent/20 group-hover:ring-accent/40">
                  {industryIcons[industry.name]}
                </div>
                <h3 className="font-display text-xl font-bold text-white transition-colors duration-300 group-hover:text-accent-light">
                  {industry.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {industry.description}
                </p>
                <div className="mt-4 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full" />
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
