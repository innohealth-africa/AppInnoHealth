# AGENTS.md

Guide for anyone (person or AI agent) working on the InnoHealth Africa website.

## What this is
The public website for InnoHealth Africa Technology Ltd (innohealthafrica.org): maternal and child health, telemedicine and health worker training in Northern Nigeria.

## Stack
- React 18 + TypeScript + Vite 6
- Tailwind CSS v4 (tokens live in `src/index.css` under `@theme`)
- React Router 7, lucide-react icons, react-markdown for blog articles
- Hosted on Netlify, deployed from GitHub (`innohealth-africa/AppInnoHealth`)

## Commands
- `npm ci` then `npm run dev` for local work
- `npm run build` builds into `build/` (Netlify publishes this folder)

## Branches
- `main` is the live site. Every push to main is a production deploy, so push there only when the team has approved.
- `redesign` is the 2026 redesign. It has a free preview: https://redesign--innohealthtechnologies.netlify.app

## Rules of the house
- Mobile first. Check every page at 360px wide before anything else.
- Brand: navy `#0B0F39`, Pulse Blue `#1D32F2` (small accents only), mint `#4BFFA2`, Comfortaa for display, Poppins for text.
- No tilted cards or chips, no flat bright blue on big blocks.
- Contact details live in `src/lib/site.ts`. Never hard code an email or phone number in a page.
- Only show partners we really work with (CcHub, 3MTT, Lumilab, Solina).
- Health forms must keep the "not for emergencies, call 112" notice.
- Log changes in `docs/log.md`. Record hard to undo choices in `docs/decisions/`.

## Layout of the code
- `src/pages`: one file per page (Home, About, Services, Patients, Doctors, Blog, Article, Contact, Privacy, Terms, NotFound)
- `src/components/layout`: header, mobile menu, bottom nav, footer, page shell, analytics
- `src/components/home`: the Home page sections
- `src/components/forms`: the patient, professional and contact forms plus their shared fields
- `src/components/blog`: health news feed and newsletter box
- `src/components/ui`: small shared pieces (buttons, underline, page intro, photo, legal page layout)
- `src/lib/site.ts`: contact details and navigation; `src/lib/content.ts`: team, services, blog posts and other text; `src/lib/forms.ts`: Formspree, states list, phone check
- `netlify/functions/news.mts`: reads the WHO, WHO Africa and Nigeria Health Watch feeds for the blog

## Forms
All forms post to one Formspree form (`xjgbypoo`, in the InnoHealth Formspree account). Its email action sends to admin@innohealthafrica.org. The free plan allows 50 submissions a month.

## Adding a blog article
1. Put the markdown in `public/blog` (start it with `# Title`).
2. Put the photo in `public/images/blog` (webp, about 1200px wide).
3. Add an entry to `POSTS` in `src/lib/content.ts` with slug, title, category, excerpt, date, tags and caption.
