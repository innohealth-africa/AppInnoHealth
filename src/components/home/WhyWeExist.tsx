import { MISSION, VALUES, VISION } from "../../lib/content";

export function WhyWeExist() {
  return (
    <section className="relative mt-11 overflow-hidden bg-navy lg:mt-24">
      <div aria-hidden="true" className="ring-deco absolute -right-16 -top-16 h-44 w-44 lg:-right-24 lg:-top-24 lg:h-72 lg:w-72" />
      <div className="relative mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-10 lg:flex-row lg:gap-14 lg:px-10 lg:py-[88px]">
        <div className="lg:flex-[1.2_1_480px]">
          <span aria-hidden="true" className="block h-[34px] font-display text-[72px] font-bold leading-[0.6] text-mint lg:h-[52px] lg:text-[110px]">
            &#8220;
          </span>
          <p className="m-0 font-display text-[23px] font-bold leading-[1.4] text-white lg:text-[34px]">
            Too many mothers and children in underserved communities are left behind. We're building the tools and the people to
            change that.
          </p>
          <div className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:mt-8 lg:flex-wrap lg:overflow-visible lg:px-0">
            {VALUES.map((v) => (
              <span key={v.title} className="shrink-0 rounded-full border border-steel px-3.5 py-2 text-[12.5px] font-medium text-frost lg:px-[18px] lg:py-2.5 lg:text-sm">
                {v.title}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center gap-3 lg:flex-[1_1_380px] lg:gap-4">
          <div className="rounded-[22px] bg-navy-soft p-[18px] lg:rounded-[28px] lg:p-7">
            <p className="mb-1.5 mt-0 text-xs font-semibold text-care lg:mb-2 lg:text-sm">Our vision</p>
            <p className="m-0 text-[14.5px] leading-relaxed text-white lg:text-lg">{VISION}</p>
          </div>
          <div className="rounded-[22px] bg-mint p-[18px] lg:rounded-[28px] lg:p-7">
            <p className="mb-1.5 mt-0 text-xs font-semibold text-mint-ink lg:mb-2 lg:text-sm">Our mission</p>
            <p className="m-0 text-[14.5px] leading-relaxed text-navy lg:text-lg">{MISSION}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
