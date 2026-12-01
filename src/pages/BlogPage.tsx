import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Activity, Brain, Droplet, Heart, Newspaper, Search, Users, X } from "lucide-react";
import { DEFAULT_TITLE } from "../lib/site";
import { BLOG_CATEGORIES, POSTS, formatDate, type Post } from "../lib/content";
import { NewsBand, NewsCard, useNews } from "../components/blog/NewsFeed";
import { Newsletter } from "../components/blog/Newsletter";

const AUTHOR_IMG = "/images/team-web/mudi-murtala-two.webp";
const PAGE = 6;

const TOPICS = [
  { t: "Maternal health", cat: "Maternal health", Icon: Heart, cls: "bg-navy text-white", ic: "text-mint" },
  { t: "Child nutrition", cat: "Nutrition", Icon: Droplet, cls: "bg-mint-soft text-navy", ic: "text-mint-ink" },
  { t: "Mental health", cat: "Mental health", Icon: Brain, cls: "bg-mist text-navy", ic: "text-pulse" },
  { t: "Wellness & fitness", cat: "Wellness", Icon: Activity, cls: "bg-mist text-navy", ic: "text-pulse" },
  { t: "Health workers", cat: "Health workers", Icon: Users, cls: "bg-mist text-navy", ic: "text-pulse" },
  { t: "InnoHealth news", cat: "InnoHealth news", Icon: Newspaper, cls: "bg-steel text-white", ic: "text-mint" },
];

const byNewest = (a: Post, b: Post) => b.date.localeCompare(a.date);

function matches(p: Post, q: string) {
  const hay = [p.title, p.excerpt, p.category, ...p.tags].join(" ").toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => hay.includes(w));
}

const Meta = ({ p }: { p: Post }) => (
  <>
    {formatDate(p.date)} · {p.readTime}
  </>
);

