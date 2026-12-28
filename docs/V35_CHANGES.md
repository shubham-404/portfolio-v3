# V3.5 — Sticky work, playful skills and complete sharing metadata

Date: 2026-12-29. Built as a targeted patch to the **mountable V3.4 source ZIP**. The V3.4 repo itself is a reconstructed codebase from an earlier session, not a fully merged V3.3 checkout.

## Repaired

1. **Hero visibility during scroll** — `.hero-stage` and a viewport-sticky `.hero` keep the cover visible for a short interval before work takes over. No global fade-out is applied to the hero. Tested at 35% of viewport scroll on 390, 1440 and 2560; the hero remained at y=0.
2. **Menu drift and occlusion** — the header and the same Menu/Close button are fixed to the viewport with a stacking layer above the hero reveal. The full menu is fixed above the scene and opens with scroll disabled on the body. Tested with the hero under-layer open.
3. **Cursor tooltip obstruction** — contextual cursor shrunk from 94 to 54 pixels and offset +25/+24px from the pointer. It remains non-interactive and hidden on touch.

## Added / changed

- Work: a sticky "Less talk. / More making." headline behind a responsive one-at-a-time editorial stack. All **10** projects appear directly; eliminated the "more experiments" expansion. Image tilt and observer-scoped parallax remain.
- Skills: six actual tools named in the supplied profile/project data (Next.js, React, Python, FastAPI, MongoDB, Linux). Each title opens a real project route. The decorative slider **does not represent a numerical proficiency**; pointer drag, click and keyboard reveal the contextual "That’s not how it works" message beside the attempted movement, then the thumb springs back.
- Existing About remains unchanged in renderer and content; skills was inserted before it. Contact retains interactive footer/socials.
- Sections: three shutters moving left, up and right clear in under one second as each scene enters view. They never intercept pointer input. Reduced-motion disables them.
- Routes and intro: coordinated **left/up/right** panels cover and uncover the viewport. Intercept only unmodified same-origin page links. Same-page anchors remain native. Arrival marker passes through sessionStorage; direct pages open without assuming a previous transition. Both opening and closing motion states are rendered and tested. Actual browser navigation remains unverified.
- Fixed header tint and foreground contrast on light scenes.

## SEO and link sharing

- Next metadata: configured `metadataBase`, canonical homepage and per-project URLs, descriptions, OG title/description/type, Twitter summary-large-image, robots directives, icons, manifest, and Person JSON-LD. Search docs reviewed: Next.js Metadata and OpenGraph file conventions.
- Static preview duplicates relevant meta tags on each generated HTML route.
- Designed a 1200×630 Open Graph image (`public/og-image.png`) using the supplied portrait and visual language; generated favicon.ico.
- Next sitemap and robots routes plus generated static `sitemap.xml` and `robots.txt`; `llms.txt`, `llm.txt`, and manifest for both distributions.
- Domain uses `NEXT_PUBLIC_SITE_URL` when set, otherwise the origin in `src/data/profile.json`. **Verify the real production domain before deployment.** `llms.txt` is optional informational guidance, not a guarantee of AI indexing or search rank.

## Verification

- `npm test`: 8/8 pass.
- `npm run preview:build`: 10 project pages + index generated.
- `python scripts/validate_preview.py`: 11 HTML routes, 197 local references, 0 missing.
- Chromium in-memory static fixture: 320, 390, 768, 1440, 1920 px; no horizontal overflow or uncaught page exceptions; menu open and closed by same button; menu also visible above opened hero reveal; sticky work computed; skills control message triggered.
- Additional fixture: at 390/1440/2560, hero stays pinned after 35vh scroll, slider message appears legibly and three curtain panes cover/uncover.
- Case page `knowledgepulse` at 390: 0 marks initially, 3 after reading scroll; engineering layer opens, no overflow/errors.
- Visual screenshots in `docs/v35/` include hero, work, skills and route cover.

## Outstanding / must not claim done

- `npm install --offline` -> `ENOTCACHED` (Next.js and @types not installed). Thus `npm run build` **not verified**.
- Real navigation across origins/direct routes/history and actual page handoff **not verified** because Chromium's localhost/file URL navigation was blocked by administrator policy. CSS route-cover states were inspected in an in-memory fixture, not end-to-end routes.
- iOS/Android touch behavior, Safari/Firefox, Lighthouse and deployment verification are outstanding.
- The four archive case studies have title-only placeholder content from V3.4 reconstruction; restore details when original records are available.
- Confirm external project links, social account links, contact email and résumé before public release.
