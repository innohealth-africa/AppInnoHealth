import { BarChart3, ClipboardCheck, FileText, ShieldCheck } from "lucide-react";
import { Button } from "../ui/Button";
import { Section } from "../ui/Section";

const trust = [
  { t: "Annual independent audits", Icon: ClipboardCheck },
  { t: "Quarterly impact briefs", Icon: BarChart3 },
  { t: "Data protection compliant", Icon: ShieldCheck },
  { t: "Public annual report", Icon: FileText },
];

export function HowWeWork() {
  return (
    <Section className="flex flex-col gap-11 lg:flex-row lg:items-stretch lg:gap-10">
      <div className="lg:flex-[1_1_440px]">
        <h2 className="mb-2.5 mt-0 font-display text-[22px] font-bold leading-tight text-navy lg:mb-3.5 lg:text-[36px]">How we work</h2>
        <p className="mb-[18px] mt-0 text-sm leading-[1.65] text-charcoal lg:mb-[26px] lg:text-base lg:leading-[1.7]">
          A hybrid model: telemedicine services help fund donor-supported programmes, so the impact keeps going after each project
          ends.
        </p>
        <div className="flex flex-col border-t-2 border-navy">
          {trust.map(({ t, Icon }) => (
            <div key={t} className="flex items-center gap-3.5 border-b border-line px-0.5 py-3.5 lg:gap-4 lg:py-[18px]">
              <Icon size={22} className="shrink-0 text-pulse" aria-hidden="true" />
              <span className="text-sm font-medium text-navy lg:text-base">{t}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-navy-glow relative flex flex-col justify-end overflow-hidden rounded-[28px] border border-navy-line px-5 pb-6 pt-[26px] lg:min-h-[380px] lg:flex-[1_1_440px] lg:rounded-[36px] lg:px-10 lg:py-11">
        <svg aria-hidden="true" viewBox="0 0 40 86" className="absolute right-6 top-6 h-[86px] w-10 lg:right-12 lg:top-11 lg:h-32 lg:w-[60px]">
          <circle cx="20" cy="9" r="8" fill="#4BFFA2" />
          <rect x="5" y="24" width="30" height="60" rx="15" fill="none" stroke="#B5CCFF" strokeWidth="2" />
          <path d="M6 54h28v15a14 14 0 0 1-28 0z" fill="#3C73FF" />
        </svg>
        <p className="relative mb-1.5 mt-0 text-xs font-semibold tracking-[1.2px] text-mint lg:mb-2.5 lg:text-[13px]">FOR HEALTH PROFESSIONALS</p>
        <h2 className="relative mb-2.5 mt-0 max-w-[380px] pr-16 font-display text-[22px] font-bold leading-[1.3] text-white lg:mb-3 lg:pr-0 lg:text-[32px] lg:leading-[1.25]">
          Doctors, nurses and midwives, join us
        </h2>
        <p className="relative mb-[18px] mt-0 max-w-[420px] text-sm leading-relaxed text-[#E6EDFF] lg:mb-6 lg:text-base">
          Reach mothers and children who need you, and grow your digital health skills with us.
        </p>
        <Button to="/doctors" variant="white" className="relative h-[50px] w-fit lg:h-14">
          Register as a professional
        </Button>
      </div>
    </Section>
  );
}
