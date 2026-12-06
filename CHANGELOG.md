# Change Log

## [v5.0.0]

**Zero-Framework Architecture, Native CSS Design System, Astro 7 SHA-256 CSP &
WebGPU Engine Polish**

- **Zero-Framework Endgame**: Removed SolidJS (`solid-js`, `@astrojs/solid-js`,
  `classnames`) completely; migrated the Visual Intelligence 3D host and stage
  observer to a zero-dependency vanilla TypeScript
  `VisualIntelligenceController` with stateless viewport-midpoint stage
  resolution, `bfcache` `<canvas>` suspend/resume, Speculation Rules
  `document.prerendering` deferral, and background-tab `pendingIntroZoom`
  handling.
- **100% Native CSS Design System**: Migrated every stylesheet from SCSS to
  modern native CSS (`tokens.css`, `theme.css`, and order-independent
  `primitives.module.css`), dropped `sass`, `stylelint-scss`, `postcss`,
  `autoprefixer`, and legacy `browserslist` in favor of Vite 8's built-in
  LightningCSS, and added a unit-tested breakpoint guard (`css-tokens.test.ts`).
- **Astro 7 Native SHA-256 CSP**: Enabled strict Content Security Policy
  (`security.csp`) with build-time SHA-256 hashing for all inline styles and
  scripts, removed static inline `style="..."` attributes, scoped Shiki syntax
  attributes exclusively to blog articles, and added automated build &
  Playwright `securitypolicyviolation` checks asserting zero violations on every
  route.
- **Critical-Path, Media & 3D Hot-Path Optimization**: Inlined page stylesheets,
  preloaded critical latin WOFF2 fonts (variable Quicksand + Libre Caslon Text),
  optimized WebGPU/WebGL2 render & compute loops (zero per-frame heap
  allocations, single command buffer, overlapping CPU point generation with
  WebGPU adapter IPC), trimmed SVGs/public assets, deferred GA4 `gtag/js` until
  after prerendering activation + idle, and upgraded Service Worker
  (`dwc-v5.0.0`) with Navigation Preload and `{ ignoreSearch: true }` offline
  HTML fallback.
- **Accessibility, SEO & CI Hardening**: Achieved zero severe WCAG 2.1 AA
  violations with expanded WCAG 2.2 SC 2.5.8 touch targets (`>= 24×24px`), dark
  `theme-color` browser chrome for dark case studies, upgraded `BlogPosting`
  JSON-LD, expanded visual regression coverage to **55 deterministic snapshots**
  across 5 breakpoints (`390px`, `768px`, `1024px`, `1280px`, `1440px`), and
  hardened `.github/workflows/deploy.yml` & `ci.yml`.
- **Developer & Agent Documentation**: Added pseudo-code-level documentation
  across the 3D engine, worker, controller, `<Head>`, observers, and CSS
  architecture, introduced `AGENTS.md`, and revamped both the developer and
  public-facing READMEs.

## [v4.1.0]

**Sharp Image Pipeline, MDX Content Collections, Blog Foundation & Home SSR
Trim**

- Replaced 653 manually pre-generated image variants, 37 `.ts` image export
  modules, and 2 image scripts with 40 source JPGs optimized at build time via
  Astro's Sharp pipeline (`astro:assets` AVIF/WebP/JPEG responsive `srcset`s +
  `node_modules/.astro` CI caching), shrinking tracked Git image storage by 73%
  and deployed `dist/` output by 26%.
- Migrated all 4 static portfolio case studies (`synaesthesify`, `azizi-life`,
  `mobility-study`, `typing-practice`) to Astro 7 MDX Content Collections
  (`src/content.config.ts` + `@astrojs/mdx` + Shiki syntax highlighting) with
  zero-boilerplate Markdown authoring, shared `MdxContent`/`MdxImage`/`MdxLink`
  primitives, and pixel-verified layout parity.
- Added the MDX `/blog` foundation (`src/content/blog/`, `/blog`,
  `/blog/[slug]`, `BlogPosting` JSON-LD, reading time, and `draft: true`
  workflow) with automatic navigation and sitemap visibility once the first post
  is published.
- Converted the Home (`/`) page to pure Astro SSR with lightweight vanilla
  scroll/theme observers and lazy `client:visible` hydration for the Visual
  Intelligence 3D cover (eliminating ~98 KB of eager above-the-fold JS), added
  an editorial `404.astro` page, restored the Visual Intelligence loading
  spinner to the bottom-right corner, and disabled Service Worker registration
  in dev mode.
