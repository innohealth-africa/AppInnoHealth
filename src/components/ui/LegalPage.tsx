import { useEffect, useState, type ReactNode } from "react";
import { DEFAULT_TITLE, SITE } from "../../lib/site";
import { PageIntro } from "./PageIntro";

export type LegalSection = { id: string; title: string; body: ReactNode };

// Shared layout for the Privacy policy and Terms pages: title, a contents list
// (sticky on desktop) and the sections in plain, readable text.
export function LegalPage({
  crumb,
  title,
  intro,
  updated,
  sections,
}: {
  crumb: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    document.title = `${title} | InnoHealth Africa`;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);

  useEffect(() => {
    const onScroll = () => {
      let current = sections[0]?.id ?? "";
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < 140) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);

  return (
    <>
      <PageIntro crumb={crumb} title={title} intro={intro} />
      <p className="mx-auto mt-3 max-w-[1200px] px-4 text-[12.5px] text-muted lg:px-10 lg:text-sm">
        Last updated {updated}
      </p>

      <div className="mx-auto max-w-[1200px] px-4 pt-8 lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-16 lg:px-10 lg:pt-14">
        <nav
          aria-label="On this page"
          className="mb-8 rounded-[22px] bg-mist p-4 lg:sticky lg:top-[110px] lg:mb-0 lg:rounded-none lg:bg-transparent lg:p-0"
        >
          <p className="m-0 mb-2.5 text-[11.5px] font-semibold tracking-[0.6px] text-muted">ON THIS PAGE</p>
          <ol className="m-0 flex list-none flex-col p-0 lg:border-l-2 lg:border-line">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={`flex gap-2 py-1.5 text-[13.5px] lg:-ml-0.5 lg:border-l-2 lg:py-2 lg:pl-4 lg:text-sm ${
                    active === s.id
                      ? "font-semibold text-navy lg:border-pulse"
                      : "text-body hover:text-navy lg:border-transparent"
                  }`}
                >
                  <span className="w-5 shrink-0 text-muted">{i + 1}.</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="legal-body min-w-0 max-w-[720px]">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2>
                {i + 1}. {s.title}
              </h2>
              {s.body}
            </section>
          ))}
          <div className="mt-10 rounded-[22px] border border-line bg-white p-5 text-[14px] leading-[1.6] text-steel">
            Questions about this page? Email{" "}
            <a href={`mailto:${SITE.email}`} className="font-semibold text-pulse">
              {SITE.email}
            </a>{" "}
            or call {SITE.phoneDisplay}.
          </div>
        </div>
      </div>
    </>
  );
}
