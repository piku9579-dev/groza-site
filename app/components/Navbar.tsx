"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { NAV_LINKS } from "../lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-500 ease-out ${
        scrolled
          ? "border-metallic-border/40 bg-[#050505]/88 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          : "border-white/[0.05] bg-[#050505]/55 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:h-[4.25rem] lg:px-8">
        <Link href="/" className="flex shrink-0 items-center" onClick={handleNavClick}>
          <Logo priority />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="relative px-4 py-2 text-[0.8125rem] font-medium tracking-[0.06em] text-muted uppercase transition-colors duration-300 ease-out hover:text-white after:absolute after:inset-x-4 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent/70 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/#contact"
          className="hidden rounded-md border border-accent/30 bg-accent px-5 py-2 text-sm font-semibold tracking-wide text-white transition-all duration-300 ease-out hover:border-accent/60 hover:bg-accent-light md:inline-block"
        >
          Get a Quote
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-white transition-colors duration-300 ease-out hover:border-white/20 hover:bg-white/[0.04] md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="flex flex-col items-center justify-center gap-1.5">
            <span
              className={`block h-px w-5 bg-current transition-all duration-300 ease-out ${
                menuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-5 bg-current transition-all duration-300 ease-out ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-px w-5 bg-current transition-all duration-300 ease-out ${
                menuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-40 bg-[#050505]/96 backdrop-blur-xl transition-opacity duration-400 ease-out md:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="flex h-full flex-col items-center justify-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block px-6 py-3 font-display text-xl font-semibold tracking-[0.12em] text-white uppercase transition-colors duration-300 ease-out hover:text-accent"
                onClick={handleNavClick}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="mt-6">
            <Link
              href="/#contact"
              className="inline-block rounded-md border border-accent/30 bg-accent px-8 py-3 text-sm font-semibold tracking-wide text-white transition-colors duration-300 ease-out hover:bg-accent-light"
              onClick={handleNavClick}
            >
              Get a Quote
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
