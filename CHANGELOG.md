# Changelog

All notable changes to this project are documented in this file.

## [1.0.8] - 2026-12-25

### Changed

- The 404 page no longer opens the home page by itself after three seconds, which left too little time to read it (WCAG 2.2.1). The **Go back now** button stays.

## [1.0.7] - 2026-12-25

### Security

- The OrcaSlicer logo links to `www.orcaslicer.com`, the only official site of the project. The old link led to an unaffiliated site that offers downloads.

### Changed

- The page and `llms.txt` match version 3.6.0 of the API: PLY files are listed, auto orientation is described by what it really optimizes (overhangs and print height), and `llms.txt` says that OrcaSlicer is FDM only, that a ZIP holds one model, and in which unit a file is read.

### Fixed

- The feature cards no longer run out of view after they were swiped or scrolled; they stop moving instead, also when that happens while the page still loads.
- The welcome screen leaves at the first key press, so the keyboard focus no longer hides behind it.
- Browsers keep `favicon.ico` for a day instead of a year, so a new icon can reach returning visitors.
- An error in the page is logged once instead of twice.

## [1.0.6] - 2026-12-25

### Security

- Every response carries a Content Security Policy, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy`; other sites can no longer frame the page or load scripts into it.
- The image optimizer only resizes the images the site uses, and up to 1080px.
- The `global-error` page no longer shows the internal error message.

### Added

- Unit tests (`npm test`) and Playwright tests (`npm run test:e2e`), and a `npm run typecheck` script.

### Changed

- Visitors download 11% less JavaScript: the image and link code of Next.js no longer reaches the browser.
- The logo source is 0.2 MB instead of 2.3 MB, and the header uses a small file made for its size.
- The home page is split into components, and the 404, `error` and `global-error` pages share one layout.
- `next-env.d.ts` is no longer tracked, because Next.js generates it.

### Fixed

- The welcome screen no longer stays on the page forever in development.

## [1.0.5] - 2026-12-23

### Fixed

- The page names the PrusaSlicer version the API really runs (2.8.1), and no longer lists "latest" versions that go out of date.

## [1.0.4] - 2026-12-23

### Added

- 1200x630 share image (`app/opengraph-image.png`) in place of the 256px logo, and a home screen icon for iOS.
- `llms.txt` with a plain-text summary of the API for AI search engines.

### Changed

- The feature cards can be swiped or scrolled with the arrow keys, and stop moving while they are focused.
- The site images are served from hashed URLs, so browsers can cache them permanently.
- Updated Next.js to 16.5.3 and TypeScript to 7.1.2.

### Fixed

- Phones: headings use the full width, the site name no longer breaks into four lines, the OrcaSlicer logo is no longer cut off, and the welcome text keeps a margin.
- The 404 and `global-error` pages have their own titles, and the 404 page no longer sends contradicting `robots` tags or the home page's canonical URL.
- With reduced motion enabled, the welcome screen is skipped and every feature card can be reached.
- `favicon.ico` is a real multi-size icon file instead of a renamed PNG.

## [1.0.3] - 2026-11-09

### Removed

- Removed the **Buy me a coffee** sponsor button from the home page header; the header now shows only the **Documentation** action.
- Removed the now-unused `sponsorUrl` constant from `app/config/links.ts` and the `coffee` variant from the shared `Button` component.

## [1.0.2] - 2026-05-14

### Removed

- Removed all website claims for non-model source-file workflows and related import formats that are outside the supported slicing scope.

### Scope Clarification

- Reworded public product copy, SEO metadata, and feature-card descriptions around direct 3D, CAD, and ZIP-backed slicing workflows only.
- Clarified the scope because the project should only advertise workflows it intends to maintain; this keeps user expectations aligned with the supported slicer API surface.

## [1.0.1] - 2026-03-12

### Added

- Header sponsor action with Buy Me a Coffee support option.
- Shared link constants in `app/config/links.ts` for documentation and sponsor URLs.
- Logical home module folders: `app/home/feature-cards.ts` and `app/home/page-entry-loader.tsx`.

### Changed

- Header primary CTA text from **Explore API** to **Documentation** with GitHub icon.
- 404 and error pages (`not-found`, `error`, `global-error`) GitHub CTA text updated to **Documentation** without design changes.

## [1.0.0] - 2026-02-22

### Initial Release

- Initial production-ready Next.js website for the 3D Printer Slicer API.
- Hero, capabilities marquee, and supported slicing engines sections.
- Branded `404`, `error`, and `global-error` pages.
- SEO metadata and structured data (JSON-LD) integration.
