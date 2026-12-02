import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram, Linkedin, MessageCircle, ShieldCheck } from "lucide-react";
import { SITE } from "../../lib/site";

const explore = [
  { to: "/about", label: "About us" },
  { to: "/services", label: "Services" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

const socials = [
  { label: "Instagram", href: SITE.instagram, Icon: Instagram },
  { label: "LinkedIn", href: SITE.linkedin, Icon: Linkedin },
  { label: "WhatsApp", href: SITE.whatsappHref, Icon: MessageCircle },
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
        <div className="flex flex-col gap-8 border-navy-line lg:flex-row lg:justify-between lg:gap-10 xl:gap-12 lg:border-b lg:pb-12">
          <div className="lg:min-w-0 lg:max-w-[520px] lg:flex-[1.4]">
            <p className="mb-6 font-display text-[26px] font-bold leading-tight text-white lg:mb-7 lg:text-[34px] xl:text-[40px]">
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

          <div className="hidden flex-col gap-3.5 text-sm leading-relaxed lg:flex lg:w-[200px] lg:shrink-0 xl:w-[220px]">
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

        {/* Bottom: logo and socials, registration card, legal line */}
        <div className="mt-8 border-t border-navy-line pt-7 lg:mt-0 lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-x-6 lg:border-0 lg:pt-8">
          <div className="flex items-center justify-between gap-4 lg:justify-start lg:gap-7">
            <img
              src="/images/branding/logo-light.png"
              alt="innoHealth Technologies"
              className="h-[34px] w-auto lg:h-10"
            />
            <div className="flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-line text-frost hover:border-mint hover:text-mint"
                >
                  <Icon size={17} strokeWidth={1.9} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3.5 rounded-[20px] border border-navy-line bg-navy-soft px-4 py-3.5 lg:mt-0 lg:justify-self-end lg:gap-2.5 lg:rounded-full lg:py-2.5 lg:pl-3 lg:pr-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint/10 text-mint lg:h-8 lg:w-8">
              <ShieldCheck size={19} aria-hidden="true" />
            </span>
            <span className="flex flex-col gap-0.5 lg:flex-row lg:gap-1.5 lg:text-[13px]">
              <span className="text-[13.5px] font-semibold text-white lg:text-[13px]">
                CAC registered · {SITE.rcNumber}
              </span>
              <span className="hidden text-care lg:inline" aria-hidden="true">
                ·
              </span>
              <span className="text-xs text-care lg:text-[13px]">Offices in Kaduna &amp; Katsina</span>
            </span>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-navy-line pt-5 lg:col-span-2 lg:mt-7 lg:flex-row-reverse lg:items-center lg:justify-between lg:gap-4 lg:pt-6">
            <nav aria-label="Legal" className="flex gap-6 text-[13.5px] lg:text-[13px]">
              <Link to="/privacy" className="text-frost underline-offset-4 hover:text-white hover:underline">
                Privacy policy
              </Link>
              <Link to="/terms" className="text-frost underline-offset-4 hover:text-white hover:underline">
                Terms of use
              </Link>
            </nav>
            <p className="m-0 text-xs text-care lg:text-[13px]">
              © {year} {SITE.legalName}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div className="flex flex-col text-[15px] lg:w-auto lg:shrink-0 xl:w-40">
      <p className="mb-2 hidden text-[13px] font-semibold text-care lg:block">{title}</p>
      {links.map((l) => (
        <Link key={l.label} to={l.to} className="py-2.5 text-white hover:text-mint lg:py-1.5">
          {l.label}
        </Link>
      ))}
    </div>
  );
}
