import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, Check, Info, Link2, Linkedin, Facebook, MessageCircle, Share2 } from "lucide-react";
import { DEFAULT_TITLE } from "../lib/site";
import { POSTS, formatDate, slugify, type Post } from "../lib/content";
import NotFound from "./NotFound";

const AUTHOR_IMG = "/images/team-web/mudi-murtala-two.webp";
const AUTHOR_BIO = "Chief Technology Officer at InnoHealth, with a background in microbiology.";

const QUESTION: Record<string, string> = {
  "Maternal health": "Have questions about your pregnancy or baby?",
  Nutrition: "Have questions about your child's nutrition?",
  "Mental health": "Want to talk to someone?",
  Wellness: "Have a health question?",
};

const textOf = (n: ReactNode): string =>
  typeof n === "string" || typeof n === "number"
    ? String(n)
    : Array.isArray(n)
      ? n.map(textOf).join("")
      : n && typeof n === "object" && "props" in n
        ? textOf((n as { props: { children?: ReactNode } }).props.children)
        : "";

// The markdown files start with the title as "# ...", which the page already shows,
// and use "> "quote" — Name" for quotes. Tidy both before rendering.
function prepare(md: string) {
  return md.replace(/^\s*# .*\n/, "").replace(/^> (.*?)\s+[—–-]\s+(.+)$/gm, "> $1\n>\n> $2");
}

function headingsOf(md: string) {
  return Array.from(md.matchAll(/^## (.+)$/gm)).map((m) => {
    const t = m[1].replace(/[*_`]/g, "").trim();
    return { t, id: slugify(t) };
  });
}

function shareLinks(url: string, title: string) {
  const u = encodeURIComponent(url);
  return [
    {
      label: "Share on WhatsApp",
      Icon: MessageCircle,
      href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
    },
    { label: "Share on Facebook", Icon: Facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { label: "Share on LinkedIn", Icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
  ];
}

function useCopy(url: string) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", url);
    }
  };
  return { copied, copy };
}

export default function ArticlePage() {
  const { slug } = useParams();
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return <NotFound />;
  return <Article key={post.slug} post={post} />;
}

function Article({ post }: { post: Post }) {
  const [md, setMd] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);
  const url = `https://innohealthafrica.org/blog/${post.slug}`;
  const { copied, copy } = useCopy(url);

  useEffect(() => {
    fetch(post.file)
      .then((r) => (r.ok ? r.text() : Promise.reject()))
      .then((t) => setMd(prepare(t)))
      .catch(() => setFailed(true));
  }, [post]);

  // Reading progress bar
  useEffect(() => {
    const onScroll = () => {
      const el = bodyRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      setProgress(Math.min(1, Math.max(0, -r.top / Math.max(total, 1))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [md]);

  useEffect(() => {
    document.title = `${post.title} | InnoHealth Africa`;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [post]);

  const toc = useMemo(() => (md ? headingsOf(md) : []), [md]);

  // Highlight the section being read in "On this page": the last heading that has passed the top
  useEffect(() => {
    if (!toc.length) return;
    const onScroll = () => {
      let current = toc[0].id;
      for (const h of toc) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top < 140) current = h.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [toc]);

  const related = useMemo(() => {
    const others = POSTS.filter((p) => p.slug !== post.slug).sort((a, b) => b.date.localeCompare(a.date));
    return [
      ...others.filter((p) => p.category === post.category),
      ...others.filter((p) => p.category !== post.category),
    ].slice(0, 3);
  }, [post]);

  const share = shareLinks(url, post.title);
  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: post.title, url });
      } catch {
        /* closed */
      }
    } else copy();
  };

  const question = QUESTION[post.category] ?? "Have a health question?";
  const topicLink = `/blog?topic=${encodeURIComponent(post.category)}#stories`;

  return (
    <>
      <div aria-hidden="true" className="fixed left-0 right-0 top-[65px] z-30 h-[3px] bg-[#EDF1FB] lg:top-[77px]">
        <div
          className="h-full rounded-r bg-pulse transition-[width] duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <article>
        <header className="mx-auto max-w-[880px] px-4 pt-5 lg:px-10 lg:pt-12 lg:text-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 py-2 text-[13px] font-medium text-muted hover:text-navy lg:hidden"
          >
            <ArrowLeft size={16} strokeWidth={2.2} aria-hidden="true" /> All stories
          </Link>
          <p className="m-0 mb-[22px] hidden text-sm text-muted lg:block">
            <Link to="/blog" className="text-muted hover:text-navy">
              Blog
            </Link>{" "}
            <span aria-hidden="true">/</span>{" "}
            <Link to={topicLink} className="text-muted hover:text-navy">
              {post.category}
            </Link>
          </p>
          <p className="m-0 mb-2.5 mt-3.5 lg:mb-[18px] lg:mt-0">
            <Link
              to={topicLink}
              className="rounded-full bg-mint-soft px-3 py-1.5 text-xs font-semibold text-mint-ink lg:px-3.5 lg:py-[7px] lg:text-[13px]"
            >
              {post.category}
            </Link>
          </p>
          <h1 className="m-0 mb-3 font-display text-[28px] font-bold leading-[1.25] tracking-[-0.5px] text-navy lg:mb-[18px] lg:text-[50px] lg:leading-[1.15] lg:tracking-[-1.2px]">
            {post.title}
          </h1>
          <p className="m-0 mb-[18px] text-base leading-[1.6] text-charcoal lg:mx-auto lg:mb-7 lg:max-w-[640px] lg:text-[19px]">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between gap-2.5 border-y border-line py-3.5 lg:inline-flex lg:border-0 lg:py-0">
            <div className="flex items-center gap-2.5 lg:gap-3">
              <img src={AUTHOR_IMG} alt="" className="h-10 w-10 rounded-full object-cover lg:h-11 lg:w-11" />
              <span className="flex flex-col text-left lg:flex-row lg:items-center lg:gap-3">
                <span className="text-[13.5px] font-semibold text-navy lg:text-sm">{post.author}</span>
                <span aria-hidden="true" className="hidden text-muted lg:inline">
                  ·
                </span>
                <span className="text-[11.5px] text-muted lg:text-sm">
                  {formatDate(post.date)} · {post.readTime}
                </span>
              </span>
            </div>
            <button
              type="button"
              onClick={nativeShare}
              aria-label="Share this article"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-field bg-white text-navy lg:hidden"
            >
              {copied ? <Check size={18} /> : <Share2 size={18} />}
            </button>
          </div>
        </header>

        <figure className="mx-auto mt-5 max-w-[1120px] px-3 lg:mt-11 lg:px-10">
          <img
            src={post.image}
            alt=""
            className="block h-[220px] w-full rounded-[22px] object-cover sm:h-[340px] lg:h-[520px] lg:rounded-[36px]"
          />
          <figcaption className="mt-2 px-1 text-[11.5px] text-muted lg:mt-3 lg:text-center lg:text-[13px]">
            {post.caption}
          </figcaption>
        </figure>

        <div className="mx-auto max-w-[1200px] px-4 pt-6 lg:grid lg:grid-cols-[120px_minmax(0,1fr)_260px] lg:items-start lg:gap-12 lg:px-10 lg:pt-14">
          {/* Desktop share rail */}
          <div className="sticky top-[110px] hidden flex-col items-center gap-2.5 lg:flex">
            <span className="mb-1 text-[11.5px] font-semibold tracking-[0.6px] text-muted">SHARE</span>
            {share.map(({ label, Icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-field bg-white text-navy hover:border-navy"
              >
                <Icon size={19} strokeWidth={1.9} />
              </a>
            ))}
            <button
              type="button"
              onClick={copy}
              aria-label={copied ? "Link copied" : "Copy link"}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-field bg-white text-navy hover:border-navy"
            >
              {copied ? <Check size={19} /> : <Link2 size={19} strokeWidth={1.9} />}
            </button>
          </div>

          <div className="min-w-0 lg:max-w-[700px]">
            <div ref={bodyRef} className="article-body">
              {md === null && !failed && (
                <div aria-busy="true" className="flex flex-col gap-3">
                  {[100, 92, 96, 70].map((w, i) => (
                    <span key={i} className="h-4 animate-pulse rounded bg-line" style={{ width: `${w}%` }} />
                  ))}
                </div>
              )}
              {failed && (
                <p>
                  Sorry, this article couldn't load. Check your connection and{" "}
                  <button
                    type="button"
                    className="font-semibold text-pulse underline"
                    onClick={() => window.location.reload()}
                  >
                    try again
                  </button>
                  .
                </p>
              )}
              {md && (
                <ReactMarkdown
                  components={{
                    h2: ({ children }) => (
                      <h2 id={slugify(textOf(children))} className="scroll-mt-24">
                        {children}
                      </h2>
                    ),
                    hr: () => null,
                    a: ({ href, children }) => (
                      <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                        {children}
                      </a>
                    ),
                  }}
                >
                  {md}
                </ReactMarkdown>
              )}
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-2xl bg-[#F4F7FF] p-3.5 text-[12.5px] leading-[1.55] text-body">
              <Info size={18} className="mt-px shrink-0 text-muted" aria-hidden="true" />
              <span>
                This article is for general information. It is not a substitute for advice from a qualified health
                professional.
              </span>
            </div>

            <div className="mt-[22px] lg:mt-[34px] lg:border-t lg:border-line lg:pt-[26px]">
              <div className="mb-[22px] flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <Link
                    key={t}
                    to={`/blog?q=${encodeURIComponent(t)}#stories`}
                    className="rounded-full bg-mist px-3 py-[7px] text-[12.5px] text-steel hover:bg-frost"
                  >
                    #{t}
                  </Link>
                ))}
              </div>
              <div className="lg:hidden">
                <p className="m-0 mb-2.5 text-[13px] font-semibold text-navy">Share this article</p>
                <div className="flex gap-2.5">
                  {share.map(({ label, Icon, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-12 flex-1 items-center justify-center rounded-[14px] border border-field bg-white text-navy"
                    >
                      <Icon size={19} strokeWidth={1.9} />
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={copy}
                    aria-label={copied ? "Link copied" : "Copy link"}
                    className="flex h-12 flex-1 items-center justify-center rounded-[14px] border border-field bg-white text-navy"
                  >
                    {copied ? <Check size={19} /> : <Link2 size={19} strokeWidth={1.9} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-start gap-3.5 rounded-[22px] border border-line bg-white p-[18px] lg:mt-2.5 lg:gap-[18px] lg:rounded-[28px] lg:p-[26px]">
              <img
                src={AUTHOR_IMG}
                alt=""
                className="h-14 w-14 shrink-0 rounded-full object-cover lg:h-[72px] lg:w-[72px]"
              />
              <span className="flex flex-col gap-1 lg:gap-[5px]">
                <span className="text-[11.5px] font-semibold tracking-[0.6px] text-muted lg:text-xs">WRITTEN BY</span>
                <span className="text-[15px] font-semibold text-navy lg:text-lg">{post.author}</span>
                <span className="text-[13px] leading-normal text-body lg:text-[15px] lg:leading-[1.6]">
                  {AUTHOR_BIO}
                </span>
              </span>
            </div>

            <div className="bg-navy-glow mt-5 rounded-3xl border border-navy-line px-[18px] py-[22px] lg:hidden">
              <p className="m-0 mb-1.5 font-display text-lg font-bold leading-[1.35] text-white">{question}</p>
              <p className="m-0 mb-4 text-[13.5px] leading-[1.55] text-frost">
                Talk to a qualified health professional from your phone.
              </p>
              <Link
                to="/patients"
                className="flex h-[50px] items-center justify-center rounded-full bg-mint text-[14.5px] font-semibold text-navy hover:bg-[#3df294]"
              >
                Book a consultation
              </Link>
            </div>
          </div>

          {/* Desktop: contents and booking card */}
          <aside className="sticky top-[110px] hidden flex-col gap-[18px] lg:flex">
            {toc.length > 1 && (
              <div>
                <p className="m-0 mb-3 text-[11.5px] font-semibold tracking-[0.6px] text-muted">ON THIS PAGE</p>
                <nav aria-label="On this page" className="flex flex-col border-l-2 border-line">
                  {toc.map((h) => (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      className={`-ml-0.5 border-l-2 py-2 pl-4 text-sm ${
                        active === h.id
                          ? "border-pulse font-semibold text-navy"
                          : "border-transparent text-body hover:text-navy"
                      }`}
                    >
                      {h.t}
                    </a>
                  ))}
                </nav>
              </div>
            )}
            <div className="bg-navy-glow rounded-3xl border border-navy-line p-[22px]">
              <p className="m-0 mb-1.5 font-display text-[17px] font-bold leading-[1.35] text-white">{question}</p>
              <p className="m-0 mb-4 text-[13.5px] leading-[1.55] text-frost">
                Talk to a qualified professional from your phone.
              </p>
              <Link
                to="/patients"
                className="flex h-12 items-center justify-center rounded-full bg-mint text-sm font-semibold text-navy hover:bg-[#3df294]"
              >
                Book a consultation
              </Link>
            </div>
          </aside>
        </div>
      </article>

      <section className="mx-auto max-w-[1200px] px-4 pt-10 lg:px-10 lg:pt-24">
        <div className="mb-1 flex items-baseline justify-between border-b-2 border-navy pb-2.5 lg:mb-7 lg:pb-3">
          <h2 className="m-0 font-display text-xl font-bold text-navy lg:text-[28px]">Keep reading</h2>
          <Link to="/blog" className="py-1.5 text-[13px] font-semibold lg:text-sm">
            All stories
          </Link>
        </div>
        <div className="lg:grid lg:grid-cols-3 lg:gap-7">
          {related.map((p, i) => (
            <Link
              key={p.slug}
              to={`/blog/${p.slug}`}
              className={`group ${i === 2 ? "hidden lg:flex" : "flex"} items-center gap-3.5 border-b border-line py-3.5 text-navy lg:flex-col lg:items-stretch lg:gap-2.5 lg:border-0 lg:py-0`}
            >
              <img
                src={p.image}
                alt=""
                loading="lazy"
                className="block h-[70px] w-[84px] shrink-0 rounded-[14px] object-cover lg:mb-1.5 lg:aspect-[16/10] lg:h-auto lg:w-full lg:rounded-3xl"
              />
              <span className="flex flex-col gap-[5px] lg:gap-2.5">
                <span className="text-[11.5px] font-semibold text-pulse lg:text-[12.5px]">{p.category}</span>
                <span className="text-sm font-semibold leading-[1.38] group-hover:text-steel lg:text-[19px] lg:leading-[1.35]">
                  {p.title}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
