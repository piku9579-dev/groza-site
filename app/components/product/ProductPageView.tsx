import Image from "next/image";
import Link from "next/link";
import AnimateOnScroll from "../AnimateOnScroll";
import ProductFAQ from "./ProductFAQ";
import ProductQuoteForm from "./ProductQuoteForm";
import { COMPANY } from "../../lib/constants";
import { getRelatedProducts, type ProductDetail } from "../../lib/products";

type ProductPageViewProps = {
  product: ProductDetail;
};

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <AnimateOnScroll className="mb-10 lg:mb-12">
      <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#0066ff]">{label}</span>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-wide text-white sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 max-w-2xl text-muted">{description}</p>}
    </AnimateOnScroll>
  );
}

export default function ProductPageView({ product }: ProductPageViewProps) {
  const related = getRelatedProducts(product.slug);
  const whatsappMessage = `Hello GROZA,

I am interested in a quotation for: ${product.title}

Quantity:
Company Name:
Location:`;
  const whatsappHref = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <>
      {/* Breadcrumb + Hero */}
      <section className="relative overflow-hidden pt-24 lg:pt-28">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="premium-blueprint absolute inset-0 opacity-[0.04]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_0%,rgba(0,102,255,0.12),transparent_70%)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pb-12 lg:px-8 lg:pb-16">
          <nav aria-label="Breadcrumb" className="hero-fade-up mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <li>
                <Link href="/" className="transition hover:text-[#0066ff]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-muted/50">
                /
              </li>
              <li>
                <Link href="/#products" className="transition hover:text-[#0066ff]">
                  Products
                </Link>
              </li>
              <li aria-hidden="true" className="text-muted/50">
                /
              </li>
              <li className="font-medium text-white">{product.title}</li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="hero-fade-up" style={{ animationDelay: "0.1s" }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#050505]/50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.28em] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0066ff]" />
                GROZA Product
              </span>
              <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-wide text-white sm:text-5xl lg:text-[3.25rem]">
                {product.title}
              </h1>
              <p className="mt-4 text-lg text-[#60a5fa]">{product.tagline}</p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{product.description}</p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="hero-cta-primary">
                  WhatsApp Quote
                </a>
                <a href="#quote" className="hero-cta-secondary">
                  Request Quote
                </a>
              </div>
            </div>

            <div className="hero-fade-up relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/[0.08]" style={{ animationDelay: "0.2s" }}>
              <Image
                src={encodeURI(product.image)}
                alt={product.imageAlt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 via-transparent to-[#050505]/10" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0066ff]/40 to-transparent" />
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#0066ff]/20 to-transparent" />
      </section>

      {/* Overview */}
      <section className="relative py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading label="Overview" title="Product Overview" />
          <AnimateOnScroll>
            <div className="rounded-2xl border border-white/[0.06] bg-metallic/20 p-8 lg:p-10">
              <p className="text-base leading-relaxed text-muted sm:text-lg">{product.overview}</p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Key Features */}
      <section className="relative bg-[#050505]/50 py-20 lg:py-28">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-metallic-border/50 to-transparent" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading label="Capabilities" title="Key Features" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature, index) => (
              <AnimateOnScroll key={feature} delay={index * 0.06}>
                <li className="flex h-full gap-4 rounded-xl border border-white/[0.06] bg-metallic/25 p-5 transition-colors duration-300 hover:border-[#0066ff]/25 hover:bg-metallic/40">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0066ff]/10 text-[#0066ff]">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-sm leading-relaxed text-white/90 sm:text-[0.9375rem]">{feature}</span>
                </li>
              </AnimateOnScroll>
            ))}
          </ul>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="relative py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading label="Specifications" title="Technical Specifications" />
          <AnimateOnScroll>
            <div className="overflow-hidden rounded-2xl border border-white/[0.06] ring-1 ring-white/[0.04]">
              <table className="w-full text-left text-sm">
                <tbody>
                  {product.specifications.map((spec, index) => (
                    <tr
                      key={spec.label}
                      className={`border-b border-white/[0.06] last:border-0 ${
                        index % 2 === 0 ? "bg-metallic/20" : "bg-metallic/10"
                      }`}
                    >
                      <th className="w-2/5 px-5 py-4 font-display font-semibold tracking-wide text-white sm:px-6">
                        {spec.label}
                      </th>
                      <td className="px-5 py-4 text-muted sm:px-6">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Applications */}
      <section className="relative bg-[#050505]/50 py-20 lg:py-28">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-metallic-border/50 to-transparent" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            label="Industries"
            title="Applications"
            description="Where GROZA solutions deliver measurable performance in real production environments."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.applications.map((application, index) => (
              <AnimateOnScroll key={application} delay={index * 0.06}>
                <div className="group flex h-full items-start gap-4 rounded-xl border border-white/[0.06] bg-metallic/25 p-5 transition-all duration-300 hover:border-[#0066ff]/30">
                  <span className="font-display text-2xl font-bold leading-none text-[#0066ff]/40 transition-colors group-hover:text-[#0066ff]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-relaxed text-white/90">{application}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="relative py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading label="Gallery" title="Image Gallery" />
          <div className="grid gap-6 md:grid-cols-3">
            {product.gallery.map((item, index) => (
              <AnimateOnScroll key={`${item.caption}-${index}`} delay={index * 0.08}>
                <figure className="group overflow-hidden rounded-2xl border border-white/[0.06] bg-metallic/20 ring-1 ring-white/[0.04]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={encodeURI(item.src)}
                      alt={item.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
                  </div>
                  <figcaption className="px-4 py-3 text-sm text-muted">{item.caption}</figcaption>
                </figure>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative bg-[#050505]/50 py-20 lg:py-28">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-metallic-border/50 to-transparent" />
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <SectionHeading label="Support" title="Frequently Asked Questions" />
          <ProductFAQ items={product.faq} />
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="relative py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="relative overflow-hidden rounded-2xl border border-[#0066ff]/20 bg-gradient-to-br from-[#0066ff]/10 via-metallic/30 to-metallic/20 p-8 text-center lg:p-12">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(0,102,255,0.08),transparent_70%)]" />
              <div className="relative">
                <h2 className="font-display text-2xl font-bold tracking-wide text-white sm:text-3xl">
                  Get a Quote on WhatsApp
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted">
                  Connect directly with GROZA for pricing, lead times, and technical guidance on{" "}
                  {product.title.toLowerCase()}.
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#25D366] px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#20bd5a] hover:shadow-[0_4px_24px_rgba(37,211,102,0.35)]"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.884 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Request Quote Form */}
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-metallic-border/50 to-transparent" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <AnimateOnScroll variant="left">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#0066ff]">Get a Quote</span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-wide text-white sm:text-4xl">
                Request a Quote
              </h2>
              <p className="mt-4 text-muted">
                Share your requirements for {product.title}. Our engineering team will respond within 24 hours with
                tailored recommendations and pricing.
              </p>
              <div className="mt-8 space-y-4 text-sm text-muted">
                <p>
                  <span className="font-medium text-white">Email:</span>{" "}
                  <a href={`mailto:${COMPANY.email}`} className="transition hover:text-[#0066ff]">
                    {COMPANY.email}
                  </a>
                </p>
                <p>
                  <span className="font-medium text-white">Phone:</span>{" "}
                  <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="transition hover:text-[#0066ff]">
                    {COMPANY.phone}
                  </a>
                </p>
              </div>
            </AnimateOnScroll>
            <ProductQuoteForm productTitle={product.title} />
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="relative bg-[#050505]/50 py-20 lg:py-28">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-metallic-border/50 to-transparent" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading label="Explore More" title="Related Products" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <AnimateOnScroll key={item.slug} delay={index * 0.08}>
                <Link
                  href={`/products/${item.slug}`}
                  className="product-card group relative flex h-full flex-col overflow-hidden rounded-2xl bg-metallic/20 ring-1 ring-white/[0.06] transition-all duration-500 hover:ring-[#0066ff]/35"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={encodeURI(item.image)}
                      alt={item.imageAlt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold tracking-wide text-white transition-colors group-hover:text-[#0066ff]">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-muted">{item.description}</p>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
