"use client";

import { useState } from "react";
import AnimateOnScroll from "../AnimateOnScroll";
import type { ProductFAQ as ProductFAQItem } from "../../lib/products";

type ProductFAQProps = {
  items: ProductFAQItem[];
};

export default function ProductFAQ({ items }: ProductFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <AnimateOnScroll key={item.question} delay={index * 0.05}>
            <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-metallic/25 ring-1 ring-white/[0.04] transition-colors duration-300 hover:border-[#0066ff]/20">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.02]"
                aria-expanded={isOpen}
              >
                <span className="font-display text-base font-semibold tracking-wide text-white sm:text-lg">
                  {item.question}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0066ff]/10 text-[#0066ff] transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        );
      })}
    </div>
  );
}
