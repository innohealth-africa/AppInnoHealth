import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, SITE } from "../../lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu whenever the page changes
  useEffect(() => setOpen(false), [pathname]);

  // Stop the page behind the menu from scrolling
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#EDF1FB] bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-4 py-2.5 lg:px-10 lg:py-3.5">
          <Link to="/" aria-label="InnoHealth home" className="shrink-0">
            <img src="/images/branding/logo-dark.png" alt="innoHealth Technologies" className="h-[30px] w-auto lg:h-[38px]" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 text-[14.5px] font-medium lg:flex">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) => (isActive ? "text-pulse" : "text-steel hover:text-navy")}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/patients"
            className="hidden h-12 items-center gap-2 rounded-full bg-navy pl-5 pr-2 text-sm font-semibold text-white hover:bg-steel lg:inline-flex"
          >
            Book a consultation
            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-mint text-navy">
              <ArrowUpRight size={15} strokeWidth={2.6} aria-hidden="true" />
            </span>
          </Link>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white lg:hidden"
          >
            <Menu size={18} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>
      </header>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-navy lg:hidden">
          <div className="flex items-center justify-between px-4 py-2.5">
            <img src="/images/branding/logo-light.png" alt="innoHealth Technologies" className="h-[30px] w-auto" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#3A4580] text-white"
            >
              <X size={18} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-6 flex flex-col px-5">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-navy-line py-4 font-display text-[22px] font-bold ${
                    isActive ? "text-mint" : "text-white"
                  }`
                }
              >
                {l.label}
                <ArrowUpRight size={18} className="text-care" aria-hidden="true" />
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto flex flex-col gap-3 px-5 pb-8 pt-10">
            <Link
              to="/patients"
              className="flex h-14 items-center justify-center rounded-full bg-mint text-[15px] font-semibold text-navy"
            >
              Book a consultation
            </Link>
            <div className="flex gap-3">
              <a href={SITE.phoneHref} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-[#3A4580] text-sm text-white">
                <Phone size={16} aria-hidden="true" /> Call
              </a>
              <a href={`mailto:${SITE.email}`} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-[#3A4580] text-sm text-white">
                <Mail size={16} aria-hidden="true" /> Email
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
