# Personal Portfolio — “Precision in Motion” Redesign

## Goal
Replace the current Noir & Gold look with the supplied cinematic, iridescent design while preserving real projects, certifications, education, contact links, and the resume download. Use the existing `public/profile.jpg`; add no company logos and invent no facts, metrics, or links.

## What will change
- Rebuild the visual system around the near-black canvas, fine grid, restrained blue–violet–magenta–amber accent, Geist typography, and reusable CSS tokens. Use responsive bento layouts, generous spacing, and the existing profile photo.
- Reorder the page to **Hero → Journey → Work → Skills → Education & Certifications → Contact**, followed by a slim footer. The standalone About section becomes part of the Journey/Education content.
- Hero: use the exact status text **“Software Developer @ Micron · Hyderabad”**, kinetic name reveal, rotating role line, profile photo, resume and work links, social icons, and scroll cue. Add a lightweight memory-cell canvas and bandwidth line that pause off-screen and honor reduced-motion settings.
- Journey: title **“Learning how AI workloads meet memory”**; subtitle **“Software Developer (Contract) at Micron, via Dexian · July 2026 to present”**. Present the four supplied chapters as short prose, with desktop scroll-linked progress/cross-fades and simple stacked mobile cards. Place the existing internships and training in a collapsed “Show all” list below.
- Work: retain the existing projects and links in a filterable bento grid. Keep descriptions, stack tags, and outcome lines factual; show only links already present, and use non-clickable “Code coming soon” text when a code link is absent.
- Skills: regroup current skills into GenAI & Inference, ML & Deep Learning, Languages, Web, and Tools & Platforms; emphasize eight existing priority skills. Continue excluding Node.js, Express.js, and Angular from the Skills section.
- Education & Certifications: preserve the education facts, Credly badges, certificate images, and full-size certificate viewer in one section. Contact retains the existing email, GitHub, LinkedIn, and mailto form; the resume remains downloadable.
- Remove all other Micron mentions, including repeated experience copy and SEO metadata. Use generic wording elsewhere. No company logo imagery.

## Technical approach
- Keep the existing React, Vite, TypeScript, Tailwind, and Framer Motion stack; add no backend. Put all palette, gradient, and typography values in semantic global CSS tokens. Load the selected fonts with `display=swap` rather than CSS `@import`.
- Build the memory-cell canvas as a small isolated component with visibility and reduced-motion handling. Keep animations lightweight, code-split heavier visual pieces where useful, and lazy-load certificate imagery while preserving uncropped viewing.
- Update page title, description, Open Graph and Twitter metadata without Micron; create a 1200×630 share image from the existing portrait; add a generic Person JSON-LD record; refresh and validate the existing sitemap.
- Record the new page/component boundaries in the root `AGENTS.md` as required for structural changes.

## Done when
- The section order and supplied Journey title/subtitle match exactly; Micron appears exactly twice in site copy: the Hero status pill and Journey subtitle, and nowhere else in page text or metadata.
- Existing projects, certifications, education, contact links, and resume download remain available; no unsupported facts, metrics, links, or company logos are introduced.
- Mobile navigation scrolls to the selected section with a header offset, closes on link selection, Escape, and backdrop tap, locks body scroll while open, and has correct focus/ARIA behavior.
- At 360, 390, 430, and 768px widths there is no horizontal overflow or clipped text; controls remain reachable and animations work without hover.
- The canvas pauses off-screen; reduced-motion users get a static alternative; keyboard focus and contrast remain accessible.
- A regression test asserts exactly two rendered Micron mentions and no Micron mention in SEO metadata. Verify the page visually at desktop and mobile sizes and aim for Lighthouse mobile scores of 90+.
