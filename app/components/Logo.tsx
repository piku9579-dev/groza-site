import { COMPANY } from "../lib/constants";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

export default function Logo({ className, priority = false }: LogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      alt={`${COMPANY.name} logo`}
      className={className ?? "block h-9 w-auto bg-transparent object-contain lg:h-11"}
      style={{ objectFit: "contain" }}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
