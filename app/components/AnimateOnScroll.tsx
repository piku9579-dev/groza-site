"use client";

import { useEffect, useRef, type ReactNode } from "react";

type AnimationVariant = "up" | "left" | "right";

interface AnimateOnScrollProps {
  children: ReactNode;
  className?: string;
  variant?: AnimationVariant;
  delay?: number;
  threshold?: number;
}

const variantClass: Record<AnimationVariant, string> = {
  up: "animate-on-scroll",
  left: "animate-on-scroll-left",
  right: "animate-on-scroll-right",
};

export default function AnimateOnScroll({
  children,
  className = "",
  variant = "up",
  delay = 0,
  threshold = 0.15,
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const delayClass =
    delay > 0 ? `stagger-${Math.min(Math.round(delay * 10), 6)}` : "";

  return (
    <div
      ref={ref}
      className={`${variantClass[variant]} ${delayClass} ${className}`}
    >
      {children}
    </div>
  );
}
