import { Check } from "lucide-react";
import { GOALS } from "../../lib/content";
import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";

export function Goals() {
  return (
    <Section>
      <div className="flex flex-col gap-4 rounded-[28px] bg-mist px-[18px] py-[22px] lg:flex-row lg:items-center lg:gap-12 lg:rounded-[40px] lg:p-12">
        <h2 className="m-0 font-display text-[22px] font-bold leading-[1.3] text-navy lg:hidden">The change we're building for</h2>
        <Photo
          src="/images/hero/mother4.webp"
          alt="A smiling mother holding her baby"
          position="center 25%"
          overlay="linear-gradient(180deg,rgba(29,50,242,0.25),rgba(11,15,57,0.55))"
          className="h-[190px] rounded-[100px_100px_20px_20px] lg:h-[420px] lg:flex-[1_1_320px] lg:rounded-[200px_200px_28px_28px]"
        />
        <div className="lg:flex-[1.5_1_420px]">
          <h2 className="mb-[26px] mt-0 hidden font-display text-[38px] font-bold leading-[1.2] text-navy lg:block">The change we're building for</h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:gap-3">
            {GOALS.map((g) => (
              <div key={g} className="flex items-center gap-3 rounded-2xl bg-white px-3.5 py-3 lg:gap-3.5 lg:rounded-[18px] lg:px-[18px] lg:py-4">
                <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-navy text-mint lg:h-[30px] lg:w-[30px]">
                  <Check size={14} strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="text-[13.5px] font-medium leading-snug text-navy lg:text-[15px]">{g}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
