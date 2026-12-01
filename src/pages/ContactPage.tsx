import { AlertTriangle, ArrowRight, ArrowUpRight, Instagram, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { Underline } from "../components/ui/Underline";
import { ContactForm } from "../components/forms/ContactForm";
import { SITE } from "../lib/site";

const ROUTES = [
  { t: "I need medical care", d: "Request a consultation on our patients page", to: "/patients" },
  { t: "I am a health professional", d: "Join our network on the doctors page", to: "/doctors" },
  { t: "I want to partner or fund", d: "Use the form and pick Partnership", to: "/contact?topic=Partnership#send-message" },
];

const mapsLink = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

function Follow({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <h2 className="m-0 mb-3 text-[15px] font-semibold text-navy">Follow our work</h2>
      <div className="flex gap-2.5">
        {[
          { label: "Instagram", href: SITE.instagram, Icon: Instagram },
          { label: "LinkedIn", href: SITE.linkedin, Icon: Linkedin },
        ].map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[50px] flex-1 items-center justify-center gap-2 rounded-[14px] border border-field bg-white text-[13.5px] font-medium text-navy hover:border-navy"
          >
            <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}

const Emergency = () => (
  <div className="mt-6 flex items-start gap-2.5 rounded-2xl bg-[#FFF4E5] px-3.5 py-3">
    <AlertTriangle size={18} strokeWidth={2.2} className="mt-px shrink-0 text-[#9A4A00]" aria-hidden="true" />
    <span className="text-[12.5px] leading-normal text-[#5C2E00]">
      <strong className="font-semibold">Medical emergency?</strong> Don't wait for a reply. Go to the nearest hospital
      or call 112.
    </span>
  </div>
);

// A simple drawn map tile. The real location opens in Google Maps.
const MapTile = ({ tall }: { tall?: boolean }) => (
  <div
    aria-hidden="true"
    className={`relative overflow-hidden bg-mist ${tall ? "h-[120px] lg:h-[220px]" : "h-[120px]"}`}
    style={{
      backgroundImage:
        "linear-gradient(#DCE6FB 1px,transparent 1px),linear-gradient(90deg,#DCE6FB 1px,transparent 1px)",
      backgroundSize: "28px 28px",
    }}
  >
    <div className="absolute -left-5 top-[58px] h-2.5 w-[900px] -rotate-[8deg] bg-white lg:h-3" />
    <div className="absolute -top-5 left-[42%] h-[280px] w-2.5 rotate-12 bg-white lg:left-[58%] lg:w-3" />
    <span className="absolute left-1/2 top-1/2 -ml-[22px] -mt-[34px] flex h-11 w-11 -rotate-45 items-center justify-center rounded-[50%_50%_50%_0] bg-navy">
      <span className="h-3.5 w-3.5 rounded-full bg-mint" />
    </span>
  </div>
);

export default function ContactPage() {
  const [params] = useSearchParams();
  const topic = params.get("topic") ?? "General";

  return (
    <>
      <section className="mx-auto grid max-w-[1200px] grid-cols-1 px-4 pt-[26px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:px-10 lg:pt-14">
        {/* Intro and direct contacts */}
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="m-0 mb-3.5 text-[12.5px] text-muted lg:mb-[22px] lg:text-sm">
            <Link to="/" className="text-muted hover:text-navy">
              Home
            </Link>{" "}
            <span aria-hidden="true">/</span> <span className="font-medium text-navy">Contact</span>
          </p>
          <h1 className="m-0 mb-3.5 font-display text-[34px] font-bold leading-[1.15] tracking-[-0.8px] text-navy lg:mb-5 lg:text-[64px] lg:leading-[1.05] lg:tracking-[-1.8px]">
            Let's <Underline className="text-pulse">talk</Underline>.
          </h1>
          <p className="m-0 mb-[22px] max-w-[440px] text-[15px] leading-[1.7] text-charcoal lg:mb-8 lg:text-[17px] lg:leading-[1.75]">
            Questions, partnerships or press? Reach the InnoHealth team directly, or send us a message.
          </p>
          <div className="flex flex-col gap-2.5">
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-3.5 rounded-[20px] bg-navy p-4 text-white hover:bg-steel lg:rounded-3xl lg:p-5"
            >
              <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] bg-mint text-navy">
                <Mail size={20} aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-xs text-care">Email us</span>
                <span className="whitespace-nowrap text-sm font-semibold">{SITE.email}</span>
              </span>
            </a>
            {[
              { label: "Call us", href: SITE.phoneHref, Icon: Phone, box: "bg-mist text-pulse", ext: false },
              {
                label: "Chat on WhatsApp",
                href: SITE.whatsappHref,
                Icon: MessageCircle,
                box: "bg-[#E7F8EE] text-[#128C4B]",
                ext: true,
              },
            ].map(({ label, href, Icon, box, ext }) => (
              <a
                key={label}
                href={href}
                target={ext ? "_blank" : undefined}
                rel={ext ? "noopener noreferrer" : undefined}
                className="flex items-center gap-3.5 rounded-[20px] border border-line bg-white p-4 text-navy hover:border-sky lg:rounded-3xl lg:p-5"
              >
                <span className={`flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] ${box}`}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="flex flex-1 flex-col gap-0.5">
                  <span className="text-xs text-muted">{label}</span>
                  <span className="text-[15px] font-semibold">{SITE.phoneDisplay}</span>
                </span>
                <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
              </a>
            ))}
          </div>
          <Follow className="mt-[30px] hidden lg:block" />
        </div>

        {/* Shortcuts */}
        <div className="pt-9 lg:col-start-1 lg:row-start-2 lg:pt-9">
          <h2 className="m-0 mb-3.5 font-display text-[21px] font-bold text-navy lg:mb-2.5 lg:font-sans lg:text-[15px] lg:font-semibold">
            Looking for something specific?
          </h2>
          <div className="flex flex-col border-t-2 border-navy">
            {ROUTES.map((r) => (
              <Link
                key={r.t}
                to={r.to}
                className="group flex items-center gap-3.5 border-b border-line px-0.5 py-4 text-navy"
              >
                <span className="flex flex-1 flex-col gap-[3px]">
                  <span className="text-[15px] font-semibold group-hover:text-steel lg:text-[15.5px]">{r.t}</span>
                  <span className="text-[12.5px] text-body lg:text-[13.5px]">{r.d}</span>
                </span>
                <ArrowRight
                  size={18}
                  strokeWidth={2.2}
                  className="transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>

        {/* Message form */}
        <div
          id="send-message"
          className="-mx-1 mt-9 scroll-mt-20 rounded-[28px] border border-line bg-white px-4 py-[22px] shadow-[0_18px_40px_rgba(11,15,57,0.08)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:mt-0 lg:self-start lg:rounded-[36px] lg:p-10 lg:shadow-[0_24px_60px_rgba(11,15,57,0.08)]"
        >
          <h2 className="m-0 mb-1.5 font-display text-[22px] font-bold text-navy lg:text-[30px]">Send us a message</h2>
          <p className="m-0 mb-5 text-[13px] leading-[1.55] text-muted">
            We reply by email. Fields marked * are required.
          </p>
          <ContactForm initialTopic={topic} />
        </div>
      </section>

      {/* Offices */}
      <section className="mx-auto max-w-[1200px] px-4 pt-10 lg:px-10 lg:pt-[100px]">
        <h2 className="m-0 mb-3.5 font-display text-[21px] font-bold text-navy lg:mb-[26px] lg:text-4xl">Visit us</h2>
        <div className="grid gap-3 lg:grid-cols-2 lg:gap-5">
          {SITE.offices.map((o) => (
            <div key={o.city} className="overflow-hidden rounded-3xl border border-line bg-white">
              <MapTile tall />
              <div className="p-4 lg:px-6 lg:py-[22px]">
                <p className="m-0 mb-1 text-[11.5px] font-semibold uppercase tracking-[0.6px] text-pulse">{o.tag}</p>
                <p className="m-0 mb-1 text-base font-semibold text-navy lg:text-xl">{o.city}</p>
                <p className="m-0 mb-3 text-[13.5px] text-body">{o.address}</p>
                <a
                  href={mapsLink(o.address)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1.5 text-[13px] font-semibold"
                >
                  Open in Google Maps <ArrowUpRight size={13} strokeWidth={2.4} aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
        <Follow className="mt-9 lg:hidden" />
        <Emergency />
      </section>
    </>
  );
}