- Expanded automated test coverage to 151 checks: CSS-module propagation &
  nested-`:has()` validity build guards, full adjacent-combination
  computed-spacing assertions, and 36 deterministic desktop + mobile visual
  regression baselines at `maxDiffPixelRatio: 0.001`.

## [v4.0.0]

**Astro 7 + Solid 2.0 Architecture Migration**

- Migrated static site generation from Vike + Solid 1.9 to **Astro 7**
  (`astro@7.4`) with **`@astrojs/solid-js@8`** and **Solid 2.0**
  (`solid-js@2.0`, `@solidjs/web@2.0`).
- Converted site chrome (`BaseLayout`, `Head`, `Toolbar`, `Menu`, `Footer`) and
  static pages (`/about`, `azizi-life`, `mobility-study`, `typing-practice`,
  `synaesthesify`) to zero-framework-JS `.astro` components, laying the
  groundwork for future Markdown/MDX case studies and blog posts.
- Preserved interactive Home scroll borders and the Visual Intelligence
  WebGPU/WebGL2 Web Worker experience as hydrated Solid 2.0 islands
  (`client:load`).
- Adopted Astro defaults (`dist/` output directory and `@astrojs/sitemap`
  generating `sitemap-index.xml`), bumped Service Worker cache (`dwc-v4.0.0`)
  for `/_astro/*` immutable bundles, and added `astro check`,
  `eslint-plugin-astro`, and `prettier-plugin-astro` to CI.

## [v3.2.0]

**Tooling, Media, WebGPU Stability & Comprehensive Test Suite**

- Upgraded build & lint toolchain (`vite` 8, `vike` 0.4.270, `vitest` 5,
  `eslint` 10, `stylelint` 18, `sass` 1.108, `sharp` 0.35), enforced strict
  TypeScript and `no-explicit-any`, and added automated GitHub Actions PR CI.
- Overhauled SEO, accessibility, and styling: fixed meta descriptions,
  canonical/`og:*`/Twitter tags, GA Consent Mode v2 ordering, `Person`/`WebSite`
  JSON-LD, replaced deprecated RFS Sass with native CSS `clamp()`, achieved 100%
  WCAG 2.1 AA contrast, and added `prefers-reduced-motion` support.
- Optimized media delivery: refactored `<Picture>` to width-descriptor
  `srcset` + portrait art direction (cutting HTML size by 53–64%), added lazy
  `IntersectionObserver` `<Video>`, and re-encoded Azizi Life's showcase video
  from 28.3 MB to 4.96 MB.
- Hardened Visual Intelligence WebGPU/WebGL2 engine: fixed WebGPU `[0, 1]` depth
  projection, batched compute + instanced quad rendering into a single command
  buffer, paused off-screen/hidden loops, prevented resize-induced
  `OffscreenCanvas` device loss via debounced in-rAF backing resizes +
  `ctx.unconfigure()`, and added automatic two-tier WebGPU recovery with WebGL2
  fallback.
- Upgraded Service Worker (`dwc-v3.2.0`) with Cache-First `/assets/*`, AVIF
  support, HTTP 206 guard, and safe offline fallback.
- Expanded test suite from 21 to 108 automated checks: unit/worker/Service
  Worker tests with v8 coverage, SolidJS DOM component tests, post-build
  HTML/SEO/no-leak verification, and Playwright E2E + WCAG 2.1 AA + 16
  deterministic visual regression screenshot baselines.

## [v3.1.0]

**WebGPU Integration & Architecture Overhaul**

- Migrated 3D rendering to an isolated Web Worker (via `OffscreenCanvas`) to
  completely decouple the engine from UI components.
- Introduced a new abstract `IEngine` interface and implemented a
  high-performance **WebGPU** point cloud rendering engine.
- Implemented GPU-accelerated vertex interpolation using Transform Feedback
  (WebGL2) and Compute Shaders (WebGPU) to eliminate CPU-side bottlenecks.
- Comprehensive codebase refactoring, including strict TypeScript enforcement,
  ESLint configuration fixes, and detailed TSDoc implementation.

## [v3.0.1]

**Visual Intelligence Engine & Performance Optimization**

- Eliminated 11MB `vi-data.json` by using synchronous runtime seeded PRNG
  generation
- Added AVIF image variants across the site for massive image size savings
  (~50%)
- Migrated Typekit to self-hosted Google Fonts (drastically reducing FOIT/FOUT
  and third-party JS)
- Pre-allocated animation buffers to eliminate Garbage Collection pressure in
  visual engine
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
