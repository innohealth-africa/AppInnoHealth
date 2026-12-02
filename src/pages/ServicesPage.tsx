import { ArrowDown, Building2, Check, GraduationCap, HeartHandshake, Lightbulb } from "lucide-react";
import { SERVICES } from "../lib/content";
import { PageIntro } from "../components/ui/PageIntro";
import { Underline } from "../components/ui/Underline";
import { Photo } from "../components/ui/Photo";
import { Section } from "../components/ui/Section";
import { Button } from "../components/ui/Button";

const TELE = [
  "Consultations with qualified professionals, from your phone",
  "Built to work with the national health insurance system",
  "Starts with a short form; our team reaches out to you",
];
const MCH = ["Antenatal care", "Nutrition access", "Early childhood health", "Emergency referral systems"];
const TRAIN = ["Data management", "Data analytics", "Smart documentation", "Digital health systems", "Mentorship"];
const RESEARCH = [
  "Applied research on maternal health and child nutrition",
  "How communities adopt health technology",
  "Pilot testing new digital tools in the field",
  "Working with universities and research institutions",
];
const GRANTS = [
  "Applications to local and international donors",
  "Sponsorships for health worker training",
  "Transparent tracking and reporting on every grant",
];
const STEPS = [
  { t: "Proposal & work plan", d: "Every project starts with an approved plan." },
  { t: "Led by our Programme Office", d: "Supported by technology, finance and MEL teams." },
  { t: "Digital data collection", d: "Progress is tracked with digital tools from day one." },
  { t: "Monthly reviews", d: "We check progress every month and adjust where needed." },
  { t: "Final evaluation", d: "Results are evaluated and documented for partners." },
];
const WHO = [
  { t: "Health ministries & government agencies", Icon: Building2 },
  { t: "NGOs & development organisations", Icon: HeartHandshake },
  { t: "Universities & research centres", Icon: GraduationCap },
  { t: "Innovation hubs & tech communities", Icon: Lightbulb },
];

const num = "font-display text-[34px] font-bold leading-none lg:text-[52px]";
const title = "mb-2.5 mt-4 font-display text-[23px] font-bold leading-[1.3] lg:mb-3.5 lg:mt-5 lg:text-[38px] lg:leading-[1.2]";
const body = "m-0 text-sm leading-[1.65] text-charcoal lg:text-[16.5px] lg:leading-[1.7]";

