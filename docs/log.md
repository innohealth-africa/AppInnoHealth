# Project log

## 2026-12-01
- Moved the repo from Mudi's personal GitHub into the `innohealth-africa` organization and relinked Netlify.
- Created the `redesign` branch with Netlify branch deploys (free previews).
- Designed every page of the new site (mobile and desktop) on the "InnoHealth Website Redesign" canvas.
- Build step 1, foundation: Tailwind v4 brand tokens, new header, mobile menu, bottom nav, footer, routing for all pages, removed the 3.5 second loading screen, analytics now tracks innohealthafrica.org, removed old `brand.css` and `tailwind.config.js`.
- Build step 2, Home page: hero, help grid, why we exist, services preview, goals, how we work and doctors card, team, partners (CcHub, 3MTT, Lumilab, Solina only), health stories. Added light web versions of team, partner and blog images, and `src/lib/content.ts` for shared text.
- Build step 3, About page: opening with founding card, journey timeline, vision and mission, values, focus areas, governance, full team, partner call to action.
- Build step 4, Services page: jump links, the five services, how a programme runs, who we work with. Links like /services#research now scroll to the right section. Smoke tested every live route at 360px, 768px and 1440px (no errors, no sideways scrolling, no broken images or links).

## Open items
- Build pages: Services, For Patients, For Doctors, Blog, Contact.
- Point Formspree submissions to admin@innohealthafrica.org (check the Formspree account email).
- Automatic health news feed (headline, summary and link to the source only).
- Invite the team to the GitHub organization after the first preview round.
