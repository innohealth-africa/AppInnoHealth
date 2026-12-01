import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

type Variant = "navy" | "mint" | "outline" | "outline-dark" | "white";

type Props = {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: Variant;
  withArrow?: boolean;
  icon?: ReactNode;
  className?: string;
};

const base =
  "inline-flex items-center justify-between gap-3 rounded-full font-semibold transition-colors h-14 text-[15px]";

const styles: Record<Variant, string> = {
  navy: "bg-navy text-white hover:bg-steel",
  mint: "bg-mint text-navy hover:bg-[#3df294]",
  outline: "border-[1.5px] border-frost text-navy hover:border-navy justify-center px-6",
  "outline-dark": "border-[1.5px] border-[#3A4580] text-white hover:border-care justify-center px-6",
  white: "bg-white text-navy hover:bg-mist justify-center px-6",
};

// Pill button. With an arrow it gets the round icon on the right, like the designs.
export function Button({ children, to, href, variant = "navy", withArrow = false, icon, className = "" }: Props) {
  const arrow = withArrow || icon;
  const circle =
    variant === "mint" ? "bg-navy text-mint" : variant === "navy" ? "bg-mint text-navy" : "bg-navy text-mint";

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${circle}`}>
          {icon ?? <ArrowUpRight size={18} strokeWidth={2.4} aria-hidden="true" />}
        </span>
      )}
    </>
  );

  const cls = `${base} ${styles[variant]} ${arrow ? "pl-6 pr-1.5" : ""} ${className}`;

  if (to) {
    return (
      <Link to={to} className={cls}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={cls}>
      {content}
    </a>
  );
}
