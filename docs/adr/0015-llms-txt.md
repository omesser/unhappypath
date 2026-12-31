# ADR-0015: Ship a generated llms.txt and llms-full.txt

- **Date:** 2026-12-31
- **Status:** Accepted
- **Supersedes:** spec §8's "Skip `llms.txt`" and its line in "Wasted effort — explicitly
  skipped".

## Context

Spec §8 skipped `llms.txt` on the evidence in `spec/seo-aeo-research.md`: it is a proposal
(<https://llmstxt.org/>), Google says no special AI files are needed, and measured data showed
~97% of llms.txt files get zero AI-bot requests. Nothing in that evidence has changed.

Oded asked for one anyway. The research's own verdict allows it as a cheap experiment, and it
does get read by developer tools and agents that fetch a site index on demand. The cost is the
real question: a hand-written file goes stale the first time a note ships without it.

## Decision

Two Astro endpoints, generated at build time from the same collections as the sitemap and feed:

- `src/pages/llms.txt.ts` → `/llms.txt`. H1 site name, a blockquote summary, the author bio
  from `/contact`, then link lists: About, Notes (title, description, date), Projects (the card
  text), and Optional (full text, RSS, Links).
- `src/pages/llms-full.txt.ts` → `/llms-full.txt`. Every note's Markdown source, newest first.
  `post.body` makes this nearly free. Colocated images become `[Image: alt]`, because their
  built URLs are hashed and a `./` path would resolve nowhere.

The summary and bio live in `src/consts.ts`. The bio restates `/contact`, so the two change
together.

`scripts/check-urls.mjs` fails the build if either file is missing, holds a relative link, or
links to a route of ours that does not exist.

robots.txt allows both paths already (`Allow: /`), and they stay out of the sitemap, which
lists pages for search engines, not machine-readable files.

## Consequences

- Expect little measurable effect on citations. If GoatCounter or Cloudflare logs show no
  fetches after a few months, deleting the two endpoints and the check is a clean revert.
- Notes and project cards need no extra step to appear in either file.
- No per-page `.md` companions. They would double the route count for a speculative benefit,
  and `/llms-full.txt` already serves the Markdown.
