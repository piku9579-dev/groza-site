"use client";

import { useState, type FormEvent } from "react";
import AnimateOnScroll from "../AnimateOnScroll";
import { COMPANY } from "../../lib/constants";

type ProductQuoteFormProps = {
  productTitle: string;
};

export default function ProductQuoteForm({ productTitle }: ProductQuoteFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const company = data.get("company") as string;
    const quantity = data.get("quantity") as string;
    const message = data.get("message") as string;

    const subject = encodeURIComponent(`GROZA Quote Request — ${productTitle}`);
    const body = encodeURIComponent(
      `Product: ${productTitle}\nName: ${name}\nEmail: ${email}\nCompany: ${company}\nQuantity: ${quantity}\n\nRequirements:\n${message}`,
    );

    try {
      window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-lg border border-metallic-border/60 bg-metallic/40 px-4 py-3 text-sm text-white placeholder:text-muted/60 backdrop-blur-sm transition focus:border-[#0066ff]/60 focus:outline-none focus:ring-1 focus:ring-[#0066ff]/40";

  return (
    <AnimateOnScroll variant="right">
      <form
        id="quote"
        onSubmit={handleSubmit}
        className="metallic-border rounded-2xl bg-metallic/30 p-6 backdrop-blur-sm lg:p-8"
      >
        <input type="hidden" name="product" value={productTitle} />

        <div className="space-y-5">
          <div>
            <label htmlFor="quote-name" className="mb-1.5 block text-sm font-medium text-white">
              Full Name
            </label>
            <input id="quote-name" name="name" type="text" required placeholder="John Smith" className={inputClass} />
          </div>

          <div>
            <label htmlFor="quote-email" className="mb-1.5 block text-sm font-medium text-white">
              Email Address
            </label>
            <input
              id="quote-email"
              name="email"
              type="email"
              required
              placeholder="john@company.com"
              className={inputClass}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-company" className="mb-1.5 block text-sm font-medium text-white">
                Company
              </label>
              <input id="quote-company" name="company" type="text" placeholder="Your Company Ltd." className={inputClass} />
            </div>
            <div>
              <label htmlFor="quote-quantity" className="mb-1.5 block text-sm font-medium text-white">
                Quantity
              </label>
              <input id="quote-quantity" name="quantity" type="text" placeholder="e.g. 10 units" className={inputClass} />
            </div>
          </div>

          <div>
            <label htmlFor="quote-message" className="mb-1.5 block text-sm font-medium text-white">
              Requirements
            </label>
            <textarea
              id="quote-message"
              name="message"
              required
              rows={4}
              placeholder={`Describe your ${productTitle.toLowerCase()} requirements...`}
              className={`${inputClass} resize-none`}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="accent-glow mt-6 w-full rounded-lg bg-[#0066ff] py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#0052cc] disabled:opacity-60"
        >
          {status === "submitting" ? "Sending..." : "Request Quote"}
        </button>

        {status === "success" && (
          <p className="mt-4 text-center text-sm text-green-400">
            Your email client has been opened. We will respond within 24 hours.
          </p>
        )}
        {status === "error" && (
          <p className="mt-4 text-center text-sm text-red-400">
            Something went wrong. Please email us at {COMPANY.email}.
          </p>
        )}
      </form>
    </AnimateOnScroll>
  );
}
