import type { ReactNode } from "react";

// The hand drawn mint stroke we use under key words in headlines.
export function Underline({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`relative whitespace-nowrap ${className}`}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        className="absolute left-0 -bottom-1.5 h-3 w-full md:-bottom-2 md:h-4"
      >
        <path
          d="M3 8c40-6 90-7 135-4 22 1 40 3 58 6"
          fill="none"
          stroke="#4BFFA2"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
