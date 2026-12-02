import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";

// Health news from trusted public sources (WHO, UNICEF, NCDC and others).
// The list comes from netlify/functions/news.mts, which reads the publishers' RSS
// feeds. Each item is only a headline, a date and a link back to the publisher.
// If nothing comes back (for example on a local preview), this section stays hidden.

export type NewsItem = { source: string; title: string; url: string; published: string };

function timeAgo(iso: string) {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (Number.isNaN(mins)) return "";
  if (mins < 60) return `${Math.max(mins, 1)} min ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs} hour${hrs === 1 ? "" : "s"} ago`;
  const days = Math.round(hrs / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export function useNews() {
  const [items, setItems] = useState<NewsItem[]>([]);
  useEffect(() => {
    let alive = true;
    fetch("/.netlify/functions/news", { headers: { Accept: "application/json" } })
      .then((r) => (r.ok && r.headers.get("content-type")?.includes("json") ? r.json() : null))
      .then((d) => {
        if (alive && d && Array.isArray(d.items)) setItems(d.items.filter((i: NewsItem) => i.title && i.url));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return items;
}

const Live = () => (
  <p className="relative m-0 mb-2 flex items-center gap-2 text-xs font-semibold tracking-[0.6px] text-mint">
    <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_0_4px_rgba(75,255,162,0.2)]" />
    UPDATED AUTOMATICALLY
  </p>
);

const Credit = () => (
  <p className="relative m-0 mt-4 text-[11.5px] leading-normal text-[#8C9AC8]">
    Headlines and links belong to their publishers.
  </p>
);

// Full-width navy band with source filters (phones and tablets)
export function NewsBand({ items }: { items: NewsItem[] }) {
  const sources = useMemo(() => Array.from(new Set(items.map((i) => i.source))), [items]);
  const [src, setSrc] = useState("All sources");
  const shown = (src === "All sources" ? items : items.filter((i) => i.source === src)).slice(0, 6);
  if (!items.length) return null;
  return (
    <section className="bg-navy-glow relative mt-10 overflow-hidden px-4 pb-[30px] pt-8 lg:hidden">
      <div aria-hidden="true" className="ring-deco absolute -right-[70px] -top-[70px] h-[180px] w-[180px]" />
      <Live />
      <h2 className="relative m-0 mb-2 font-display text-[22px] font-bold leading-[1.3] text-white">
        From trusted health sources
      </h2>
      <p className="relative m-0 mb-[18px] text-[13.5px] leading-[1.6] text-frost">
        The latest public health news from national and international health bodies, gathered for you. Tap any story to
        read it on the source's website.
      </p>
      <div className="no-scrollbar relative -mx-4 mb-[18px] flex gap-2 overflow-x-auto px-4">
        {["All sources", ...sources].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSrc(s)}
            aria-pressed={src === s}
            className={`flex h-9 shrink-0 items-center rounded-full border px-[13px] text-[12.5px] font-medium ${
              src === s ? "border-mint bg-mint text-navy" : "border-[#3A4580] text-frost"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="relative flex flex-col gap-2.5">
        {shown.map((f) => (
          <a
            key={f.url}
            href={f.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-[20px] border border-[#232A63] bg-navy-soft p-4 text-white"
          >
            <span className="mb-2.5 flex items-center justify-between gap-2.5">
              <span className="rounded-full bg-frost px-2.5 py-1 text-[11.5px] font-semibold text-navy">
                {f.source}
              </span>
              <span className="text-[11.5px] text-care">{timeAgo(f.published)}</span>
            </span>
            <span className="mb-2.5 block text-[15px] font-semibold leading-[1.4]">{f.title}</span>
            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-mint">
              Read on {f.source} <ArrowUpRight size={13} strokeWidth={2.4} aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
      <Credit />
    </section>
  );
}

// Compact navy card for the desktop sidebar
export function NewsCard({ items }: { items: NewsItem[] }) {
  if (!items.length) return null;
  return (
    <div className="bg-navy-glow relative overflow-hidden rounded-[30px] px-6 py-7">
      <div aria-hidden="true" className="ring-deco absolute -right-[70px] -top-[70px] h-[180px] w-[180px]" />
      <Live />
      <h2 className="relative m-0 mb-2 font-display text-[22px] font-bold leading-[1.3] text-white">
        From trusted health sources
      </h2>
      <p className="relative m-0 mb-1.5 text-[13.5px] leading-[1.6] text-frost">
        Public health news from national and international health bodies.
      </p>
      <div className="relative flex flex-col">
        {items.slice(0, 5).map((f) => (
          <a
            key={f.url}
            href={f.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block border-b border-[#232A63] py-4 text-white hover:text-care"
          >
            <span className="mb-2 flex items-center gap-2.5">
              <span className="rounded-full bg-frost px-[9px] py-[3px] text-[11px] font-semibold text-navy">
                {f.source}
              </span>
              <span className="text-[11.5px] text-care">{timeAgo(f.published)}</span>
            </span>
            <span className="flex justify-between gap-2.5 text-[15px] font-medium leading-[1.45]">
              {f.title}
              <ArrowUpRight size={15} strokeWidth={2.4} className="mt-1 shrink-0 text-mint" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
      <Credit />
    </div>
  );
}
