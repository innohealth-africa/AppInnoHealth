# 0002: Health news feed on the blog

Date: 2026-12-02
Status: accepted

## Context

The blog has a "From trusted health sources" section that should update on its own with public health news from national and international bodies, without anyone posting it by hand. We must not copy other publishers' articles.

## Decision

- A Netlify function (`netlify/functions/news.mts`) reads three RSS feeds and returns only the headline, the source, the date and a link back to the publisher's page. No article text or summaries are copied.
  - WHO: https://www.who.int/rss-feeds/news-english.xml
  - WHO Africa: https://www.afro.who.int/rss/featured-news.xml
  - Nigeria Health Watch: https://nigeriahealthwatch.com/feed/
- Up to 4 stories per source, 12 in total, newest first, nothing older than 60 days.
- Netlify's CDN caches the answer for 3 hours (and serves the last good answer for up to a day while it refreshes). If every feed fails, it caches the empty answer for only 5 minutes.
- The blog calls `/.netlify/functions/news`. If nothing comes back, the section stays hidden.

## Why not the other options

- A scheduled job that commits a JSON file would trigger a production deploy every time, and each deploy costs Netlify credits.
- Fetching feeds in the visitor's browser is blocked by the publishers' sites (CORS).
- UNICEF, NCDC and the Federal Ministry of Health don't offer RSS feeds, so they can't be followed automatically.

## To change sources

Edit the FEEDS list at the top of `netlify/functions/news.mts`. Any site with an RSS feed works.
