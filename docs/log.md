# Project log

## 2026-12-01
- Moved the repo from Mudi's personal GitHub into the `innohealth-africa` organization and relinked Netlify.
- Created the `redesign` branch with Netlify branch deploys (free previews).
- Designed every page of the new site (mobile and desktop) on the "InnoHealth Website Redesign" canvas.
- Build step 1, foundation: Tailwind v4 brand tokens, new header, mobile menu, bottom nav, footer, routing for all pages, removed the 3.5 second loading screen, analytics now tracks innohealthafrica.org, removed old `brand.css` and `tailwind.config.js`.
- Build step 2, Home page: hero, help grid, why we exist, services preview, goals, how we work and doctors card, team, partners (CcHub, 3MTT, Lumilab, Solina only), health stories. Added light web versions of team, partner and blog images, and `src/lib/content.ts` for shared text.
- Build step 3, About page: opening with founding card, journey timeline, vision and mission, values, focus areas, governance, full team, partner call to action.
- Build step 4, Services page: jump links, the five services, how a programme runs, who we work with. Links like /services#research now scroll to the right section. Smoke tested every live route at 360px, 768px and 1440px (no errors, no sideways scrolling, no broken images or links).
- Build step 5, For Patients page: consultation form sent through Formspree with the old field names (state replaces country, optional town or LGA added), +234 phone check, 36 states plus FCT, emergency notice, clear error messages, success and failure messages with WhatsApp fallback, spam trap, FAQ. Formspree now sends to admin@innohealthafrica.org (set in the Formspree dashboard). Removed the old booking modal, old navbar and `public/book-appointment.html`; that address now redirects to /patients. Form tested with a mocked Formspree at 360px and 1440px (empty, invalid, valid and server failure).

## 2026-12-02
- Fixed the forms: the site was posting to an old Formspree form (meegakzy) that isn't in our account. Now uses our form xjgbypoo, whose email action sends to admin@innohealthafrica.org. Live test confirmed.
- Build step 6, For Doctors page: navy opening with the steps card (desktop), why join, what we look for, sign-up steps, registration form (role picker, state and city, licence number, bio) sent to the same Formspree form with the old field names plus `role`. Shared form pieces (phone box, submit button, success and failure messages) moved into `components/forms/Fields.tsx`. Removed the old `DoctorRegistrationForm` and the unused countries list. Both forms tested at 360px and 1440px (empty, invalid, valid, server failure).
- Build step 7, Blog: list page (editor's pick, most recent, topic tabs, live search, load more, topic tiles, popular tags, newsletter sign-up through Formspree) and article pages rendered from the markdown in `public/blog` (reading progress bar, drop cap, styled quotes and lists, "On this page" contents on desktop, share to WhatsApp, Facebook, LinkedIn or copy link, author card, related stories, consultation prompt). Topic and search live in the address, e.g. /blog?topic=Nutrition. The "From trusted health sources" section reads `public/news.json` and stays hidden while that file is empty (filled in step 9). Removed the old BlogList, BlogPost and FloatingBlogButton.
- To add a new article: put the markdown in `public/blog`, the image in `public/images/blog`, and add an entry to POSTS in `src/lib/content.ts`.
- Build step 8, Contact page: email, call and WhatsApp cards (email stays on one line at 360px), shortcuts to patients, doctors and partnership, message form with topics (General, Partnership, Funding & grants, Media & press, Careers) sent through Formspree with reply-to set to the sender, both offices with Open in Google Maps, Instagram and LinkedIn, emergency note. /contact?topic=Partnership#send-message opens the form with that topic picked.
- Build step 9, automatic health news: `netlify/functions/news.mts` reads WHO, WHO Africa and Nigeria Health Watch RSS feeds and returns headlines with links only, cached by Netlify for 3 hours (no deploys needed). The blog section shows it on phone and desktop and hides itself when there's nothing. Removed the placeholder `public/news.json`. See docs/decisions/0002-health-news-feed.md.

## Open items
- Build pages: Privacy, Terms (Terms should include the professional code of conduct linked from the doctors form).
- Invite the team to the GitHub organization after the first preview round.
