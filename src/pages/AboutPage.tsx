import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { FOCUS, GOVERNANCE, JOURNEY, MISSION, TEAM, VALUES, VISION } from "../lib/content";
import { SITE } from "../lib/site";
import { Underline } from "../components/ui/Underline";
import { Photo } from "../components/ui/Photo";
import { Section } from "../components/ui/Section";
import { Button } from "../components/ui/Button";

// Colour treatment for each of the six values, in order
const VALUE_STYLES = [
  { box: "bg-navy", title: "text-white", num: "text-mint", text: "text-frost" },
  { box: "bg-mist", title: "text-navy", num: "text-pulse", text: "text-body" },
  { box: "bg-mist", title: "text-navy", num: "text-pulse", text: "text-body" },
  { box: "bg-mint", title: "text-navy", num: "text-navy", text: "text-[#1C3A2B]" },
  { box: "bg-steel", title: "text-white", num: "text-mint", text: "text-[#DDE5FA]" },
  { box: "bg-mist", title: "text-navy", num: "text-pulse", text: "text-body" },
];

const h2 = "m-0 font-display text-[23px] font-bold leading-tight text-navy lg:text-[38px]";

export default function AboutPage() {
  const faces = [TEAM[0], TEAM[4], TEAM[1], TEAM[7]];

  return (
    <>
      {/* Opening */}
      <section className="mx-auto flex max-w-[1200px] flex-col px-4 pt-6 lg:flex-row lg:items-center lg:gap-16 lg:px-10 lg:pt-14">
        <div className="lg:flex-[1.1_1_460px]">
          <p className="mb-3.5 mt-0 text-[12.5px] text-muted lg:mb-5 lg:text-sm">
            <Link to="/" className="text-muted hover:text-navy">
              Home
            </Link>{" "}
            <span aria-hidden="true">/</span> <span className="font-medium text-navy">About us</span>
          </p>
          <h1 className="m-0 font-display text-[31px] font-bold leading-[1.18] tracking-[-0.6px] text-navy lg:text-[56px] lg:leading-[1.12] lg:tracking-[-1.4px]">
            Distance should never decide <Underline className="text-pulse">who gets care</Underline>.
          </h1>
          <p className="mb-6 mt-4 max-w-[540px] text-[15px] leading-[1.7] text-charcoal lg:mb-9 lg:mt-6 lg:text-[17px] lg:leading-[1.75]">
            {SITE.legalName} is a social enterprise building digital health systems that make care accessible, affordable and
            fair for communities that are often left behind.
          </p>

          {/* Desktop fact row */}
          <div className="hidden border-y border-line lg:flex">
            <Fact label="FOUNDED" value="2025" big />
            <Fact label="OFFICES" value="Kaduna & Katsina" divider />
            <Fact label="CAC REGISTERED" value={SITE.rcNumber} divider />
          </div>
        </div>

        <div className="relative h-[250px] lg:h-[540px] lg:max-w-[480px] lg:flex-[1_1_400px]">
          <Photo
            src="/images/hero/mother4.webp"
            alt="A smiling mother holding her baby"
            position="center 25%"
            overlay="linear-gradient(180deg,rgba(29,50,242,0.25),rgba(11,15,57,0.55))"
            className="absolute left-0 top-0 h-60 w-[200px] rounded-[100px_100px_22px_22px] lg:h-[520px] lg:w-[78%] lg:rounded-[200px_200px_32px_32px]"
          />

          {/* Phone: founding card */}
          <div className="absolute right-0 top-[22px] w-[148px] rounded-[22px] border border-line bg-white px-4 py-[18px] shadow-[0_18px_40px_rgba(11,15,57,0.14)] lg:hidden">
            <span className="block text-[11px] font-semibold tracking-[0.6px] text-muted">FOUNDED</span>
            <span className="mt-1 block font-display text-[40px] font-bold leading-none text-navy">2025</span>
            <span aria-hidden="true" className="my-2.5 block h-1 w-7 rounded-sm bg-mint" />
            <span className="block text-[12.5px] leading-snug text-steel">Incorporated with the CAC in Kaduna</span>
            <span className="mt-1.5 block text-[11px] text-muted">{SITE.rcNumber}</span>
          </div>

          {/* Phone: faces. Desktop: people card */}
          <div className="absolute bottom-0 right-2 flex lg:hidden">
            {faces.slice(0, 3).map((m, i) => (
              <img key={m.name} src={m.img} alt="" className={`h-11 w-11 rounded-full border-[3px] border-paper object-cover ${i ? "-ml-3" : ""}`} />
            ))}
            <span className="-ml-3 flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-paper bg-navy text-xs font-bold text-mint">
              +5
            </span>
          </div>
          <div className="absolute bottom-10 right-0 hidden w-[230px] rounded-[26px] border border-line bg-white p-[22px] shadow-[0_22px_50px_rgba(11,15,57,0.16)] lg:block">
            <p className="mb-3.5 mt-0 text-sm font-semibold text-navy">The people behind the work</p>
            <div className="flex">
              {faces.map((m, i) => (
                <img key={m.name} src={m.img} alt="" className={`h-12 w-12 rounded-full border-[3px] border-white object-cover ${i ? "-ml-3" : ""}`} />
              ))}
              <span className="-ml-3 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-white bg-navy text-[13px] font-bold text-mint">
                +4
              </span>
            </div>
            <a href="#team" className="mt-3.5 inline-flex items-center gap-1.5 py-1.5 text-[13px] font-semibold text-pulse">
              Meet the team <ArrowRight size={14} strokeWidth={2.4} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Journey */}
      <Section className="lg:!pt-28">
        <h2 className={`${h2} mb-[18px] lg:mb-11`}>Our journey so far</h2>
        <div className="relative pl-[30px] lg:grid lg:grid-cols-4 lg:gap-8 lg:pl-0">
          <div aria-hidden="true" className="absolute bottom-2 left-[9px] top-2 w-0.5 lg:hidden" style={{ background: "repeating-linear-gradient(to bottom,#B5CCFF 0 6px,transparent 6px 12px)" }} />
          <div aria-hidden="true" className="absolute left-0 right-0 top-2.5 hidden h-0.5 lg:block" style={{ background: "repeating-linear-gradient(to right,#B5CCFF 0 8px,transparent 8px 16px)" }} />
          {JOURNEY.map((j) => (
            <div key={j.title} className="relative pb-[22px] lg:pb-0 lg:pt-11">
              <span aria-hidden="true" className={`absolute -left-[30px] top-[3px] h-5 w-5 rounded-full border-4 border-paper lg:left-0 lg:top-0 lg:h-[22px] lg:w-[22px] lg:border-[5px] ${j.dot}`} />
              <p className="mb-1 mt-0 text-xs font-semibold text-pulse lg:mb-2 lg:text-[13px]">{j.when}</p>
              <p className="mb-1 mt-0 text-[15px] font-semibold text-navy lg:mb-2 lg:text-[19px]">{j.title}</p>
              <p className="m-0 text-[13.5px] leading-relaxed text-body lg:text-[15px] lg:leading-[1.65]">{j.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Vision and mission */}
      <section className="relative mt-8 overflow-hidden bg-navy lg:mt-28">
        <div aria-hidden="true" className="ring-deco absolute -bottom-12 -left-12 h-40 w-40 lg:-bottom-36 lg:-left-28 lg:h-[360px] lg:w-[360px]" />
        <div className="relative mx-auto flex max-w-[1200px] flex-col gap-3 px-5 py-10 lg:flex-row lg:gap-6 lg:px-10 lg:py-24">
          <div className="rounded-[22px] border border-navy-line bg-navy-soft p-5 lg:flex-1 lg:rounded-[32px] lg:p-10">
            <p className="mb-1.5 mt-0 text-xs font-semibold text-care lg:mb-3.5 lg:text-sm">Our vision</p>
            <p className="m-0 font-display text-lg font-bold leading-[1.45] text-white lg:text-[28px]">{VISION}</p>
          </div>
          <div className="rounded-[22px] bg-mint p-5 lg:flex-1 lg:rounded-[32px] lg:p-10">
            <p className="mb-1.5 mt-0 text-xs font-semibold text-mint-ink lg:mb-3.5 lg:text-sm">Our mission</p>
            <p className="m-0 font-display text-lg font-bold leading-[1.45] text-navy lg:text-[28px]">{MISSION}</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <Section className="lg:!pt-28">
        <div className="mb-[18px] flex flex-col gap-1.5 lg:mb-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className={h2}>What we stand for</h2>
          <p className="m-0 text-[13.5px] text-muted lg:text-base">Six values that guide every decision we make.</p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-3 lg:gap-[18px]">
          {VALUES.map((v, i) => {
            const s = VALUE_STYLES[i];
            return (
              <div key={v.title} className={`flex flex-col gap-2 rounded-[20px] px-3.5 py-4 lg:min-h-[200px] lg:gap-3 lg:rounded-[28px] lg:p-[30px] ${s.box}`}>
                <span className={`font-display text-[15px] font-bold lg:text-lg ${s.num}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className={`text-[15px] font-semibold lg:mt-auto lg:font-display lg:text-2xl lg:font-bold ${s.title}`}>{v.title}</span>
                <span className={`text-[12.5px] leading-normal lg:text-[15px] lg:leading-[1.55] ${s.text}`}>{v.text}</span>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Focus and governance */}
      <Section className="flex flex-col gap-11 lg:flex-row lg:gap-12 lg:!pt-28">
        <div className="lg:flex-[1_1_420px]">
          <h2 className={`${h2} mb-4 lg:mb-[26px]`}>Where our energy goes</h2>
          <div className="flex flex-col border-t-2 border-navy">
            {FOCUS.map((f, i) => (
              <div key={f} className="flex items-baseline gap-3.5 border-b border-line px-0.5 py-[15px] lg:gap-[22px] lg:py-[22px]">
                <span className="font-display text-sm font-bold text-sky lg:text-[17px]">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[15px] font-medium leading-snug text-navy lg:text-[19px]">{f}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] bg-mist px-[18px] py-[22px] lg:flex-[1.1_1_460px] lg:rounded-[36px] lg:p-9">
          <h2 className="mb-2.5 mt-0 font-display text-[22px] font-bold leading-[1.3] text-navy lg:text-[30px]">Governance &amp; accountability</h2>
          <p className="mb-4 mt-0 text-sm leading-[1.65] text-charcoal lg:mb-[22px] lg:text-[15.5px]">
            Clear standards, so partners, donors and communities can trust how we work.
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:gap-3">
            {GOVERNANCE.map((g) => (
              <div key={g.title} className="flex items-start gap-3 rounded-2xl bg-white p-3.5 sm:flex-col sm:gap-2 lg:rounded-[20px] lg:p-[18px]">
                <span className="mt-px flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-navy text-mint lg:h-[30px] lg:w-[30px]">
                  <Check size={14} strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-1 sm:gap-2">
                  <span className="text-sm font-semibold leading-snug text-navy lg:text-[15px]">{g.title}</span>
                  <span className="text-[12.5px] leading-[1.55] text-body lg:text-[13.5px]">{g.text}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Team */}
      <Section id="team" className="scroll-mt-20 lg:!pt-28">
        <div className="mb-[18px] flex flex-col gap-1.5 lg:mb-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className={h2}>The team</h2>
          <p className="m-0 text-[13.5px] text-muted lg:text-base">Health, technology and programme people, working from Kaduna and Katsina.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-[18px] lg:grid-cols-4 lg:gap-x-[22px] lg:gap-y-8">
          {TEAM.map((m) => (
            <div key={m.name} className="flex flex-col gap-1 lg:gap-1.5">
              <img
                src={m.img}
                alt={m.name}
                loading="lazy"
                className="mb-1.5 block aspect-[5/6] w-full rounded-[80px_80px_18px_18px] bg-mist object-cover lg:mb-2 lg:rounded-[140px_140px_22px_22px]"
              />
              <span className="text-sm font-semibold text-navy lg:text-[17px]">{m.name}</span>
              <span className="text-xs leading-snug text-muted lg:text-sm">{m.role}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Closing */}
      <Section className="lg:!pt-28">
        <div className="bg-navy-glow relative flex flex-col overflow-hidden rounded-[28px] border border-navy-line px-5 pb-6 pt-[26px] lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:rounded-[40px] lg:p-14">
          <div aria-hidden="true" className="ring-deco absolute -right-14 -top-14 h-44 w-44 lg:-right-24 lg:-top-24 lg:h-64 lg:w-64" />
          <div className="relative lg:flex-[1_1_420px]">
            <h2 className="mb-2.5 mt-0 font-display text-[22px] font-bold leading-[1.3] text-white lg:mb-3 lg:text-[36px] lg:leading-[1.25]">
              Want to build this with us?
            </h2>
            <p className="mb-[18px] mt-0 max-w-[520px] text-sm leading-relaxed text-frost lg:mb-0 lg:text-[16.5px] lg:leading-[1.65]">
              We work with health ministries, NGOs, universities, innovation hubs and health professionals.
            </p>
          </div>
          <div className="relative flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:gap-3">
            <Button to="/contact" variant="mint" withArrow className="justify-between">
              Partner with us
            </Button>
            <Button to="/doctors" variant="outline-dark">
              Join as a health professional
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

function Fact({ label, value, big = false, divider = false }: { label: string; value: string; big?: boolean; divider?: boolean }) {
  return (
    <div className={`flex-1 py-5 ${divider ? "border-l border-line px-6" : "pr-6"}`}>
      <p className="m-0 text-xs font-semibold tracking-[0.6px] text-muted">{label}</p>
      <p className={`mb-0 mt-1.5 font-display font-bold text-navy ${big ? "text-[26px]" : "text-xl leading-snug"}`}>{value}</p>
    </div>
  );
}

