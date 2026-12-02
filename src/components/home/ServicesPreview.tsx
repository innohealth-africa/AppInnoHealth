import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SERVICES } from "../../lib/content";
import { Section } from "../ui/Section";

export function ServicesPreview() {
  const [flagship, ...rest] = SERVICES;

  return (
    <Section className="flex flex-col gap-5 lg:flex-row lg:gap-14">
      <div className="lg:flex-[1_1_320px]">
        <h2 className="m-0 font-display text-2xl font-bold leading-tight text-navy lg:mb-[18px] lg:text-[42px] lg:leading-[1.2]">
          Five ways we strengthen care
        </h2>
        <p className="mb-7 mt-0 hidden text-base leading-[1.7] text-charcoal lg:block">
          From remote consultations to training the health workers who serve their own communities, each part of our work feeds
          the others.
        </p>
        <Link to="/services" className="hidden items-center gap-2 py-2.5 text-[15px] font-semibold text-pulse lg:inline-flex">
          Explore all services <ArrowRight size={16} strokeWidth={2.4} aria-hidden="true" />
        </Link>
      </div>

      <div className="lg:flex-[1.6_1_520px]">
        <Link
          to={`/services#${flagship.slug}`}
          className="bg-navy-glow mb-1.5 flex flex-col gap-3 rounded-3xl border border-navy-line p-5 text-white lg:mb-2 lg:flex-row lg:gap-7 lg:rounded-[30px] lg:p-[30px]"
        >
          <div className="flex items-center justify-between lg:block">
            <span className="font-display text-[30px] font-bold leading-none text-mint lg:text-5xl">01</span>
            <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold lg:hidden">Our flagship</span>
          </div>
          <div className="flex-1">
            <span className="mb-3 hidden rounded-full bg-white/15 px-3 py-1 text-xs font-semibold lg:inline-block">Our flagship</span>
            <h3 className="mb-2 mt-0 text-[17px] font-semibold lg:mb-2.5 lg:text-[22px]">{flagship.title}</h3>
            <p className="m-0 text-[13.5px] leading-relaxed text-[#E6EDFF] lg:text-[15.5px]">{flagship.text}</p>
          </div>
        </Link>

        {rest.map((s, i) => (
          <Link
            key={s.slug}
            to={`/services#${s.slug}`}
            className="flex items-start gap-3.5 border-b border-line px-1 py-[18px] text-navy lg:gap-7 lg:px-[30px] lg:py-6"
          >
            <span className="w-[30px] font-display text-lg font-bold text-sky lg:w-12 lg:text-2xl">{String(i + 2).padStart(2, "0")}</span>
            <span className="flex flex-1 flex-col gap-1 lg:gap-1.5">
              <span className="text-[15px] font-semibold lg:text-[19px]">{s.title}</span>
              <span className="text-[13px] leading-[1.55] text-body lg:text-[15px]">{s.text}</span>
            </span>
            <ArrowUpRight size={18} className="mt-0.5 shrink-0 lg:mt-1" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </Section>
  );
}
