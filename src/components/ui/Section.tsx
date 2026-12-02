import type { ReactNode } from "react";

// Standard page width and spacing between sections
export function Section({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`mx-auto max-w-[1200px] px-4 pt-11 lg:px-10 lg:pt-24 ${className}`}>
      {children}
    </section>
  );
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`m-0 font-display text-[22px] font-bold leading-tight text-navy lg:text-[36px] ${className}`}>{children}</h2>
  );
}

// Small stamp with the brand "i" inside a ring of text
export function Stamp({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={className}>
      <circle cx="50" cy="50" r="49" fill="#0B0F39" />
      <path id={id} d="M50 50m-34 0a34 34 0 1 1 68 0a34 34 0 1 1-68 0" fill="none" />
      <text fontFamily="Poppins,sans-serif" fontSize="9.6" fontWeight="600" letterSpacing="1.6" fill="#CADBFF">
        <textPath href={`#${id}`}>EVERY MOTHER · EVERY CHILD · </textPath>
      </text>
      <circle cx="50" cy="40" r="6" fill="#4BFFA2" />
      <rect x="43" y="50" width="14" height="20" rx="7" fill="#3C73FF" />
    </svg>
  );
}
