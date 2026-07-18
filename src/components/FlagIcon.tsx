import type { SVGProps } from "react";

export function BrazilFlag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="32" height="24" rx="3" fill="#009C3B" />
      <path d="M16 3L29 12L16 21L3 12L16 3Z" fill="#FFDF00" />
      <circle cx="16" cy="12" r="6" fill="#002776" />
      <path
        d="M10.5 12C12.5 14.5 19.5 14.5 21.5 12C19.5 9.5 12.5 9.5 10.5 12Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function UsaFlag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="32" height="24" rx="3" fill="#FFFFFF" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={i * 1.846} width="32" height="1.846" fill="#B22234" />
      ))}
      <rect width="13" height="12.923" rx="1" fill="#3C3B6E" />
      {Array.from({ length: 9 }).map((_, row) =>
        Array.from({ length: row % 2 === 0 ? 6 : 5 }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={1.2 + col * 2.1 + (row % 2 === 0 ? 0 : 1.05)}
            cy={1.2 + row * 1.4}
            r="0.55"
            fill="#FFFFFF"
          />
        ))
      )}
    </svg>
  );
}

export function SpainFlag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="32" height="24" rx="3" fill="#AA151B" />
      <rect y="6" width="32" height="12" fill="#F1BF00" />
      <rect x="6" y="10" width="5" height="6" rx="0.5" fill="#AA151B" />
      <rect x="6" y="9.5" width="5" height="1" rx="0.3" fill="#AD1519" />
    </svg>
  );
}

export function SaudiFlag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="32" height="24" rx="3" fill="#006C35" />
      <text
        x="16"
        y="13"
        textAnchor="middle"
        fontSize="5"
        fill="#FFFFFF"
        fontFamily="serif"
      >
        ﷲ
      </text>
      <rect x="6" y="16" width="20" height="1" fill="#FFFFFF" />
    </svg>
  );
}

export function GermanyFlag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="32" height="8" rx="3" fill="#000000" />
      <rect y="6" width="32" height="10" fill="#DD0000" />
      <rect y="16" width="32" height="8" rx="3" fill="#FFCE00" />
      <rect width="32" height="24" rx="3" fill="none" />
    </svg>
  );
}

export function RussiaFlag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="32" height="8" rx="3" fill="#FFFFFF" />
      <rect y="8" width="32" height="8" fill="#0039A6" />
      <rect y="16" width="32" height="8" rx="3" fill="#D52B1E" />
    </svg>
  );
}

export function FranceFlag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="10.67" height="24" rx="3" fill="#002395" />
      <rect x="10.67" width="10.66" height="24" fill="#FFFFFF" />
      <rect x="21.33" width="10.67" height="24" rx="3" fill="#ED2939" />
    </svg>
  );
}

export function ItalyFlag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="10.67" height="24" rx="3" fill="#009246" />
      <rect x="10.67" width="10.66" height="24" fill="#FFFFFF" />
      <rect x="21.33" width="10.67" height="24" rx="3" fill="#CE2B37" />
    </svg>
  );
}

export function FlagIcon({ country, className }: { country: "br" | "us" | "es" | "sa" | "de" | "ru" | "fr" | "it"; className?: string }) {
  if (country === "br") return <BrazilFlag className={className} />;
  if (country === "es") return <SpainFlag className={className} />;
  if (country === "sa") return <SaudiFlag className={className} />;
  if (country === "de") return <GermanyFlag className={className} />;
  if (country === "ru") return <RussiaFlag className={className} />;
  if (country === "fr") return <FranceFlag className={className} />;
  if (country === "it") return <ItalyFlag className={className} />;
  return <UsaFlag className={className} />;
}
