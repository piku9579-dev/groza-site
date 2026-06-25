import Image from "next/image";
import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";
import { PRODUCTS } from "../lib/constants";

function ProductsBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="premium-blueprint absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_20%_30%,rgba(0,102,255,0.06),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_35%_25%_at_80%_70%,rgba(0,102,255,0.05),transparent_55%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505]/60" />
    </div>
  );
}

export default function ProductShowcase() {
  return (
    <section id="products" className="relative overflow-hidden bg-[#050505] py-24 lg:py-32">
      <ProductsBackground />

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0066ff]/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-metallic-border/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <AnimateOnScroll className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#0066ff]">
            Our Products
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-wide text-white sm:text-5xl lg:text-[3.25rem]">
            Precision Manufacturing Solutions
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Engineered for accuracy, productivity, and advanced manufacturing
            excellence.
          </p>
        </AnimateOnScroll>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product, index) => (
            <AnimateOnScroll key={product.title} delay={index * 0.08}>
              <Link
                href={`/products/${product.slug}`}
                className="product-card group relative flex h-full flex-col overflow-hidden rounded-2xl bg-metallic/20 ring-1 ring-white/[0.06] transition-all duration-500 hover:ring-[#0066ff]/35"
              >
                <div className="product-card-glow pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Product image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={encodeURI(product.image)}
                    alt={product.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-[#050505]/10" />
                  <div className="absolute inset-0 bg-[#050505]/25 transition-colors duration-500 group-hover:bg-[#0066ff]/[0.08]" />
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0066ff]/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute bottom-4 left-4 rounded-md bg-[#0066ff]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                    GROZA
                  </span>
                </div>

                {/* Card content */}
                <div className="relative flex flex-1 flex-col p-6 lg:p-7">
                  <h3 className="font-display text-xl font-bold tracking-wide text-white transition-colors duration-300 group-hover:text-[#0066ff] lg:text-[1.35rem]">
                    {product.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted lg:text-[0.9375rem]">
                    {product.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2">
                    <div className="h-px flex-1 bg-gradient-to-r from-[#0066ff]/50 to-transparent transition-all duration-500 group-hover:from-[#0066ff]" />
                    <svg
                      className="h-4 w-4 text-[#0066ff]/40 transition-all duration-500 group-hover:translate-x-1 group-hover:text-[#0066ff]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
