# Da-Woon Chung

Personal portfolio and technical notes of **Da-Woon Chung** — Software Engineer
at Google DeepMind.

👉 **Live site**: **[dawoonchung.com](https://dawoonchung.com)**

---

## About This Repository

This repository hosts the pre-rendered static build deployed via GitHub Pages
for [dawoonchung.com](https://dawoonchung.com).

### Engineering Highlights

- **Zero-Framework Static Architecture**: Built with **Astro 7**, shipping pure
  semantic HTML, inlined CSS, and minimal vanilla TypeScript — no client-side UI
  framework runtime.
- **Custom WebGPU & WebGL2 3D Engine**: Powers the _Visual Intelligence_
  interactive point-cloud showcase off the main thread in a Web Worker
  (`OffscreenCanvas`), using WebGPU compute shaders + instanced SDF quads with
  automatic WebGL2 Transform Feedback fallback.
- **Native CSS Design System**: Modern CSS Nesting, fluid `clamp()` typography,
  custom-property theming, and Vite LightningCSS without Sass or PostCSS.
- **Optimized Media Delivery**: Build-time Sharp pipeline serving responsive
  AVIF, WebP, and JPEG `srcset`s with art-directed portrait crops and lazy media
  loading.
- **Security, Accessibility & Offline Support**: Strict SHA-256 Content Security
  Policy, WCAG 2.1 AA compliance, `prefers-reduced-motion` support,
  privacy-first cookieless analytics, Speculation Rules prerendering, and a
  lightweight Service Worker.

---

## Release History

See **[`CHANGELOG.md`](./CHANGELOG.md)** for the full evolution of the site from
`v2.0.0` to the latest release.
