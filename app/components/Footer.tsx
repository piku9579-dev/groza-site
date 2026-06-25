import Link from "next/link";
import { COMPANY, NAV_LINKS, PRODUCTS } from "../lib/constants";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-metallic-border/50 bg-metallic/20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center">
              <Logo />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {COMPANY.tagline}
            </p>
            <p className="mt-2 text-sm text-muted/70">
              Premium industrial tooling for precision manufacturing worldwide.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted transition hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Products
            </h4>
            <ul className="mt-4 space-y-3">
              {PRODUCTS.map((product) => (
                <li key={product.title}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-sm text-muted transition hover:text-accent"
                  >
                    {product.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>
                <a href={`mailto:${COMPANY.email}`} className="transition hover:text-accent">
                  {COMPANY.email}
                </a>
              </li>
              <li>
                <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="transition hover:text-accent">
                  {COMPANY.phone}
                </a>
              </li>
              <li>{COMPANY.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-metallic-border/30 pt-8 sm:flex-row">
          <p className="text-xs text-muted">
            &copy; {currentYear} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/#products" className="text-xs text-muted transition hover:text-accent">
              Products
            </Link>
            <Link href="/#contact" className="text-xs text-muted transition hover:text-accent">
              Privacy Policy
            </Link>
            <Link href="/#contact" className="text-xs text-muted transition hover:text-accent">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
