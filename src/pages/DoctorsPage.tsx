import { ArrowDown, Check, GraduationCap, MapPin, Smartphone, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Underline } from "../components/ui/Underline";
import { DoctorForm } from "../components/forms/DoctorForm";
import { SITE } from "../lib/site";

const ROLES = ["Doctors", "Nurses", "Midwives", "Other licensed professionals"];

const BENEFITS = [
  {
    t: "Reach communities that need you",
    d: "Support mothers and children in places where specialists are hard to find.",
    Icon: MapPin,
    box: "bg-navy text-mint",
  },
  {
    t: "Practise from wherever you are",
    d: "Remote consultations that fit around the work you already do.",
    Icon: Smartphone,
    box: "bg-mist text-pulse",
  },
  {
    t: "Grow your digital health skills",
    d: "Training and mentorship in data, documentation and digital tools.",
    Icon: GraduationCap,
    box: "bg-mint-soft text-mint-ink",
  },
  {
    t: "Help build something new",
    d: "Be one of the first professionals shaping telemedicine in the North.",
    Icon: Star,
    box: "bg-mist text-pulse",
  },
];

const NEEDS = [
  "A valid licence from the MDCN, NMCN or your professional council",
  "Commitment to confidentiality, ethics and our code of conduct",
  "A smartphone and a reliable internet connection",
];

const STEPS = [
  { t: "Register", d: "Fill the short form below." },
  { t: "Verification", d: "We confirm your licence and details." },
  { t: "Onboarding call", d: "A short chat about how we work." },
  { t: "Start helping", d: "You join the network and receive requests." },
];

const h2 = "m-0 font-display text-[22px] font-bold text-navy lg:text-4xl";