export default function BlogPage() {
  const [params, setParams] = useSearchParams();
  const topic = params.get("topic") ?? "";
  const q = params.get("q") ?? "";
  const [draft, setDraft] = useState(q);
  const [limit, setLimit] = useState(PAGE);
  const news = useNews();

  useEffect(() => setDraft(q), [q]);
  useEffect(() => setLimit(PAGE), [topic, q]);
  useEffect(() => {
    document.title = "Health stories | InnoHealth Africa";
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, []);

  // Typing filters as you go; the URL keeps the search so it can be shared
  useEffect(() => {
    const t = window.setTimeout(() => {
      if (draft.trim() === q) return;
      const next = new URLSearchParams(params);
      if (draft.trim()) next.set("q", draft.trim());
      else next.delete("q");
      setParams(next, { replace: true });
    }, 250);
    return () => window.clearTimeout(t);
  }, [draft, q, params, setParams]);

  const setTopic = (cat: string) => {
    const next = new URLSearchParams(params);
    if (cat) next.set("topic", cat);
    else next.delete("topic");
    setParams(next);
  };

  const sorted = useMemo(() => [...POSTS].sort(byNewest), []);
  const featured = sorted.find((p) => p.featured) ?? sorted[0];
  const filtering = Boolean(topic || q);
  const results = sorted.filter((p) => (!topic || p.category === topic) && (!q || matches(p, q)));
  // With no filter, the editor's pick sits on top and the list shows everything else
  const list = filtering ? results : sorted.filter((p) => p !== featured);
  const recent = sorted.filter((p) => p !== featured).slice(0, 3);
  const tags = useMemo(() => Array.from(new Set(POSTS.flatMap((p) => p.tags))), []);
  const count = `${list.length} article${list.length === 1 ? "" : "s"}`;
  const heading = topic || (q ? `Results for "${q}"` : "");

  return (
    <>
      {/* Title, search and topic tabs */}
      <section className="mx-auto max-w-[1200px] px-4 pt-[26px] lg:px-10 lg:pt-[52px]">
        <div className="lg:flex lg:flex-wrap lg:items-end lg:justify-between lg:gap-6">
          <div className="min-w-0 lg:flex-[1_1_480px]">
            <p className="m-0 mb-2.5 text-[12.5px] text-muted lg:mb-3.5 lg:text-sm">
              <Link to="/" className="text-muted hover:text-navy">
                Home
              </Link>{" "}
              <span aria-hidden="true">/</span> <span className="font-medium text-navy">Blog</span>
            </p>
            <h1 className="m-0 mb-2.5 font-display text-[34px] font-bold leading-[1.15] tracking-[-0.8px] text-navy lg:mb-3 lg:text-[58px] lg:leading-[1.05] lg:tracking-[-1.6px]">
              Health stories
            </h1>
            <p className="m-0 mb-[18px] max-w-[560px] text-[14.5px] leading-[1.65] text-charcoal lg:mb-0 lg:text-[17px] lg:leading-[1.7]">
              Practical health knowledge for families, health workers and communities, plus the latest from trusted
              health sources.
            </p>
          </div>
          <label className="flex h-[50px] items-center gap-2.5 rounded-full border border-field bg-white px-4 focus-within:border-sky focus-within:ring-2 focus-within:ring-care lg:h-[54px] lg:flex-[0_1_360px] lg:px-[18px]">
            <Search size={18} className="shrink-0 text-muted" aria-hidden="true" />
            <span className="sr-only">Search articles</span>
            <input
              type="search"
              placeholder="Search articles"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="min-w-0 flex-1 border-0 bg-transparent text-[15px] text-navy placeholder:text-[#8a93b3] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {draft && (
              <button type="button" onClick={() => setDraft("")} aria-label="Clear search" className="text-muted">
                <X size={18} />
              </button>
            )}
          </label>
        </div>
      </section>

      <nav
        aria-label="Topics"
        className="no-scrollbar mx-auto flex max-w-[1200px] gap-2 overflow-x-auto px-4 pb-1 pt-4 lg:mt-9 lg:flex-wrap lg:gap-[30px] lg:overflow-visible lg:p-0 lg:px-10"
      >
        <div className="contents lg:flex lg:w-full lg:flex-wrap lg:gap-[30px] lg:border-b lg:border-line">
          {["", ...BLOG_CATEGORIES].map((c) => {
            const on = topic === c;
            return (
              <button
                key={c || "all"}
                type="button"
                onClick={() => setTopic(c)}
                aria-pressed={on}
                className={`flex h-10 shrink-0 items-center rounded-full border px-[15px] text-[13px] font-medium lg:-mb-px lg:h-auto lg:rounded-none lg:border-0 lg:border-b-2 lg:px-0 lg:pb-3.5 lg:text-[15px] ${
                  on
                    ? "border-navy bg-navy text-white lg:border-navy lg:bg-transparent lg:font-semibold lg:text-navy"
                    : "border-field bg-white text-steel hover:border-sky lg:border-transparent lg:bg-transparent lg:text-body lg:hover:text-navy"
                }`}
              >
                {c ? (
                  c
                ) : (
                  <>
                    <span className="lg:hidden">All</span>
                    <span className="hidden lg:inline">All stories</span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Editor's pick and most recent */}
      {!filtering && (
        <section className="mx-auto flex max-w-[1200px] flex-col px-4 pt-[22px] lg:flex-row lg:gap-10 lg:px-10 lg:pt-10">
          <Link to={`/blog/${featured.slug}`} className="group block min-w-0 text-navy lg:flex-[2_1_560px]">
            <div className="relative h-[220px] overflow-hidden rounded-3xl lg:h-[420px] lg:rounded-[32px]">
              <img
                src={featured.image}
                alt=""
                className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute left-3 top-3 rounded-full bg-mint px-[11px] py-1.5 text-[11px] font-semibold tracking-[0.5px] text-navy lg:left-5 lg:top-5 lg:px-[13px] lg:py-[7px] lg:text-xs">
                EDITOR'S PICK
              </span>
            </div>
            <p className="m-0 mb-2 mt-4 text-xs font-semibold text-pulse lg:mb-2.5 lg:mt-[22px] lg:text-[13px]">
              {featured.category}
            </p>
            <h2 className="m-0 mb-2.5 font-display text-[23px] font-bold leading-[1.3] group-hover:text-steel lg:mb-3 lg:text-4xl lg:leading-[1.2]">
              {featured.title}
            </h2>
            <p className="m-0 mb-3.5 max-w-[640px] text-sm leading-[1.65] text-charcoal lg:mb-[18px] lg:text-[16.5px]">
              {featured.excerpt}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 text-[12.5px] text-muted lg:text-[13.5px]">
              <img
                src={AUTHOR_IMG}
                alt=""
                className="h-[30px] w-[30px] rounded-full object-cover lg:h-[34px] lg:w-[34px]"
              />
              <span className="font-medium text-navy">{featured.author}</span>
              <span aria-hidden="true">·</span>
              <span>{formatDate(featured.date)}</span>
              <span aria-hidden="true">·</span>
              <span>{featured.readTime}</span>
            </div>
          </Link>

          <div className="hidden min-w-0 lg:block lg:flex-[1_1_320px]">
            <p className="m-0 mb-1 border-b-2 border-navy pb-3 font-display text-xl font-bold text-navy">Most recent</p>
            {recent.map((p, i) => (
              <Link
                key={p.slug}
                to={`/blog/${p.slug}`}
                className="group flex items-start gap-4 border-b border-line py-5 text-navy"
              >
                <span className="w-[30px] font-display text-[26px] font-bold leading-none text-frost">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex flex-1 flex-col gap-[7px]">
                  <span className="text-xs font-semibold text-pulse">{p.category}</span>
                  <span className="text-[17px] font-semibold leading-[1.38] group-hover:text-steel">{p.title}</span>
                  <span className="text-[12.5px] text-muted">
                    <Meta p={p} />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* The list, with the news and topics alongside on desktop */}
      <section
        id="stories"
        className="mx-auto flex max-w-[1200px] scroll-mt-20 flex-col px-4 pt-9 lg:flex-row lg:items-start lg:gap-11 lg:px-10 lg:pt-20"
      >
        <div className="min-w-0 lg:flex-[2_1_560px]">
          <div className="mb-1 flex items-baseline justify-between gap-3 border-b-2 border-navy pb-2.5 lg:mb-7 lg:pb-3">
            <h2 className="m-0 font-display text-xl font-bold text-navy lg:text-[28px]">
              {heading || (
                <>
                  <span className="lg:hidden">Latest from innoHealth</span>
                  <span className="hidden lg:inline">All articles</span>
                </>
              )}
            </h2>
            <span className="shrink-0 text-xs text-muted lg:text-[13px]">{count}</span>
          </div>

          {list.length === 0 ? (
            <div className="py-10 text-center">
              <p className="m-0 mb-4 text-[15px] text-charcoal">No stories match that yet.</p>
              <button
                type="button"
                onClick={() => setParams(new URLSearchParams())}
                className="h-12 rounded-full border-[1.5px] border-frost px-6 text-sm font-semibold text-navy hover:border-navy"
              >
                Show all stories
              </button>
            </div>
          ) : (
            <>
              {/* Phones: compact rows */}
              <div className="lg:hidden">
                {list.slice(0, limit).map((p) => (
                  <Link
                    key={p.slug}
                    to={`/blog/${p.slug}`}
                    className="flex items-start gap-3.5 border-b border-line py-4 text-navy"
                  >
                    <span className="flex flex-1 flex-col gap-1.5">
                      <span className="text-[11.5px] font-semibold text-pulse">{p.category}</span>
                      <span className="text-[15px] font-semibold leading-[1.38]">{p.title}</span>
                      <span className="text-[11.5px] text-muted">
                        <Meta p={p} />
                      </span>
                    </span>
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      className="block h-24 w-24 shrink-0 rounded-2xl object-cover"
                    />
                  </Link>
                ))}
              </div>
              {/* Desktop: two-column cards */}
              <div className="hidden grid-cols-2 gap-x-7 gap-y-9 lg:grid">
                {list.slice(0, limit).map((p) => (
                  <Link key={p.slug} to={`/blog/${p.slug}`} className="group flex flex-col gap-2.5 text-navy">
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      className="mb-1.5 block aspect-[16/10] w-full rounded-3xl object-cover"
                    />
                    <span className="text-[12.5px] font-semibold text-pulse">{p.category}</span>
                    <span className="text-xl font-semibold leading-[1.35] group-hover:text-steel">{p.title}</span>
                    <span className="text-[14.5px] leading-[1.6] text-body">{p.excerpt}</span>
                    <span className="text-[12.5px] text-muted">
                      <Meta p={p} />
                    </span>
                  </Link>
                ))}
              </div>
              {list.length > limit && (
                <div className="mt-6 flex justify-center lg:mt-10">
                  <button
                    type="button"
                    onClick={() => setLimit((n) => n + PAGE)}
                    className="h-[52px] rounded-full border-[1.5px] border-frost px-7 text-[15px] font-semibold text-navy hover:border-navy"
                  >
                    Load more stories
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        <aside className="hidden min-w-0 flex-col gap-5 lg:flex lg:flex-[1_1_320px]">
          <NewsCard items={news} />
          <div className="rounded-[28px] border border-line bg-white p-6">
            <p className="m-0 mb-3.5 text-base font-semibold text-navy">Popular topics</p>
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <Link
                  key={t}
                  to={`/blog?q=${encodeURIComponent(t)}#stories`}
                  className="rounded-full bg-mist px-[13px] py-2 text-[13px] text-steel hover:bg-frost"
                >
                  #{t}
                </Link>
              ))}
            </div>
          </div>
          <Newsletter compact />
        </aside>
      </section>

      <NewsBand items={news} />

      {/* Topics */}
      <section className="mx-auto max-w-[1200px] px-4 pt-10 lg:px-10 lg:pt-[90px]">
        <h2 className="m-0 mb-3.5 font-display text-xl font-bold text-navy lg:mb-6 lg:text-[32px]">Explore by topic</h2>
        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-6 lg:gap-3.5">
          {TOPICS.map(({ t, cat, Icon, cls, ic }) => (
            <Link
              key={t}
              to={`/blog?topic=${encodeURIComponent(cat)}#stories`}
              className={`flex flex-col gap-[22px] rounded-[20px] px-3.5 py-4 transition-transform hover:-translate-y-0.5 lg:min-h-[150px] lg:gap-10 lg:rounded-3xl lg:px-[18px] lg:py-[22px] ${cls}`}
            >
              <Icon size={22} strokeWidth={1.9} className={`lg:h-[26px] lg:w-[26px] ${ic}`} aria-hidden="true" />
              <span className="text-sm font-semibold leading-[1.3] lg:mt-auto lg:text-[15px]">{t}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 pt-10 lg:hidden">
        <Newsletter />
      </section>
    </>
  );
}
