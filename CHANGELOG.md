# Change Log

## [v4.0.0]

**Astro 7 + Solid 2.0 Architecture Migration**

- Migrated static site generation from Vike + Solid 1.9 to **Astro 7** (`astro@7.4`) with **`@astrojs/solid-js@8`** and **Solid 2.0** (`solid-js@2.0`, `@solidjs/web@2.0`).
- Converted site chrome (`BaseLayout`, `Head`, `Toolbar`, `Menu`, `Footer`) and static pages (`/about`, `azizi-life`, `mobility-study`, `typing-practice`, `synaesthesify`) to zero-framework-JS `.astro` components, laying the groundwork for future Markdown/MDX case studies and blog posts.
- Preserved interactive Home scroll borders and the Visual Intelligence WebGPU/WebGL2 Web Worker experience as hydrated Solid 2.0 islands (`client:load`).
- Adopted Astro defaults (`dist/` output directory and `@astrojs/sitemap` generating `sitemap-index.xml`), bumped Service Worker cache (`dwc-v4.0.0`) for `/_astro/*` immutable bundles, and added `astro check`, `eslint-plugin-astro`, and `prettier-plugin-astro` to CI.

## [v3.2.0]

**Tooling, Media, WebGPU Stability & Comprehensive Test Suite**

- Upgraded build & lint toolchain (`vite` 8, `vike` 0.4.270, `vitest` 5, `eslint` 10, `stylelint` 18, `sass` 1.108, `sharp` 0.35), enforced strict TypeScript and `no-explicit-any`, and added automated GitHub Actions PR CI.
- Overhauled SEO, accessibility, and styling: fixed meta descriptions, canonical/`og:*`/Twitter tags, GA Consent Mode v2 ordering, `Person`/`WebSite` JSON-LD, replaced deprecated RFS Sass with native CSS `clamp()`, achieved 100% WCAG 2.1 AA contrast, and added `prefers-reduced-motion` support.
- Optimized media delivery: refactored `<Picture>` to width-descriptor `srcset` + portrait art direction (cutting HTML size by 53–64%), added lazy `IntersectionObserver` `<Video>`, and re-encoded Azizi Life's showcase video from 28.3 MB to 4.96 MB.
- Hardened Visual Intelligence WebGPU/WebGL2 engine: fixed WebGPU `[0, 1]` depth projection, batched compute + instanced quad rendering into a single command buffer, paused off-screen/hidden loops, prevented resize-induced `OffscreenCanvas` device loss via debounced in-rAF backing resizes + `ctx.unconfigure()`, and added automatic two-tier WebGPU recovery with WebGL2 fallback.
- Upgraded Service Worker (`dwc-v3.2.0`) with Cache-First `/assets/*`, AVIF support, HTTP 206 guard, and safe offline fallback.
- Expanded test suite from 21 to 108 automated checks: unit/worker/Service Worker tests with v8 coverage, SolidJS DOM component tests, post-build HTML/SEO/no-leak verification, and Playwright E2E + WCAG 2.1 AA + 16 deterministic visual regression screenshot baselines.

## [v3.1.0]

**WebGPU Integration & Architecture Overhaul**

- Migrated 3D rendering to an isolated Web Worker (via `OffscreenCanvas`) to completely decouple the engine from UI components.
- Introduced a new abstract `IEngine` interface and implemented a high-performance **WebGPU** point cloud rendering engine.
- Implemented GPU-accelerated vertex interpolation using Transform Feedback (WebGL2) and Compute Shaders (WebGPU) to eliminate CPU-side bottlenecks.
- Comprehensive codebase refactoring, including strict TypeScript enforcement, ESLint configuration fixes, and detailed TSDoc implementation.

## [v3.0.1]

**Visual Intelligence Engine & Performance Optimization**

- Eliminated 11MB `vi-data.json` by using synchronous runtime seeded PRNG generation
- Added AVIF image variants across the site for massive image size savings (~50%)
- Migrated Typekit to self-hosted Google Fonts (drastically reducing FOIT/FOUT and third-party JS)
- Pre-allocated animation buffers to eliminate Garbage Collection pressure in visual engine
- Added lightweight Service Worker layer for offline/PWA capabilities
- Fixed various mobile layout bugs (scrolling specificity thresholds)

## [v3.0.0]

**Remove Three.js dependency**

- Removed Three.js dependency and use custom WebGL2 implementation

## [v2.1.1]

**Minor design tweak**

- Better underline style for links.

## [v2.1.0]

**Pre-rendered website**

- Full static-site generation using vike-solid plugin
  - Still experimental with some lacking support such as sitemap generation

## [v2.0.0]

**Major revamp of the styles**

- Rewrote all the styles from scratch, mainly to remove Bootstrap dependency

## [v2.0.0-rc.3]

**Workflow updates**

- Set up workflow to automatically build and deploy the website

## [v2.0.0-rc.2]

**Minor updates**

- Add SEO and ARIA labels
- Update highlight colouring
- Attempt to fix WebGL2 flickering issue on iOS devices

## [v2.0.0-rc.1]

**Major revamp of the website**

- Rewrote everything in TypeScript (finally!)
- Migrated from React to SolidJS
- Multi-page application for better optimisation
- Use CSS variables for easier and richer templating (WIP)
- Various UX and design improvements
- Various under-the-hood optimisations
