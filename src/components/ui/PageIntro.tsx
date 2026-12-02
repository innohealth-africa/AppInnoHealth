import type { ReactNode } from "react";
import { Link } from "react-router-dom";

// Breadcrumb plus page title, shared by the inner pages
export function PageIntro({ crumb, title, intro }: { crumb: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-6 lg:px-10 lg:pt-14">
      <p className="mb-3.5 text-[12.5px] text-muted lg:mb-5 lg:text-sm">
        <Link to="/" className="text-muted hover:text-navy">
          Home
        </Link>{" "}
        <span aria-hidden="true">/</span> <span className="font-medium text-navy">{crumb}</span>
      </p>
      <h1 className="m-0 font-display text-[31px] font-bold leading-[1.18] tracking-[-0.6px] text-navy lg:text-[56px] lg:leading-[1.12] lg:tracking-[-1.4px]">
        {title}
      </h1>
      {intro && <p className="mt-4 max-w-[560px] text-[15px] leading-[1.7] text-charcoal lg:mt-6 lg:text-[17px]">{intro}</p>}
    </section>
  );
}
