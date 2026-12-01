import { Link } from "react-router-dom";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { SITE } from "../../lib/site";

const explore = [
  { to: "/about", label: "About us" },
  { to: "/services", label: "Services" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

const care = [
  { to: "/patients", label: "For patients" },
  { to: "/doctors", label: "For doctors" },
  { to: "/patients", label: "Book a consultation" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-11 rounded-t-[32px] bg-navy text-frost lg:mt-28 lg:rounded-t-[48px]">
      <div className="mx-auto max-w-[1200px] px-5 pb-28 pt-8 lg:px-10 lg:pb-10 lg:pt-[72px]">
        <div className="flex flex-col gap-8 border-navy-line lg:flex-row lg:flex-wrap lg:justify-between lg:gap-12 lg:border-b lg:pb-12">
          <div className="lg:max-w-[520px] lg:flex-[1.4]">
            <p className="mb-6 font-display text-[26px] font-bold leading-tight text-white lg:mb-7 lg:text-[40px]">
              Let's build a healthier Africa, together.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex h-14 w-full items-center justify-between gap-4 rounded-full bg-mint pl-5 pr-2 text-sm font-semibold text-navy sm:w-auto lg:h-[60px] lg:pl-6 lg:text-base"
            >
              <span className="whitespace-nowrap">{SITE.email}</span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-mint lg:h-[46px] lg:w-[46px]">
                <ArrowUpRight size={17} strokeWidth={2.4} aria-hidden="true" />
              </span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-4 lg:contents">
            <FooterList title="Explore" links={explore} />
            <FooterList title="Get care" links={care} />
          </div>

          <div className="hidden flex-col gap-3.5 text-sm leading-relaxed lg:flex lg:w-[220px]">
            <p className="text-[13px] font-semibold text-care">Offices</p>
            {SITE.offices.map((o) => (
              <span key={o.city}>
                <strong className="font-semibold text-white">{o.city}</strong>
                <br />
                {o.address.replace(", Nigeria", "")}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-5 lg:mt-0 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:pt-8">
          <img src="/images/branding/logo-light.png" alt="innoHealth Technologies" className="h-[34px] w-fit lg:order-1 lg:h-10" />
          <span className="flex w-fit items-start gap-2.5 rounded-2xl border border-dashed border-steel px-4 py-3 text-xs leading-relaxed lg:order-2 lg:items-center lg:rounded-full lg:text-[13px]">
            <ShieldCheck size={18} className="shrink-0 text-mint" aria-hidden="true" />
            <span>
              CAC registered · {SITE.rcNumber}
              <span className="lg:hidden">
                <br />
              </span>
              <span className="hidden lg:inline"> · </span>
              Offices in Kaduna &amp; Katsina
            </span>
          </span>
          <p className="m-0 text-xs leading-relaxed text-care lg:order-3 lg:text-[13px]">
            © {year} {SITE.legalName}
            <span className="lg:hidden">
              <br />
            </span>
            <span className="hidden lg:inline"> · </span>
            <Link to="/privacy" className="text-care hover:text-white">
              Privacy
            </Link>{" "}
            ·{" "}
            <Link to="/terms" className="text-care hover:text-white">
              Terms
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div className="flex flex-col text-[15px] lg:w-40">
      <p className="mb-2 hidden text-[13px] font-semibold text-care lg:block">{title}</p>
      {links.map((l) => (
        <Link key={l.label} to={l.to} className="py-2.5 text-white hover:text-mint lg:py-1.5">
          {l.label}
        </Link>
      ))}
    </div>
  );
}
