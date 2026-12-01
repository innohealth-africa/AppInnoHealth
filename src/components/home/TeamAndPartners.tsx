import { PARTNERS, TEAM } from "../../lib/content";
import { Section, H2 } from "../ui/Section";

export function TeamStrip() {
  return (
    <section className="mx-auto max-w-[1200px] pt-11 lg:px-10 lg:pt-24">
      <H2 className="mb-4 px-4 lg:mb-7 lg:px-0">The people behind innoHealth</H2>
      <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-1 lg:grid lg:grid-cols-4 lg:gap-x-5 lg:gap-y-7 lg:overflow-visible lg:px-0">
        {TEAM.map((m) => (
          <div key={m.name} className="flex w-[136px] shrink-0 flex-col gap-1.5 lg:w-auto">
            <img
              src={m.img}
              alt={m.name}
              loading="lazy"
              className="mb-1 block aspect-[5/6] w-full rounded-[68px_68px_18px_18px] bg-mist object-cover lg:mb-2 lg:rounded-[140px_140px_22px_22px]"
            />
            <span className="text-[13.5px] font-semibold text-navy lg:text-[17px]">{m.name}</span>
            <span className="text-[11.5px] leading-snug text-muted lg:text-sm">{m.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Partners() {
  return (
    <Section className="lg:!pt-20">
      <div className="lg:flex lg:flex-wrap lg:items-center lg:gap-8 lg:border-y lg:border-line lg:py-[30px]">
        <p className="mb-3.5 mt-0 text-center text-[13px] font-semibold text-navy lg:m-0 lg:text-[15px]">Working alongside</p>
        <div className="grid grid-cols-2 gap-2.5 lg:flex lg:flex-1 lg:flex-wrap lg:items-center lg:justify-around lg:gap-8">
          {PARTNERS.map((p) => (
            <span key={p.name} className="flex h-[76px] items-center justify-center rounded-[18px] border border-[#EDF1FB] bg-white lg:h-auto lg:border-0 lg:bg-transparent">
              <img src={p.logo} alt={p.name} loading="lazy" className={`w-auto max-w-[120px] lg:max-w-none ${p.h}`} />
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
