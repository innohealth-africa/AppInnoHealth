import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { POSTS } from "../../lib/content";
import { SITE } from "../../lib/site";
import { Section, H2 } from "../ui/Section";

export function LatestStories() {
  const featured = POSTS.find((p) => p.featured) ?? POSTS[0];
  const others = POSTS.filter((p) => p !== featured).slice(0, 2);

  return (
    <Section className="lg:!pt-20">
      <div className="mb-4 flex items-end justify-between lg:mb-[26px]">
        <H2>Health stories</H2>
        <Link to="/blog" className="py-3 text-[13px] font-semibold text-pulse lg:py-2.5 lg:text-[15px]">
          View all<span className="hidden lg:inline"> articles</span>
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row lg:gap-7">
        <Link
          to={`/blog/${featured.slug}`}
          className="mb-3 block overflow-hidden rounded-3xl border border-[#EDF1FB] bg-white text-navy lg:mb-0 lg:flex-[1.3_1_480px] lg:rounded-[30px]"
        >
          <img src={featured.image} alt="" loading="lazy" className="block h-[170px] w-full object-cover lg:h-[300px]" />
          <span className="flex flex-col gap-2 px-4 pb-4 pt-3.5 lg:gap-2.5 lg:px-[26px] lg:pb-[26px] lg:pt-[22px]">
            <span className="w-fit rounded-full bg-mint-soft px-2.5 py-1 text-[11px] font-semibold text-mint-ink lg:text-xs">{featured.category}</span>
            <span className="text-base font-semibold leading-snug lg:text-[23px]">{featured.title}</span>
            <span className="text-xs text-muted lg:text-[13px]">{featured.readTime}</span>
          </span>
        </Link>

        <div className="flex flex-col lg:flex-[1_1_360px] lg:gap-5">
          {others.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="flex items-center gap-3 py-2.5 text-navy lg:flex-col lg:items-stretch lg:py-0">
              <img src={p.image} alt="" loading="lazy" className="block h-[72px] w-[88px] shrink-0 rounded-2xl object-cover lg:h-[170px] lg:w-full lg:rounded-3xl" />
              <span className="flex flex-col gap-1">
                <span className="text-[11px] font-semibold text-pulse lg:text-xs">{p.category}</span>
                <span className="text-sm font-semibold leading-snug lg:text-lg">{p.title}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Phones only: desktop shows the offices in the footer
export function WhereWeWork() {
  return (
    <Section className="lg:hidden">
      <H2 className="mb-3.5">Where we work</H2>
      <div className="flex flex-col gap-2.5">
        {SITE.offices.map((o, i) => (
          <div key={o.city} className="flex items-center gap-3 rounded-[20px] border border-[#EDF1FB] bg-white p-3.5">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] ${i === 0 ? "bg-navy text-mint" : "bg-mist text-pulse"}`}>
              <MapPin size={20} aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-semibold text-navy">
                {o.city} · {o.tag}
              </span>
              <span className="text-[12.5px] text-muted">{o.address.replace(", Nigeria", "")}</span>
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}
