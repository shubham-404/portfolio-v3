# Agent handoff — V3.5 checkpoint (2026-12-29)

**START HERE.** V3.5 changes directly modify the recovered V3.4 source tree. V3.4 is a reconstruction, not the missing V3.3 original; preserve the historical limitation. Read `status.md`, `docs/V35_CHANGES.md`, and `RESUME.md` before editing.

## Current architecture

- `src/lib/site.mjs`: JSON-driven SSR for home and 10 case routes, shared by Next and preview.
- `public/interaction.js`: progressive enhancement, passive scroll/rAF/observers, fixed menu, hero seam, skills surprise, optional music, curtains, route covers.
- `public/site.css` **equals** `src/app/globals.css`: keep them synchronized.
- `scripts/build-preview.mjs`: static HTML, OG/Twitter tags, sitemap/robots and media assets.
- `src/app/layout.tsx`, `src/app/work/[slug]/page.tsx`, `sitemap.ts`, `robots.ts`: Next metadata and route handling; `NEXT_PUBLIC_SITE_URL` config.
- `public/og-image.png`, `favicon.ico`, `llms.txt`, `llm.txt`, `manifest.webmanifest`: social/search assets.

## Design invariants

- One fixed button for menu open/close, always above hero under-layer.
- Hero uses `hero-stage` sticky handoff; never fade/transform the entire hero on scroll.
- Work threshold sticks while **all** ten project tiles scroll over it; preserve JSON data order and accessible links.
- Skills pseudo-sliders are intentionally **not factual skill ratings**: button-based, trigger a contextual playful message, spring back, link skill names to documented work.
- Three-part left/top/right shutters are opt-in motion only. Avoid blocking content/hit tests; turn off for reduced-motion.
- Avoid regressions with HTML escaping, semantic labels, native anchor routes, direct contact, menu focus, original user data.
- Set and verify canonical origin before launch. Do not claim search engine indexability guarantees.

## Test truth

- 8 Node tests passed, 11 preview HTML pages + 197 local paths valid. Five-width Chromium fixture no overflow/errors. Additional 390/1440/2560 scroll/curtain tests, 390 KnowledgePulse reveal/highlights check pass.
- Next npm build is NOT verified (`ENOTCACHED`); actual navigation remains blocked in fixture. Details: `status.md`.

---

## Historical V3.4 handoff

# Agent handoff — Portfolio V3.4

## Snapshot

Created a reconstructed Next.js + static preview implementation for the user's V3.4 creative-polish request. Prior V3.3 ZIP appeared as a generated file record but had no downloadable backing file. Two attempts at Files materialization failed. `/mnt/data` mounted only the user's original project JSON, images, and résumés, so **the prior repository was NOT patched**. This must remain explicit to future agents.

## Architectural constraints

- Do not delete or replace an original V3.3 checkout if it becomes available; compare and reconcile first.
- JSON sources are in `src/data`. Six base projects contain source-backed information. Four entries in `archive.json` are title-only stubs, not verified case studies.
- Shared renderer `src/lib/site.mjs` builds both Next pages and static preview. Avoid duplicating HTML.
- `public/site.css` and `src/app/globals.css` are identical intentionally; copy changes across after editing.
- `public/interaction.js` is loaded as a progressive enhancement after render. Never make critical links or content depend on this script.
- Route transition uses ordinary accessible anchors, intercepts only unmodified internal cross-page clicks, and navigates after the cover animation. Incoming page uses the shared branded opening.
- Reduced-motion, keyboard navigation, direct URLs, external-link targets, focus, and instant failure escape are required.
- Performance: scroll listener passive, rAF coalescing, IntersectionObserver parallax visibility and paused ambient animations offscreen. Avoid React state in pointer and scroll loops.
- Background music is locally synthesized only after a user gesture; do not autoplay or introduce third-party music.

## V3.4 features

- Connected section shutters, controlled text reveals, scroll-based technical highlights.
- Document route cover + incoming split; same-document links don't route-transition.
- Hero and media parallax, media tilt, cursor, click sparkle, animated wordmark.
- Four linked products inside the sliding hero under-layer, with inert/aria-hidden when closed.
- One aligned Menu/Close toggle, Escape and focus containment.
- Cleaned homepage content, compact work index, contact closing with joke and socials.
- Five distinct decorative interaction systems, reduced-motion support.

## Known verification state

- `npm test`: 4/4 green.
- `node scripts/build-preview.mjs`: 10 detail routes generated.
- `python scripts/validate_preview.py`: 11 HTML routes, 163 local paths, zero missing.
- Chromium in-memory fixture: 320, 390, 768, 1440, 1920 px no page-wide overflow or uncaught page errors; Menu opens/closes at same button; desktop hero opens; mobile seam independently confirmed; one detail engineering reveal confirmed.
- Due security restrictions, Chromium couldn't navigate `file://` or localhost directly. Fixture inlines the generated CSS/JS/images. Real navigation and page-transition handoff remain unverified, as does the Next production build.
- Offline `npm install` failed `ENOTCACHED`. No dependencies installed. Do not call this a production-tested build.

## Next agent priorities

1. Obtain a _mountable_ original V3.3 source archive and do an actual targeted merge preserving 10 cases and all existing integrations.
2. Restore real archive project content from the original version, replace placeholder pages.
3. Install dependencies in a network-enabled environment and run Next build, route and screen tests.
4. Check touch seam, menu focus, music cleanup and route transitions on actual browsers.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
