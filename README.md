# DentStation Clinic — Pixel-Perfect Astro Clone

> **Production-ready, pixel-perfect clone of [DentStation (dentstation.elbedwehy.tech)](https://dentstation.elbedwehy.tech/)**
> Built with Astro, TypeScript, Tailwind CSS, and Islands Architecture.

## Reusable clinic demo

Run `npm run dev` and open `/demo-dn-0013/` for the Arabic preview or
`/demo-dn-0013/en/` for English. To add a clinic, add an entry with a unique
slug, contact details, branding, and both language profiles in
[`src/data/clinic-demos.ts`](src/data/clinic-demos.ts). DentStation and the
demos use [the same Astro template](src/components/ClinicLanding.astro).
Each demo builds an Arabic and English route with `noindex`. Add optional
sections when the clinic has supplied the corresponding content and assets.

---

## 📋 Table of Contents
1. [Architecture & Technology Detection Report](#-architecture--technology-detection-report)
2. [Asset Inventory & Replacement Report](#-asset-inventory--replacement-report)
3. [Project Structure](#-project-structure)
4. [Component Architecture](#-component-architecture)
5. [Key Features & Interactions](#-key-features--interactions)
6. [Getting Started & Local Development](#-getting-started--local-development)
7. [Building for Production](#-building-for-production)
8. [Deployment Instructions](#-deployment-instructions)
9. [Performance & SEO Benchmarks](#-performance--seo-benchmarks)

---

## 🔬 Architecture & Technology Detection Report

During reverse-engineering of the live website, the following architectural characteristics were detected and verified:

| Dimension | Detected Specification | Implementation in Clone |
| :--- | :--- | :--- |
| **Framework** | Astro (`data-astro-cid-*` scoping, Islands architecture) | **Astro 4.16+ (Static Output)** |
| **Build Tool** | Vite | Vite (bundled with Astro) |
| **Language** | TypeScript | TypeScript (strict config) |
| **Styling** | Custom scoped CSS + CSS Custom Properties + Utility tokens | CSS Variables + Scoped Component Styles + Tailwind CSS Integration |
| **Typography** | IBM Plex Sans Arabic (400, 600) & IBM Plex Sans (400, 600) | Local WOFF2 files preloaded and mapped with system-ui fallbacks |
| **Languages & Direction** | Arabic (RTL, default at `/`) & English (LTR at `/en/`) | Astro i18n routing (`/` and `/en/`) with automatic `dir` and typography adjustments |
| **Hydration Strategy** | Zero-framework partial hydration (Pure Islands) | 3 vanilla JS modules (`base.js`, `reels.js`, `before-after.js`) loaded only where needed |
| **Media Player** | Native HTML5 `<dialog>` modal with `<video controls>` | `<dialog class="reel">` with `.mp4` & `.webm` formats, focus trap, and Instagram fallback |
| **Slider / Comparison** | Native input range + CSS `clip-path` + custom properties | Interactive Before/After slider with touch pan support and tabbed case switching |
| **Animations** | CSS `@keyframes`, scroll-driven view timelines, reduced-motion queries | 100% matched animation easing, delays, and `@media (prefers-reduced-motion)` fallbacks |
| **SEO & Meta** | OpenGraph, Twitter Cards, Canonical, Alternate hreflang, JSON-LD Schema | Full Schema.org `@graph` (`Dentist`, `Person`, `WebSite`, `WebPage`, `FAQPage`), sitemaps, `llms.txt` |

---

## 🎨 Design Tokens & Palette

```css
:root {
  /* Brand Blues */
  --c-blue-500: #1b75e1;
  --c-blue-700: #1567c9;
  --c-blue-900: #0f4fa8;
  --c-sky-400:  #3987e8;
  --c-sky-100:  #c1d9f8;
  --c-sky-50:   #eef4fc;

  /* Surfaces & Neutrals */
  --c-page:     #e6ecf4;
  --c-navy-900: #0b2240;
  --c-navy-700: #15355f;
  --c-muted:    #5b6b82;
  --c-line:     #d6dfeb;
  --c-white:    #ffffff;
  --c-yellow:   #f2cc3d;

  /* Gradients */
  --g-brand: linear-gradient(135deg, #3987e8 0%, #1b75e1 45%, #0f4fa8 100%);
  --g-night: linear-gradient(160deg, #15355f 0%, #0f4fa8 100%);

  /* Border Radii */
  --r-sheet: clamp(20px, 2.5vw, 36px);
  --r-media: clamp(18px, 2vw, 28px);
  --r-card: 20px;
  --r-pill: 999px;
}
```

---

## 📦 Asset Inventory & Replacement Report

**Replacement Status:** `0% replaced, 100% original preserved`.
Every single asset was discovered, downloaded directly from the target domain, and stored locally for offline, blazing-fast builds.

| Category | Count | Files Preserved |
| :--- | :---: | :--- |
| **Fonts** | 6 | `plex-arabic-400-arabic.woff2`, `plex-arabic-600-arabic.woff2`, `plex-arabic-400-latin.woff2`, `plex-arabic-600-latin.woff2`, `plex-sans-400-latin.woff2`, `plex-sans-600-latin.woff2` |
| **Brand Assets** | 6 | `logo.png`, `logo.webp`, `signature.webp`, `signature-doctor.webp`, `signature-white.webp`, `doctor.jpg`, `favicon.svg` |
| **Open Graph** | 2 | `og/ar.png`, `og/en.png` |
| **Reels Videos** | 8 | 4 reel videos in both `.mp4` and `.webm` formats (`DfAnSQzorMP`, `Db6fyt6FLbt`, `DeSGoJoCIKQ`, `DVrbSxRje0v`) |
| **Reels Posters** | 4 | High-resolution WebP posters for each video |
| **Services Images** | 7 | 7 clinic procedure photos (`01-implants` through `07-checkup`) |
| **Before / After** | 12 | 4 cases × (Before + After + Tab Thumbnail) |
| **Partner Logos** | 8 | valU, Souhoola, Forsa, seven, Contact, halan, Aman, Aman Mono |
| **Discovery Docs** | 4 | `robots.txt`, `llms.txt`, `sitemap-index.xml`, `sitemap-0.xml` |

---

## 📁 Project Structure

```
├── public/
│   ├── brand/               # Clinic logos and doctor portraits
│   ├── fonts/               # IBM Plex Sans WOFF2 font files
│   ├── images/
│   │   ├── before-after/    # Clinical case comparison images
│   │   ├── partners/        # Installment provider logos
│   │   ├── reels/           # Video reel posters
│   │   └── services/        # Clinic service illustrations
│   ├── og/                  # Social preview cards (AR & EN)
│   ├── video/reels/         # MP4 and WebM video files for modal
│   ├── favicon.svg          # Clinic vector favicon
│   ├── llms.txt             # AI/LLM structured summary
│   ├── robots.txt           # Search crawler instructions
│   ├── sitemap-index.xml    # XML sitemap index
│   └── sitemap-0.xml        # XML sitemap route entries
├── src/
│   ├── components/
│   │   ├── BeforeAfter.astro    # Interactive split comparison slider
│   │   ├── Button.astro         # Standardized button component
│   │   ├── Doctor.astro         # Doctor biography and facts
│   │   ├── FAQ.astro            # Collapsible accordion FAQ
│   │   ├── Footer.astro         # Site footer with social and links
│   │   ├── Header.astro         # Sticky header with navigation lockup
│   │   ├── Hero.astro           # Hero section with animated titles
│   │   ├── Installments.astro   # Financing steps and partner logos
│   │   ├── Partners.astro       # Infinite scrolling partner marquee
│   │   ├── Reels.astro          # Video reels rail and modal dialog
│   │   ├── SectionLabel.astro   # Section counter pill (e.g., "(01)")
│   │   ├── Services.astro       # Interactive services list & sticky preview
│   │   ├── StickyBooking.astro  # Mobile sticky booking action bar
│   │   └── Visit.astro          # Location, clinic hours, contact & map
│   ├── data/
│   │   ├── content.ts       # Type-safe dictionaries for Arabic & English
│   │   └── schema.ts        # Comprehensive Schema.org JSON-LD graph
│   ├── layouts/
│   │   └── BaseLayout.astro # Base HTML shell with SEO and preloading
│   ├── pages/
│   │   ├── en/
│   │   │   └── index.astro  # English page (/en/)
│   │   └── index.astro      # Arabic page (/)
│   ├── scripts/
│   │   ├── base.js          # IntersectionObserver reveals & sticky bar logic
│   │   ├── before-after.js  # Slider input calculation & case tab switching
│   │   └── reels.js         # Native dialog player & Instagram link fallback
│   └── styles/
│       └── global.css       # Design tokens, keyframes, and utilities
├── astro.config.mjs         # Astro configuration with i18n & Tailwind
├── package.json             # NPM dependencies and scripts
├── tailwind.config.mjs      # Tailwind theme extensions
└── tsconfig.json            # Strict TypeScript configuration
```

---

## 🧩 Component Architecture

Every logical section has been engineered as an independent, modular Astro component:

1. **`Header.astro`**: Responsive navigation bar with brand lockup, section jump links, language switcher with hash preservation, and direct WhatsApp booking button.
2. **`Hero.astro`**: Hero header with stepped staggered text animations, doctor portrait cutout with optical mask, floating installments status pill, and doctor credential badge.
3. **`Partners.astro`**: Infinite horizontal marquee displaying installment partners with optical scaling and hover-pause capability.
4. **`Doctor.astro`**: Fluid statement with word-by-word reveal timeline, handwritten vector signature reveal, and 3 key clinic pillars.
5. **`Reels.astro`**: Horizontal snap-scrolling reel carousel with video cards, duration badge, Instagram links, and an accessible native `<dialog>` video modal with focus trap.
6. **`Services.astro`**: Native `<details>` accordion syncing active selection to a sticky desktop visual panel (`data-services-panel`).
7. **`Installments.astro`**: 3-step financing guide in a gradient brand card with animated highlight ring and monochrome partner logos.
8. **`BeforeAfter.astro`**: Interactive 50/50 dual-image comparison slider using CSS variable `--pos` with touch dragging and tabbed case selection.
9. **`FAQ.astro`**: Accessible `<details>` items answering patients' most common dental questions.
10. **`Visit.astro`**: Night-gradient clinic panel containing address, multi-line phone numbers, provisional hours, landmarks, and Google Maps deep link.
11. **`Footer.astro`**: Complete footer containing site navigation, social channels, copyright, trademarks, language toggle, and back-to-top button.
12. **`StickyBooking.astro`**: Mobile floating navigation bar with direct WhatsApp and Call buttons that smartly hides when the Hero or Visit sections are in view.

---

## 🚀 Getting Started & Local Development

### Prerequisites
- Node.js `18.17.1` or higher (recommended: Node.js 20 or 24)
- NPM, PNPM, or Yarn

### Installation
```bash
# Clone the repository
git clone <repo-url>
cd "Dental Clinic"

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:4321/` to view the Arabic version, or `http://localhost:4321/en/` for the English version.

---

## 🏗 Building for Production

```bash
# Build the static site
npm run build

# Preview the built site locally
npm run preview
```

The output will be generated in the `dist/` directory, ready to be hosted on any static site hosting provider (Cloudflare Pages, Vercel, Netlify, GitHub Pages, or AWS S3/CloudFront).

---

## 🌐 Deployment Instructions

### Option 1: Hostinger (Ready-to-Upload ZIP)
A pre-configured, production-optimized ZIP archive is generated in the project root:
- **Archive**: `hostinger-deploy.zip`
- **Configuration**: Includes custom `.htaccess` configured for LiteSpeed/Apache with MIME types (`woff2`, `webp`, `webm`, `mp4`), 1-year browser caching, Gzip compression, HTTPS enforcement, and clean `/en/` route handling.
- **Steps**:
  1. Open [Hostinger hPanel](https://hpanel.hostinger.com) → **Websites** → **Manage** → **File Manager**.
  2. Navigate into `public_html/`.
  3. Upload `hostinger-deploy.zip` and click **Extract** directly into `public_html/`.
  4. Your website is live immediately! See [HOSTINGER_DEPLOYMENT.md](file:///e:/Dental%20Clinic/HOSTINGER_DEPLOYMENT.md) for full details.

### Option 2: Cloudflare Pages
1. Push code to GitHub/GitLab.
2. Connect your repository in the Cloudflare Pages dashboard.
3. Build Settings:
   - **Framework Preset**: `Astro`
   - **Build Command**: `npm run build`
   - **Build Output Directory**: `dist`
4. Click **Save and Deploy**.

### Option 2: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` from the root directory.
3. Vercel automatically detects Astro and outputs static files.

### Option 3: Netlify
1. Build command: `npm run build`
2. Publish directory: `dist`

---

## ⚡ Performance & Accessibility Highlights

- **Static HTML Output**: 0kB client-side framework overhead (No React/Vue runtime).
- **Core Web Vitals**:
  - **LCP (Largest Contentful Paint)**: Hero image cut-out preloaded in `<head>` via `<link rel="preload">`.
  - **FID / INP**: Non-blocking client scripts using native browser APIs (`IntersectionObserver`, `dialog`, `<input type="range">`).
  - **CLS (Cumulative Layout Shift)**: Explicit image dimensions (`width` & `height`), `aspect-ratio` containers, and tabular numerals.
- **Accessibility (a11y)**:
  - Skip to content link (`#main`).
  - Strict semantic HTML hierarchy (`h1` -> `h2` -> `h3`).
  - Proper ARIA attributes (`aria-label`, `aria-hidden`, `role="tablist"`, `aria-selected`).
  - Dialog modal keyboard trapping (Tab / Shift+Tab) and Escape key listening.
  - High contrast color ratios adhering to WCAG 2.1 AA.