export default function ServicesPage() {
  return (
    <>
      <div className="mx-auto flex max-w-[1200px] flex-col lg:flex-row lg:items-end lg:gap-16 lg:pr-10">
        <div className="lg:flex-[1.2_1_480px]">
          <PageIntro
            crumb="Services"
            title={
              <>
                Care that reaches <Underline className="text-pulse">further</Underline>.
              </>
            }
            intro="Five connected areas of work, from a consultation on your phone to the research that shapes health policy."
          />
        </div>

        {/* Jump links: chips on phones, a contents list on desktop */}
        <nav aria-label="Jump to a service" className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-1 pt-5 lg:flex-[1_1_380px] lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t-2 lg:border-navy lg:p-0">
          {SERVICES.map((s, i) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="flex h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-white pl-1.5 pr-4 text-[13px] font-medium text-navy lg:h-auto lg:gap-[18px] lg:rounded-none lg:border-0 lg:border-b lg:bg-transparent lg:px-1 lg:py-[15px] lg:text-base"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mist text-[11.5px] font-bold text-pulse lg:h-auto lg:w-[26px] lg:bg-transparent lg:font-display lg:text-sm lg:text-sky">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="lg:hidden">{s.short}</span>
              <span className="hidden flex-1 lg:inline">{s.title}</span>
              <ArrowDown size={18} className="hidden lg:block" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>

      {/* 01 Telemedicine */}
      <Section id="telemedicine" className="scroll-mt-20 !pt-9 lg:!pt-[88px]">
        <div className="bg-navy-glow relative flex flex-col overflow-hidden rounded-[28px] border border-navy-line px-5 py-6 text-white lg:flex-row lg:gap-14 lg:rounded-[40px] lg:p-14">
          <div aria-hidden="true" className="ring-deco absolute -right-14 -top-14 h-[170px] w-[170px] lg:-right-24 lg:-top-24 lg:h-[300px] lg:w-[300px]" />
          <div className="relative lg:flex-[1.1_1_420px]">
            <div className="flex items-center justify-between lg:justify-start lg:gap-4">
              <span className={`${num} text-mint`}>01</span>
              <span className="rounded-full border border-[#3A4580] px-3 py-1.5 text-[11px] font-semibold text-frost lg:text-xs">Our flagship</span>
            </div>
            <h2 className={`${title} text-white`}>{SERVICES[0].title}</h2>
            <p className="mb-[18px] mt-0 max-w-[480px] text-sm leading-[1.65] text-frost lg:mb-[30px] lg:text-[16.5px] lg:leading-[1.7]">
              Remote consultation platforms integrated with national health insurance, so patients reach qualified professionals
              without distance standing in the way.
            </p>
            <div className="mb-[22px] flex flex-col gap-2.5 lg:hidden">
              {TELE.map((t) => (
                <div key={t} className="flex items-start gap-2.5 text-[13.5px] leading-normal">
                  <Check size={18} strokeWidth={2.6} className="mt-px shrink-0 text-mint" aria-hidden="true" />
                  {t}
                </div>
              ))}
            </div>
            <Button to="/patients" variant="mint" withArrow className="w-full justify-between sm:w-auto">
              Book a consultation
            </Button>
          </div>
          <div className="relative hidden flex-col justify-center lg:flex lg:flex-[1_1_360px]">
            {TELE.map((t) => (
              <div key={t} className="flex items-start gap-4 border-b border-[#2A3360] py-5 text-base leading-[1.55]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#3A4580] text-mint">
                  <Check size={15} strokeWidth={2.8} aria-hidden="true" />
                </span>
                {t}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 02 Maternal and child health */}
      <Section id="maternal-child-health" className="scroll-mt-20 flex flex-col lg:flex-row lg:items-center lg:gap-14 lg:!pt-28">
        <div className="relative lg:flex-[1_1_420px]">
          <Photo
            src="/images/hero/mother3.webp"
            alt="A mother feeding her baby"
            position="center 35%"
            overlay="linear-gradient(180deg,rgba(29,50,242,0.2),rgba(11,15,57,0.7))"
            className="h-[200px] rounded-3xl lg:h-[460px] lg:rounded-[220px_220px_32px_32px]"
          />
          <span className={`${num} absolute bottom-4 left-[18px] text-mint lg:hidden`}>02</span>
        </div>
        <div className="lg:flex-[1.1_1_440px]">
          <span className={`${num} hidden text-pulse lg:block`}>02</span>
          <h2 className={`${title} text-navy`}>{SERVICES[1].title}</h2>
          <p className={`${body} mb-4 lg:mb-7`}>
            Field programmes in communities with limited health infrastructure, delivered with health facilities, local governments
            and development partners.
          </p>
          <div className="grid grid-cols-2 gap-2 lg:gap-3">
            {MCH.map((m) => (
              <div key={m} className="flex flex-col gap-2 rounded-2xl border border-line bg-white p-3 lg:gap-3 lg:rounded-[20px] lg:p-5">
                <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_0_4px_#EAFFF4] lg:h-2.5 lg:w-2.5 lg:shadow-[0_0_0_5px_#EAFFF4]" />
                <span className="text-[13px] font-semibold leading-snug text-navy lg:text-base">{m}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 03 Training and 04 Research */}
      <Section className="flex flex-col gap-10 lg:flex-row lg:gap-7 lg:!pt-28">
        <div id="workforce-training" className="scroll-mt-20 rounded-[28px] bg-mist px-[18px] py-6 lg:flex-[1_1_460px] lg:rounded-[36px] lg:p-11">
          <span className={`${num} text-pulse`}>03</span>
          <h2 className={`${title} text-navy lg:text-[32px]`}>Public health workforce training</h2>
          <p className={`${body} mb-4 lg:mb-[22px]`}>
            We build digital capacity in the health workers who already serve their communities, with training and mentorship that
            sticks.
          </p>
          <div className="mb-4 flex flex-wrap gap-2 lg:mb-6">
            {TRAIN.map((t) => (
              <span key={t} className="rounded-full bg-white px-3 py-2 text-[12.5px] font-medium text-navy lg:px-4 lg:py-2.5 lg:text-sm">
                {t}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-3 rounded-[18px] bg-white p-3.5 lg:gap-3.5 lg:rounded-[20px] lg:p-[18px]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-mint lg:h-[46px] lg:w-[46px] lg:rounded-[14px]">
              <GraduationCap size={21} aria-hidden="true" />
            </span>
            <span className="text-[13px] leading-normal text-steel lg:text-[14.5px]">
              <strong className="font-semibold text-navy">Coming next:</strong> a training and certification platform for digital
              public health skills.
            </span>
          </div>
        </div>

        <div id="research" className="scroll-mt-20 px-0 lg:flex-[1_1_460px] lg:px-2 lg:pt-11">
          <span className={`${num} text-pulse`}>04</span>
          <h2 className={`${title} text-navy lg:text-[32px]`}>Research &amp; health innovation</h2>
          <p className={`${body} mb-3.5 lg:mb-[22px]`}>Evidence for better decisions, focused on the challenges facing women and children.</p>
          <div className="flex flex-col border-t-2 border-navy">
            {RESEARCH.map((r) => (
              <div key={r} className="flex items-baseline gap-3 border-b border-line px-0.5 py-[13px] text-sm leading-normal text-navy lg:gap-3.5 lg:py-[17px] lg:text-base">
                <span className="font-bold text-sky">/</span>
                {r}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 05 Grants */}
      <Section id="grants" className="scroll-mt-20 lg:!pt-28">
        <div className="relative flex flex-col overflow-hidden rounded-[28px] border border-line bg-white px-[18px] py-6 lg:flex-row lg:items-center lg:gap-12 lg:rounded-[40px] lg:p-[52px]">
          <div aria-hidden="true" className="absolute -bottom-10 -right-10 h-[130px] w-[130px] rounded-full bg-mint-soft lg:-bottom-[90px] lg:-right-[70px] lg:h-[260px] lg:w-[260px]" />
          <div className="relative lg:flex-[1.1_1_420px]">
            <span className={`${num} text-pulse`}>05</span>
            <h2 className={`${title} text-navy lg:text-[36px]`}>{SERVICES[4].title}</h2>
            <p className={`${body} mb-3.5 max-w-[480px] lg:mb-0`}>
              We secure funding, partnerships and sponsorships for community health, and account for every naira we receive.
            </p>
          </div>
          <div className="relative flex flex-col gap-2.5 lg:flex-[1_1_360px] lg:gap-3.5">
            {GRANTS.map((g) => (
              <div key={g} className="flex items-start gap-2.5 text-[13.5px] leading-normal text-navy lg:items-center lg:gap-3.5 lg:rounded-[18px] lg:border lg:border-line lg:bg-paper lg:px-[18px] lg:py-4 lg:text-[15.5px]">
                <Check size={19} strokeWidth={2.6} className="mt-px shrink-0 text-pulse lg:mt-0" aria-hidden="true" />
                {g}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* How a programme runs */}
      <Section className="lg:!pt-28">
        <div className="mb-[18px] flex flex-col gap-1.5 lg:mb-11 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="m-0 font-display text-[23px] font-bold text-navy lg:text-[38px]">How a programme runs</h2>
          <p className="m-0 text-[13.5px] text-muted lg:text-base">The same careful process behind every project.</p>
        </div>
        <div className="relative flex flex-col lg:grid lg:grid-cols-5 lg:gap-6">
          <div aria-hidden="true" className="absolute left-5 right-5 top-5 hidden h-0.5 bg-frost lg:block" />
          {STEPS.map((s, i) => (
            <div key={s.t} className="relative flex gap-3.5 lg:block">
              <div className="flex flex-col items-center lg:block">
                <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-navy text-[13px] font-bold text-mint lg:h-[42px] lg:w-[42px] lg:text-[15px] lg:ring-[5px] lg:ring-paper">
                  {i + 1}
                </span>
                {i < STEPS.length - 1 && <span className="my-1 w-0.5 flex-1 bg-frost lg:hidden" />}
              </div>
              <div className="pb-5 pt-1.5 lg:pb-0 lg:pt-5">
                <p className="mb-1 mt-0 text-[15px] font-semibold text-navy lg:mb-2 lg:text-[17px]">{s.t}</p>
                <p className="m-0 text-[13px] leading-[1.55] text-body lg:text-[14.5px] lg:leading-[1.6]">{s.d}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Who we work with */}
      <Section className="!pt-9 lg:!pt-28">
        <h2 className="mb-3.5 mt-0 font-display text-[23px] font-bold text-navy lg:mb-7 lg:text-[38px]">Who we work with</h2>
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
          {WHO.map(({ t, Icon }) => (
            <div key={t} className="flex flex-col gap-3 rounded-[20px] border border-line bg-white px-3.5 py-4 lg:min-h-[200px] lg:gap-10 lg:rounded-[26px] lg:px-6 lg:py-7">
              <Icon size={26} strokeWidth={1.7} className="text-pulse" aria-hidden="true" />
              <span className="text-[13.5px] font-semibold leading-snug text-navy lg:mt-auto lg:text-[17px]">{t}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Closing */}
      <Section className="lg:!pt-28">
        <div className="bg-navy-glow flex flex-col overflow-hidden rounded-[28px] border border-navy-line px-5 pb-6 pt-[26px] lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:rounded-[40px] lg:p-14">
          <div className="lg:flex-[1_1_420px]">
            <h2 className="mb-2.5 mt-0 font-display text-[22px] font-bold leading-[1.3] text-white lg:mb-3 lg:text-[36px] lg:leading-[1.25]">
              Need care, or want to work with us?
            </h2>
            <p className="mb-[18px] mt-0 text-sm leading-relaxed text-frost lg:mb-0 lg:text-[16.5px]">
              Tell us what you need and our team will get back to you.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row lg:gap-3">
            <Button to="/patients" variant="mint" withArrow className="justify-between">
              Book a consultation
            </Button>
            <Button to="/contact" variant="outline-dark">
              Partner with us
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
