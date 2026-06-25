"use client";

import { HERO_STATS } from "../lib/constants";
import Logo from "./Logo";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col overflow-hidden bg-[#050505]"
    >
      {/* Full-screen video background — Hero only */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="hero-video-fade-in absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/hero-background.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/60 to-black/65" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_50%_40%,rgba(5,5,5,0.5),transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0066ff]/15 to-transparent" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-8 pt-28 text-center lg:pt-32">
        <div className="hero-fade-up mx-auto max-w-5xl" style={{ animationDelay: "0.05s" }}>
          <div className="mb-6 flex justify-center">
            <Logo
              priority
              className="block h-10 w-auto bg-transparent object-contain sm:h-11 md:h-12"
            />
          </div>

          <div
            className="hero-fade-up mb-8 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#050505]/50 px-4 py-1.5 backdrop-blur-md"
            style={{ animationDelay: "0.15s" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#0066ff]" />
            <span className="text-xs font-medium uppercase tracking-[0.28em] text-muted">
              Precision Manufacturing
            </span>
          </div>

          <h1
            className="hero-fade-up font-display text-4xl font-bold leading-[1.08] tracking-wide text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.75)] sm:text-5xl md:text-6xl lg:text-7xl lg:leading-[1.05] xl:text-[5.25rem]"
            style={{ animationDelay: "0.25s" }}
          >
            Precision Tooling for
            <br />
            <span className="bg-gradient-to-r from-white via-[#0066ff] to-[#60a5fa] bg-clip-text text-transparent">
              Modern Manufacturing
            </span>
          </h1>

          <p
            className="hero-fade-up mx-auto mt-7 max-w-3xl text-base leading-relaxed text-white/85 drop-shadow-[0_1px_10px_rgba(0,0,0,0.65)] sm:text-lg md:mt-8 md:text-xl md:leading-relaxed"
            style={{ animationDelay: "0.4s" }}
          >
            High Accuracy Machining, Custom Boring Bars, Fixtures, Automation
            &amp; Robotics Solutions.
          </p>

          <div
            className="hero-fade-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            style={{ animationDelay: "0.55s" }}
          >
            <a href="#products" className="hero-cta-primary w-full sm:w-auto">
              Explore Products
            </a>
            <a href="#contact" className="hero-cta-secondary w-full sm:w-auto">
              Get a Quote
            </a>
          </div>
        </div>

        <div
          className="hero-fade-up mt-16 flex flex-col items-center gap-2"
          style={{ animationDelay: "0.7s" }}
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted/70">
            Scroll
          </span>
          <div className="h-10 w-px bg-gradient-to-b from-[#0066ff]/50 to-transparent" />
        </div>
      </div>

      {/* Hero statistics strip */}
      <div className="relative z-10 border-t border-white/[0.06] bg-[#050505]/70 backdrop-blur-xl">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/[0.06] lg:grid-cols-4">
          {HERO_STATS.map((stat, index) => (
            <div
              key={stat.label}
              className="hero-fade-up group px-6 py-6 text-center transition-colors duration-300 hover:bg-white/[0.02] lg:py-8"
              style={{ animationDelay: `${0.65 + index * 0.1}s` }}
            >
              <p className="font-display text-2xl font-bold tracking-wide text-white transition-colors duration-300 group-hover:text-[#0066ff] sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 z-10 h-px bg-gradient-to-r from-transparent via-[#0066ff]/20 to-transparent" />
    </section>
  );
}
