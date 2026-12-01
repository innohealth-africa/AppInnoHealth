import { ArrowDown, Baby, Clock, Lock, MessageCircleHeart, Phone, RotateCcw, ShieldCheck, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";
import { Underline } from "../components/ui/Underline";
import { Photo } from "../components/ui/Photo";
import { PatientForm } from "../components/forms/PatientForm";

const PROMISES = [
  { t: "Takes about two minutes", Icon: Clock },
  { t: "Our team contacts you to confirm", Icon: Phone },
  { t: "Your details stay private", Icon: ShieldCheck },
];

const HELPS = [
  { t: "Child health & nutrition", Icon: Baby },
  { t: "General consultation", Icon: Stethoscope },
  { t: "Mental health support", Icon: MessageCircleHeart },
  { t: "Follow-up care", Icon: RotateCcw },
];

const STEPS = [
  { t: "Fill the form", d: "Tell us who you are and what you need." },
  { t: "We reach out", d: "Our team reviews your request and calls or emails you." },
  { t: "Get connected to care", d: "We link you with a qualified professional, virtually or in person." },
];

const FAQS = [
  {
    q: "Can I book for my child?",
    a: 'Yes. Fill the form with your own details and tell us about your child in the "Tell us a little more" box.',
  },
  {
    q: "Is this an emergency service?",
    a: "No. This form is for planned consultations. If you or your baby need urgent care, go to the nearest hospital or call 112 straight away.",
  },
  {
    q: "How will you contact me?",
    a: "Someone from our team will call, WhatsApp or email you using the details you give, to confirm your request and arrange the consultation.",
  },
  {
    q: "Is my information safe?",
    a: "Yes. We only use your details to arrange your care, share them only with the professional who sees you, and handle them under the Nigeria Data Protection Act.",
  },
];

const h2 = "m-0 font-display text-[22px] font-bold text-navy lg:text-4xl";

function FillButton({ className = "" }: { className?: string }) {
  return (
    <a
      href="#form"
      className={`flex h-14 items-center justify-between gap-3.5 rounded-full bg-navy pl-[22px] pr-2 text-[15px] font-semibold text-white transition-colors hover:bg-steel lg:inline-flex lg:h-[60px] lg:pl-[26px] lg:text-base ${className}`}
    >
      Fill the form
      <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-mint text-navy lg:h-[46px] lg:w-[46px]">
        <ArrowDown size={18} strokeWidth={2.4} aria-hidden="true" />
      </span>
    </a>
  );
}

export default function PatientsPage() {
  return (
    <>
      {/* Opening */}
      <section className="mx-auto flex max-w-[1200px] flex-col px-4 pt-[26px] lg:flex-row lg:items-center lg:gap-16 lg:px-10 lg:pt-14">
        <div className="min-w-0 lg:flex-[1.1_1_460px]">
          <p className="mb-3.5 text-[12.5px] text-muted lg:mb-[22px] lg:text-sm">
            <Link to="/" className="text-muted hover:text-navy">
              Home
            </Link>{" "}
            <span aria-hidden="true">/</span> <span className="font-medium text-navy">For patients</span>
          </p>
          <h1 className="m-0 mb-4 font-display text-[31px] font-bold leading-[1.18] tracking-[-0.6px] text-navy lg:mb-6 lg:text-[56px] lg:leading-[1.12] lg:tracking-[-1.4px]">
            Care for you and your family, <Underline className="text-pulse">starts here</Underline>.
          </h1>
          <p className="mb-5 max-w-[520px] text-[15px] leading-[1.7] text-charcoal lg:mb-[30px] lg:text-[17px] lg:leading-[1.75]">
            Tell us what you need in a short form. Our team will contact you and connect you with a qualified health
            professional.
          </p>
          <ul className="m-0 mb-5 flex list-none flex-col border-t border-line p-0 lg:mb-8 lg:flex-row lg:flex-wrap lg:border-b">
            {PROMISES.map(({ t, Icon }) => (
              <li
                key={t}
                className="flex items-center gap-3 border-b border-line px-0.5 py-3 text-sm font-medium text-navy lg:flex-[1_1_170px] lg:border-b-0 lg:py-[18px] lg:pl-0 lg:pr-4 lg:text-[14.5px] lg:leading-[1.35]"
              >
                <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-mist lg:h-9 lg:w-9">
                  <Icon size={16} className="text-pulse" aria-hidden="true" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <FillButton />
        </div>

        {/* Desktop photo with the focus card */}
        <div className="relative hidden h-[520px] min-w-0 max-w-[480px] lg:block lg:flex-[1_1_400px]">
          <div className="absolute bottom-[30px] left-10 right-0 top-0">
            <Photo src="/images/hero/mother.webp" alt="A mother feeding her baby" eager className="h-full rounded-[220px_220px_32px_32px]" />
          </div>
          <div className="absolute bottom-0 left-0 w-[270px] rounded-3xl border border-line bg-white p-5 shadow-[0_22px_50px_rgba(11,15,57,0.16)]">
            <p className="m-0 mb-1.5 text-xs font-semibold tracking-[0.6px] text-muted">OUR FOCUS</p>
            <p className="m-0 font-display text-[19px] font-bold leading-[1.35] text-navy">Pregnancy, new mothers &amp; babies</p>
          </div>
        </div>
      </section>

      {/* What we help with */}
      <section className="mx-auto max-w-[1200px] px-4 pt-10 lg:px-10 lg:pt-24">
        <h2 className={`${h2} mb-3.5 lg:mb-[26px]`}>
          We can <span className="hidden lg:inline">also </span>help with
        </h2>
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
          <div className="relative col-span-2 h-[150px] overflow-hidden rounded-[22px] lg:hidden">
            <Photo
              src="/images/hero/mother.webp"
              alt="A mother feeding her baby"
              position="center 28%"
              className="h-full"
              overlay="linear-gradient(90deg,rgba(11,15,57,0.92) 0%,rgba(11,15,57,0.55) 60%,rgba(29,50,242,0.25) 100%)"
            />
            <div className="absolute bottom-0 left-[18px] right-[120px] top-0 flex flex-col justify-center gap-1">
              <span className="text-[11px] font-semibold tracking-[0.5px] text-mint">OUR FOCUS</span>
              <span className="text-[17px] font-semibold leading-[1.3] text-white">Pregnancy, new mothers &amp; babies</span>
            </div>
          </div>
          {HELPS.map(({ t, Icon }) => (
            <div
              key={t}
              className="flex flex-col gap-3 rounded-[20px] border border-line bg-white p-3.5 lg:min-h-[170px] lg:gap-9 lg:rounded-[26px] lg:px-[22px] lg:py-[26px]"
            >
              <Icon size={22} strokeWidth={1.9} className="text-pulse lg:h-7 lg:w-7" aria-hidden="true" />
              <span className="text-[13.5px] font-semibold leading-[1.35] text-navy lg:mt-auto lg:text-[17px]">{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* How it works, the form, then questions. On desktop: steps and questions on the left, form on the right. */}
      <section className="mx-auto grid max-w-[1200px] grid-cols-1 px-4 pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:px-10 lg:pt-[110px]">
        <div className="lg:col-start-1 lg:row-start-1">
          <h2 className={`${h2} mb-4 lg:mb-[26px]`}>How it works</h2>
          <ol className="m-0 list-none p-0">
            {STEPS.map((s, i) => (
              <li key={s.t} className="flex gap-3.5 lg:gap-[18px]">
                <div className="flex flex-col items-center">
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-navy text-[13px] font-bold text-mint lg:h-[42px] lg:w-[42px] lg:text-[15px]">
                    {i + 1}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`my-1 w-0.5 flex-1 lg:my-1.5 ${i < STEPS.length - 1 ? "bg-frost" : "bg-transparent"}`}
                  />
                </div>
                <div className="pb-[18px] pt-[5px] lg:pb-7 lg:pt-2">
                  <p className="m-0 mb-1 text-[15px] font-semibold text-navy lg:mb-1.5 lg:text-lg">{s.t}</p>
                  <p className="m-0 text-[13px] leading-[1.55] text-body lg:text-[15px] lg:leading-[1.6]">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div
          id="form"
          className="-mx-1 mt-8 scroll-mt-20 rounded-[28px] border border-line bg-white px-4 py-[22px] shadow-[0_18px_40px_rgba(11,15,57,0.08)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:mt-0 lg:self-start lg:rounded-[36px] lg:p-10 lg:shadow-[0_24px_60px_rgba(11,15,57,0.08)]"
        >
          <h2 className="m-0 mb-1.5 font-display text-[22px] font-bold text-navy lg:text-[30px]">Request a consultation</h2>
          <p className="m-0 mb-[18px] text-[13px] leading-[1.55] text-muted">Fields marked * are required.</p>
          <PatientForm />
        </div>

        <div className="pt-11 lg:col-start-1 lg:row-start-2 lg:pt-6">
          <h2 className="m-0 mb-3.5 font-display text-[22px] font-bold text-navy lg:mb-3 lg:font-sans lg:text-lg lg:font-semibold">
            Questions you might have
          </h2>
          <div className="flex flex-col border-t-2 border-navy">
            {FAQS.map((f, i) => (
              <details key={f.q} open={i === 0} className="group border-b border-line px-0.5 py-4 lg:py-[18px]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[15px] font-semibold text-navy lg:text-base [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="relative h-[18px] w-[18px] shrink-0">
                    <span className="absolute left-0.5 right-0.5 top-1/2 h-[2.2px] -translate-y-1/2 rounded bg-navy" />
                    <span className="absolute bottom-0.5 left-1/2 top-0.5 w-[2.2px] -translate-x-1/2 rounded bg-navy transition-transform group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="m-0 mt-2 text-[13.5px] leading-[1.6] text-body lg:text-[14.5px]">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 flex items-center gap-3 rounded-[20px] bg-mist p-4 lg:mt-7 lg:gap-3.5 lg:rounded-[22px] lg:p-[18px]">
            <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-navy lg:h-11 lg:w-11">
              <Lock size={20} className="text-mint" aria-hidden="true" />
            </span>
            <span className="text-[13px] leading-[1.55] text-steel lg:text-sm">
              Your details are kept private and handled under Nigeria's data protection rules.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
