import type { ReactNode } from "react";
import AnimateOnScroll from "./AnimateOnScroll";
import { WHY_GROZA } from "../lib/constants";

const iconClass =
  "h-7 w-7 text-[#0066ff] transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(0,102,255,0.5)]";

const whyGrozaIcons: Record<string, ReactNode> = {
  "High Accuracy Machining": (
    <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="12" cy="12" r="8" />
      <path strokeLinecap="round" d="M12 4v16M4 12h16" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    </svg>
  ),
  "Custom Tooling Solutions": (
    <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <rect x="3" y="10" width="14" height="4" rx="1" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 12h4l-2 3v-6l2 3" />
      <path strokeLinecap="round" d="M7 10v4M11 10v4" strokeWidth={1} opacity="0.5" />
    </svg>
  ),
  "Engineering Expertise": (
    <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l3 2" />
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" d="M12 3v1M12 20v1M3 12h1M20 12h1" strokeWidth={1} opacity="0.4" />
    </svg>
  ),
  "Future-Ready Manufacturing": (
    <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v3M9 7h6" />
      <rect x="8" y="7" width="8" height="5" rx="1" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 12v3M8 18h8M10 15h4" />
      <circle cx="6" cy="18" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="18" cy="18" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  ),
};

export default function Stats() {
  return (
    <section id="stats" className="relative overflow-hidden bg-[#050505] py-24 lg:py-32">
      <div className="premium-blueprint absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 via-transparent to-[#050505]/60" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0066ff]/25 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <AnimateOnScroll className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#0066ff]">
            Why GROZA
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-wide text-white sm:text-5xl">
            Why Manufacturers Choose GROZA
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Precision engineering solutions designed to improve accuracy,
            productivity, and machining performance.
          </p>
        </AnimateOnScroll>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:gap-8">
          {WHY_GROZA.map((item, index) => (
            <AnimateOnScroll key={item.title} delay={index * 0.1}>
              <article className="product-card group relative flex h-full flex-col rounded-2xl p-6 lg:p-8">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.07] via-white/[0.02] to-transparent backdrop-blur-xl" />
                <div className="absolute inset-0 rounded-2xl bg-metallic/20" />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-white/[0.06] transition-all duration-500 group-hover:ring-[#0066ff]/30" />
                <div className="product-card-glow absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#0066ff]/10 ring-1 ring-[#0066ff]/20 transition-all duration-500 group-hover:bg-[#0066ff]/15 group-hover:ring-[#0066ff]/40">
                    {whyGrozaIcons[item.title]}
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-wide text-white transition-colors duration-300 group-hover:text-[#0066ff] lg:text-[1.35rem]">
                    {item.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted lg:text-[0.9375rem]">
                    {item.description}
                  </p>

                  <div className="mt-6 h-px w-0 bg-gradient-to-r from-[#0066ff]/60 to-transparent transition-all duration-500 group-hover:w-full" />
                </div>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