export default function DoctorsPage() {
  return (
    <>
      {/* Opening on navy */}
      <section className="bg-navy-glow relative overflow-hidden">
        <div
          aria-hidden="true"
          className="ring-deco absolute -right-[70px] top-[60px] h-[190px] w-[190px] lg:-bottom-40 lg:-left-[120px] lg:right-auto lg:top-auto lg:h-[380px] lg:w-[380px]"
        />
        <div className="relative mx-auto flex max-w-[1200px] flex-col px-4 pb-[34px] pt-[26px] lg:flex-row lg:items-center lg:gap-16 lg:px-10 lg:pb-20 lg:pt-14">
          <div className="min-w-0 lg:flex-[1.2_1_480px]">
            <p className="mb-3.5 text-[12.5px] text-care lg:mb-[22px] lg:text-sm">
              <Link to="/" className="text-care hover:text-white">
                Home
              </Link>{" "}
              <span aria-hidden="true">/</span> <span className="font-medium text-white">For doctors</span>
            </p>
            <h1 className="m-0 mb-4 font-display text-[30px] font-bold leading-[1.2] tracking-[-0.6px] text-white lg:mb-6 lg:text-[54px] lg:leading-[1.14] lg:tracking-[-1.4px]">
              Your skills can reach the mothers who need them <Underline className="text-mint">most</Underline>.
            </h1>
            <p className="mb-5 max-w-[540px] text-[15px] leading-[1.7] text-frost lg:mb-7 lg:text-[17px] lg:leading-[1.75]">
              Join our network of health professionals and help bring quality care to underserved communities in
              Northern Nigeria, from wherever you practise.
            </p>
            <ul className="m-0 mb-6 flex list-none flex-wrap gap-2 p-0 lg:mb-8">
              {ROLES.map((r) => (
                <li
                  key={r}
                  className="rounded-full border border-[#3A4580] px-[13px] py-2 text-[12.5px] font-medium text-white lg:px-4 lg:py-2.5 lg:text-sm"
                >
                  {r}
                </li>
              ))}
            </ul>
            <a
              href="#register"
              className="flex h-14 items-center justify-between gap-3.5 rounded-full bg-mint pl-[22px] pr-2 text-[15px] font-semibold text-navy transition-colors hover:bg-[#3df294] lg:inline-flex lg:h-[60px] lg:pl-[26px] lg:text-base"
            >
              Register now
              <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-navy text-mint lg:h-[46px] lg:w-[46px]">
                <ArrowDown size={18} strokeWidth={2.4} aria-hidden="true" />
              </span>
            </a>
          </div>

          {/* Desktop: the steps sit in a white card beside the headline */}
          <div className="hidden min-w-0 max-w-[440px] rounded-[32px] bg-white p-8 shadow-[0_30px_70px_rgba(0,0,0,0.3)] lg:block lg:flex-[1_1_380px]">
            <p className="m-0 mb-1 text-xs font-semibold tracking-[0.6px] text-muted">HOW IT WORKS</p>
            <p className="m-0 mb-5 font-display text-[22px] font-bold text-navy">From sign-up to your first patient</p>
            <ol className="m-0 list-none p-0">
              {STEPS.map((s, i) => (
                <li key={s.t} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-navy text-[13px] font-bold text-mint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`my-1 w-0.5 flex-1 ${i < STEPS.length - 1 ? "bg-frost" : "bg-transparent"}`}
                    />
                  </div>
                  <div className="pb-5 pt-1.5">
                    <p className="m-0 mb-1 text-base font-semibold text-navy">{s.t}</p>
                    <p className="m-0 text-sm leading-[1.55] text-body">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Why join */}
      <section className="mx-auto max-w-[1200px] px-4 pt-10 lg:px-10 lg:pt-24">
        <h2 className={`${h2} mb-3.5 lg:mb-[26px]`}>Why join us</h2>
        <div className="flex flex-col gap-2.5 lg:grid lg:grid-cols-4 lg:gap-4">
          {BENEFITS.map(({ t, d, Icon, box }) => (
            <div
              key={t}
              className="flex items-start gap-3.5 rounded-[20px] border border-line bg-white p-4 lg:flex-col lg:gap-0 lg:rounded-[28px] lg:px-6 lg:py-[26px]"
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] lg:mb-3.5 lg:h-[52px] lg:w-[52px] lg:rounded-2xl ${box}`}
              >
                <Icon size={21} strokeWidth={1.9} className="lg:h-6 lg:w-6" aria-hidden="true" />
              </span>
              <span className="flex flex-col gap-1 lg:gap-3.5">
                <span className="text-[15px] font-semibold text-navy lg:text-lg lg:leading-[1.35]">{t}</span>
                <span className="text-[13px] leading-[1.55] text-body lg:text-[14.5px] lg:leading-[1.6]">{d}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* What we look for, steps (phones), the form, and contact. On desktop: needs and contact left, form right. */}
      <section className="mx-auto grid max-w-[1200px] grid-cols-1 px-4 pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:px-10 lg:pt-[110px]">
        <div className="rounded-[28px] bg-mist px-[18px] py-[22px] lg:col-start-1 lg:row-start-1 lg:self-start lg:rounded-[32px] lg:p-8">
          <h2 className={`${h2} mb-3.5 lg:mb-5 lg:text-[28px]`}>What we look for</h2>
          <ul className="m-0 flex list-none flex-col gap-2 p-0 lg:gap-2.5">
            {NEEDS.map((n) => (
              <li
                key={n}
                className="flex items-start gap-3 rounded-2xl bg-white px-3.5 py-[13px] text-[13.5px] leading-normal text-navy lg:gap-3.5 lg:rounded-[18px] lg:p-4 lg:text-[15px]"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy lg:h-7 lg:w-7">
                  <Check size={13} strokeWidth={3} className="text-mint" aria-hidden="true" />
                </span>
                {n}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-10 lg:hidden">
          <h2 className={`${h2} mb-3.5`}>From sign-up to your first patient</h2>
          <ol className="m-0 grid list-none grid-cols-2 gap-x-2.5 gap-y-4 p-0">
            {STEPS.map((s, i) => (
              <li key={s.t} className="flex flex-col gap-1.5 border-t-2 border-navy px-0.5 pb-1 pt-3">
                <span className="font-display text-[22px] font-bold text-sky">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[14.5px] font-semibold text-navy">{s.t}</span>
                <span className="text-[12.5px] leading-normal text-body">{s.d}</span>
              </li>
            ))}
          </ol>
        </div>

        <div
          id="register"
          className="-mx-1 mt-9 scroll-mt-20 rounded-[28px] border border-line bg-white px-4 py-[22px] shadow-[0_18px_40px_rgba(11,15,57,0.08)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:mt-0 lg:self-start lg:rounded-[36px] lg:p-10 lg:shadow-[0_24px_60px_rgba(11,15,57,0.08)]"
        >
          <h2 className="m-0 mb-1.5 font-display text-[22px] font-bold text-navy lg:text-[30px]">Join the network</h2>
          <p className="m-0 mb-[22px] text-[13px] leading-[1.55] text-muted">
            Fields marked * are required. It takes about three minutes.
          </p>
          <DoctorForm />
        </div>

        <div className="flex items-center gap-3.5 pt-9 lg:col-start-1 lg:row-start-2 lg:self-start lg:pt-7">
          <div className="flex shrink-0">
            {["nasir-yusuf-ahmad", "yusuf-hamisu"].map((n, i) => (
              <img
                key={n}
                src={`/images/team-web/${n}.webp`}
                alt=""
                loading="lazy"
                className={`h-10 w-10 rounded-full border-[3px] border-paper object-cover lg:h-11 lg:w-11 ${i ? "-ml-2.5" : ""}`}
              />
            ))}
          </div>
          <span className="min-w-0 text-[13px] leading-normal text-steel lg:text-[14.5px] lg:leading-[1.55]">
            Questions first? Email us at{" "}
            <a href={`mailto:${SITE.email}`} className="break-words font-semibold text-pulse">
              {SITE.email}
            </a>
          </span>
        </div>
      </section>
    </>
  );
}
