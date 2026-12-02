# InnoHealth Africa website

The public website of InnoHealth Africa Technology Ltd (RC 8321942): maternal and child health, telemedicine and health worker training in Northern Nigeria.

Live site: https://innohealthafrica.org

## What's on the site

- Home, About and Services pages
- For patients: a consultation request form
- For doctors: a registration form for doctors, nurses, midwives and other licensed professionals
- Blog: articles from the team plus live headlines from WHO, WHO Africa and Nigeria Health Watch
- Contact: email, phone, WhatsApp, a message form and our Kaduna and Katsina offices
- Privacy policy and Terms of use (with the code of conduct for health professionals)

## Built with

React 18, TypeScript, Vite, Tailwind CSS v4 and React Router 7. Forms are delivered by Formspree. Hosted on Netlify, which also runs the small function behind the health news feed.

## Working on it

```
npm ci
npm run dev       # local site on http://localhost:3000
npm run build     # production build in build/
```

Read `AGENTS.md` first. It has the house rules, the code layout and how to add a blog article. Changes are logged in `docs/log.md`, and bigger decisions live in `docs/decisions/`.

## Branches

- `main` is the live site. Every push to it is a production deploy.
- Other branches get free Netlify previews. Make changes there and merge to `main` once the team has approved.
