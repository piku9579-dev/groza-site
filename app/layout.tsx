import type { Metadata } from "next";
import { Inter, Rajdhani } from "next/font/google";
import MachiningBackground from "./components/MachiningBackground";
import WhatsAppButton from "./components/WhatsAppButton";
import { COMPANY } from "./lib/constants";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GROZA | Precision Tooling. Engineered Performance.",
  description:
    "GROZA manufactures premium boring bars, anti-vibration tooling, special cutting tools, and custom tooling solutions for industrial manufacturing. Based in Bawal, Haryana, India.",
  keywords: [
    "boring bars",
    "anti-vibration boring bars",
    "cutting tools",
    "custom tooling",
    "CNC machining",
    "precision manufacturing",
    "GROZA",
    "Bawal Haryana",
  ],
  openGraph: {
    title: "GROZA | Precision Tooling. Engineered Performance.",
    description:
      "Premium industrial tooling solutions — boring bars, anti-vibration systems, and custom cutting tools. Contact GROZA in Bawal, Haryana.",
    type: "website",
    emails: [COMPANY.email],
    phoneNumbers: [COMPANY.phone],
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${rajdhani.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <MachiningBackground />
        <div className="relative z-0 flex min-h-full flex-col">{children}</div>
        <WhatsAppButton />
      </body>
    </html>
  );
}
