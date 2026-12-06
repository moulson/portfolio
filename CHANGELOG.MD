# Changelog

All notable changes to this project are documented in this file.

## [2.3.0] — 2026-12-06

### Changed

- Visual direction is Crisp Cobalt: white pages, ink text, and one accent, `#2a44e6`. Gold is gone from the interface, the favicon, the touch icon, and the share image.
- Geist and Geist Mono are self-hosted. The serif is removed. The homepage headline is type-led, up to 92px, with a faint grid behind the hero only.
- Section labels are numbered in mono. The case study is stacked, with the full Crimson Cresties screenshot and a URL bar. The featured price card is solid ink. Radius and shadow use one system.
- The CV and the 404 page use the same tokens. The DM portrait tile is not rendered; the portrait hook stays in the markup.

## [2.2.0] — 2026-12-05

### Fixed

- Mobile navigation now opens as an opaque panel. The header blur no longer traps the fixed menu.
- Gold fills use ink text, and gold text on cream uses a darker gold that meets WCAG AA.
- Tap targets for card links, footer links, the menu button, and the modal close control are at least 44px.
- Services and pricing stay one column below 900px, so a card is no longer left on its own row.
- Removed the forced line break in the hero headline.
- Closed the broken list item in the e-commerce package.
- The case-study modal keeps the rest of the page inert, traps focus, and returns focus to the button that opened it.
- Email and phone links open immediately. The highlight no longer delays them.
- Sections stay visible when JavaScript is off.
- Focus rings use one outline across the site.

### Added

- "Get a quote" in the mobile menu.
- Hero eyebrow and a trust row with facts already on the site.
- Featured Crimson Cresties case study, with a screenshot of the live site.
- A hidden client-quote block, ready for real wording.
- Package lines for who each tier is for, and a price slot that stays hidden until a figure is filled in.
- "What happens next" in the contact section, and a telephone link with the +44 country code.
- Canonical URL, share image, Twitter card, theme colour, favicon, Apple touch icon, sitemap, JSON-LD, and a branded 404 page.
- Portrait markup that swaps in a photo with one line, once the file exists.

### Changed

- The e-commerce badge describes the package ("Best for online shops") instead of calling it popular.
- Package buttons name the conversation: Ask about Starter, Discuss an online shop, Book a free call.
- CV measure is narrowed to 46rem, with 16px body text.
- Hover lift remains on the case study only. Service, pricing, and profile cards no longer pretend to be links.

### Removed

- Tracked `.DS_Store`, `.vscode/last.sql`, and the duplicate `docs/CNAME` (Pages publishes the repository root, where `CNAME` stays).
- The unused cropped project thumbnail.

## [2.1.0] — 2026-06-27

### Added

- Scroll-reveal animations for hero, sections, and cards.
- CTA target highlighting — contact buttons draw attention to email and phone; other links highlight their destination.
- Modal fade and scale transitions on open/close.
- Header shadow on scroll, refined hover states, and nav underline transitions.
- `prefers-reduced-motion` support throughout.

## [2.0.3] — 2026-06-27

### Fixed

- Crimson Cresties "See more" modal now opens reliably via delegated click handling and class-based visibility.
- Case study action buttons styled consistently and spaced to opposite sides of the card.

## [2.0.2] — 2026-06-27

### Added

- Crimson Cresties case study modal with detailed feature breakdown, led by MorphMarket synchronisation.

## [2.0.1] — 2026-06-27

### Changed

- Removed CV links from the business site; CV remains available at `/cv.html` via direct URL only.
- Removed the Harrogate location from the hero and meta description.
- Removed HG1M and Empirna from case studies (sites no longer live); Crimson Cresties remains.

## [2.0.0] — 2026-06-27

### Added

- Complete site redesign with a cohesive visual system (cream/navy/gold palette, DM Sans + Source Serif 4 typography).
- Shared asset structure: `/assets/css/site.css`, `/assets/js/site.js`, `/assets/favicon.svg`.
- Mobile-responsive navigation with accessible hamburger menu.
- SEO meta descriptions and Open Graph tags on the homepage.
- Cross-linking between the business site (`index.html`) and CV (`cv.html`).
- LinkedIn contact link on the homepage.
- Branded project cards for case studies (no external image dependencies).
- Print-friendly styles on the CV page.

### Changed

- Replaced broken `/path/to/*.jpg` image placeholders with CSS-based profile and project thumbnails.
- Replaced unreliable mailto form with direct email, phone, and LinkedIn contact methods.
- Fixed CV email link (`dan@danmoulson.com` throughout).
- Updated copyright year to 2026.
- Removed Tailwind CDN dependency in favour of a single maintained stylesheet.

### Removed

- Tailwind CSS browser runtime CDN script tags.
