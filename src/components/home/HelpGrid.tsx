import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BookOpen, Heart, MessageSquare } from "lucide-react";
import { Section, H2 } from "../ui/Section";

const tiles = [
  {
    label: "Talk to a doctor",
    to: "/patients",
    Icon: MessageSquare,
    tile: "bg-navy text-white",
    dot: "bg-white/15 text-white",
  },
  {
    label: "Child health & nutrition",
    to: "/services#maternal-child-health",
    Icon: Heart,
    tile: "bg-mint text-navy",
    dot: "bg-navy text-mint",
  },
  {
    label: "Health tips & stories",
    to: "/blog",
    Icon: BookOpen,
    tile: "bg-mist text-navy",
    dot: "bg-white text-pulse",
  },
];

export function HelpGrid() {
  return (
    <Section>
      <div className="mb-4 flex flex-col gap-1.5 lg:mb-6 lg:flex-row lg:items-end lg:justify-between">
        <H2>How can we help you today?</H2>
        <p className="m-0 flex items-center gap-1.5 text-[13px] text-muted lg:text-[15px]">
          Pick where to start
          <svg aria-hidden="true" width="46" height="22" viewBox="0 0 46 22" className="text-pulse">
            <path
              d="M2 4c10 12 24 15 38 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M34 9l6 5-7 3"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </p>
      </div>

      <div className="flex flex-col gap-2.5 lg:flex-row lg:gap-4">
        <Link
          to="/patients"
          className="relative block h-[170px] overflow-hidden rounded-3xl text-white lg:h-auto lg:min-h-[330px] lg:flex-[2_1_460px] lg:rounded-[30px]"
        >
          <img
            src="/images/hero/mother3.webp"
            alt=""
            loading="lazy"
            className="photo-soft absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: "center 35%" }}
          />
          <span
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top,rgba(11,15,57,0.94) 0%,rgba(11,15,57,0.55) 55%,rgba(29,50,242,0.35) 100%)",
            }}
          />
          <span aria-hidden="true" className="photo-grain" />
          <span className="absolute bottom-3.5 left-4 right-16 flex flex-col gap-0.5 lg:bottom-6 lg:left-7 lg:right-24 lg:gap-1.5">
            <span className="text-[11px] font-semibold tracking-wide text-mint lg:text-[13px]">FOR MOTHERS</span>
            <span className="text-[17px] font-semibold leading-snug lg:font-display lg:text-[28px] lg:font-bold">
              Pregnancy &amp; maternal care
            </span>
          </span>
          <span className="absolute bottom-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy lg:bottom-6 lg:right-6 lg:h-[54px] lg:w-[54px]">
            <ArrowUpRight size={18} strokeWidth={2.4} aria-hidden="true" />
          </span>
        </Link>

        <div className="grid grid-cols-2 gap-2.5 lg:flex-[2_1_460px] lg:gap-4">
          {tiles.map(({ label, to, Icon, tile, dot }) => (
            <Link
              key={label}
              to={to}
              className={`flex min-h-32 flex-col justify-between gap-5 rounded-[22px] p-3.5 lg:min-h-[157px] lg:rounded-[26px] lg:p-[22px] ${tile}`}
            >
              <span className={`flex h-10 w-10 items-center justify-center rounded-full lg:h-12 lg:w-12 ${dot}`}>
                <Icon size={19} aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold leading-snug lg:text-lg">{label}</span>
            </Link>
          ))}
          <Link
            to="/services"
            className="flex min-h-32 flex-col items-center justify-center gap-1.5 rounded-[22px] border-[1.5px] border-dashed border-care text-[13px] font-semibold text-pulse lg:min-h-[157px] lg:rounded-[26px] lg:text-[15px]"
          >
            All services
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
