import { MessageSquare } from "lucide-react";
import { Button } from "../ui/Button";
import { Underline } from "../ui/Underline";
import { Photo } from "../ui/Photo";
import { Stamp } from "../ui/Section";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col gap-0 px-4 pt-6 lg:flex-row lg:items-center lg:gap-14 lg:px-10 lg:pt-16">
      <div className="lg:flex-[1_1_460px]">
        <p className="mb-3.5 flex items-center gap-2 text-xs font-medium text-steel lg:mb-5 lg:text-sm">
          <span className="h-2 w-2 rounded-full bg-pulse lg:h-[9px] lg:w-[9px]" />
          Maternal &amp; child health in Northern Nigeria
        </p>
        <h1 className="m-0 font-display text-[34px] font-bold leading-[1.14] tracking-[-0.8px] text-navy lg:text-[60px] lg:leading-[1.1] lg:tracking-[-1.6px]">
          A healthier start for <Underline className="text-pulse">every mother</Underline> and every child.
        </h1>

        {/* On phones the photo sits between the headline and the text */}
        <div className="lg:hidden">
          <HeroVisual />
        </div>

        <p className="mb-5 mt-5 max-w-[500px] text-[15px] leading-[1.65] text-charcoal lg:mb-8 lg:mt-7 lg:text-[17px] lg:leading-[1.7]">
          We use telemedicine, data and trained health workers to bring quality care closer to underserved communities across
          Nigeria.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:gap-3.5">
          <Button to="/patients" withArrow className="lg:h-[60px] lg:text-base">
            Book a consultation
          </Button>
          <Button to="/doctors" variant="outline" className="lg:h-[60px] lg:px-7 lg:text-base">
            I'm a health professional
          </Button>
        </div>
      </div>

      <div className="hidden lg:block lg:max-w-[520px] lg:flex-[1_1_440px]">
        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mt-6 h-[430px] lg:mt-0 lg:h-[560px]">
      <div aria-hidden="true" className="absolute -left-6 top-[70px] h-[200px] w-24 rounded-[48px] bg-mint lg:-left-2.5 lg:top-[120px] lg:h-[280px] lg:w-[130px] lg:rounded-[65px]" />
      <Photo
        src="/images/hero/mother2.webp"
        alt="A mother in a hijab smiling as she feeds her baby"
        eager
        className="absolute inset-x-3.5 top-0 h-[380px] rounded-[170px_170px_32px_32px] lg:left-10 lg:right-0 lg:h-[530px] lg:rounded-[240px_240px_36px_36px]"
      />
      <Stamp id="hero-ring" className="absolute -right-2.5 -top-3.5 z-10 h-[92px] w-[92px] lg:-right-6 lg:-top-2.5 lg:h-[120px] lg:w-[120px]" />
      <div className="absolute -left-0.5 top-[168px] flex items-center gap-2 rounded-full bg-navy px-3.5 py-2.5 text-xs font-medium text-white shadow-[0_10px_24px_rgba(11,15,57,0.28)] lg:left-0 lg:top-[250px] lg:px-[18px] lg:py-3 lg:text-sm">
        <span className="h-2 w-2 rounded-full bg-mint" />
        Skip the queue, not the care
      </div>
      <div className="absolute bottom-0 right-0 flex items-center gap-2.5 rounded-[20px] bg-white px-3.5 py-3 shadow-[0_14px_34px_rgba(11,15,57,0.18)] lg:-right-5 lg:gap-3 lg:rounded-[22px] lg:px-[18px] lg:py-3.5">
        <span className="flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-mist text-pulse lg:h-11 lg:w-11 lg:rounded-[14px]">
          <MessageSquare size={20} aria-hidden="true" />
        </span>
        <span className="flex flex-col">
          <span className="text-[13px] font-semibold text-navy lg:text-[15px]">Talk to a professional</span>
          <span className="text-[11px] text-muted lg:text-[12.5px]">From your phone, wherever you are</span>
        </span>
      </div>
    </div>
  );
}
