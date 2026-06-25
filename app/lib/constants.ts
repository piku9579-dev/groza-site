import { PRODUCT_DETAILS } from "./products";

export const COMPANY = {
  name: "GROZA",
  tagline: "Precision Tooling. Engineered Performance.",
  email: "grozaautomation@gmail.com",
  phone: "+91 95885 44240",
  whatsapp: "919588544240",
  whatsappMessage: `Hello GROZA,

I am interested in your products and would like a quotation.

Product:
Quantity:
Company Name:
Location:`,
  address: "Industrial Area, Bawal, Haryana, India",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Products", href: "/#products" },
  { label: "Industries", href: "/#industries" },
  { label: "About", href: "/#stats" },
  { label: "Contact", href: "/#contact" },
] as const;

export const PRODUCTS = PRODUCT_DETAILS.map(
  ({ slug, title, description, image, imageAlt }) => ({
    slug,
    title,
    description,
    image,
    imageAlt,
  }),
);

export const HERO_STATS = [
  { value: "0.01 mm", label: "Precision" },
  { value: "100+", label: "Projects" },
  { value: "Custom", label: "Solutions" },
  { value: "Industry", label: "Focused" },
] as const;

export const WHY_GROZA = [
  {
    title: "High Accuracy Machining",
    description:
      "Tight tolerances, superior surface finish, and consistent quality.",
  },
  {
    title: "Custom Tooling Solutions",
    description:
      "Boring bars and special tools engineered for specific applications.",
  },
  {
    title: "Engineering Expertise",
    description:
      "Practical manufacturing knowledge focused on real machining challenges.",
  },
  {
    title: "Future-Ready Manufacturing",
    description:
      "From tooling and fixtures to automation and robotics solutions.",
  },
] as const;

export const INDUSTRIES = [
  {
    name: "CNC Machining",
    description:
      "Precision boring, milling, turning and machining solutions.",
  },
  {
    name: "Die & Mold Manufacturing",
    description:
      "High-accuracy tooling for mold and die production.",
  },
  {
    name: "Heavy Engineering",
    description:
      "Tooling solutions for large industrial components and fabrication.",
  },
  {
    name: "Automotive Components",
    description:
      "Precision machining tools for engine, transmission and chassis parts.",
  },
  {
    name: "Energy & Power",
    description:
      "Tooling for turbines, power generation and energy equipment.",
  },
  {
    name: "General Engineering",
    description:
      "Custom cutting tools and boring bars for diverse engineering applications.",
  },
] as const;
