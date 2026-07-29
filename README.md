# Sulehri Endeavours - Portfolio Website

A high-performance, responsive portfolio website for **Nadeem Sulehri** (CEO & Founder of Sulehri Endeavours). Built with clean, semantic HTML5, modern CSS, and vanilla JavaScript, optimized for fast loading and visual appeal.

## Deployment on Vercel

This project is fully configured and optimized to be deployed **exactly for Vercel**.

### Key Configurations Done
- **`vercel.json`**: Configured with professional static site features:
  - `cleanUrls: true` to serve pages without `.html` extensions.
  - `trailingSlash: false` to redirect and standardize URL structures.
  - Custom cache-control headers for static assets (`/assets/*`, `style.css`, and `script.js`) with `public, max-age=31536000, immutable` to ensure ultra-fast load times on Vercel's global Edge Network.

### How to Deploy

#### Option 1: Automatic Git Integration (Recommended)
1. Push this repository to your GitHub account (on the `arena/019f9ad8-portfolio` or `main` branch).
2. Go to the [Vercel Dashboard](https://vercel.com/dashboard) and click **Add New** > **Project**.
3. Import this repository.
4. Vercel will automatically detect that it's a static site. No build command or install command is needed.
5. Click **Deploy**. Vercel will build and host your portfolio at a production-ready `.vercel.app` URL with SSL, custom domain support, and lightning-fast global CDN delivery.

#### Option 2: Deploy using Vercel CLI
If you have the [Vercel CLI](https://vercel.com/download) installed locally:
1. Run the following command in the project root:
   ```bash
   vercel
   ```
2. Follow the prompts to log in, link the project, and deploy.
3. For a production deployment, run:
   ```bash
   vercel --prod
   ```

## Project Features
- **Modern & Responsive Design:** Sleek layout with fully responsive styling optimized for mobile, tablet, and desktop devices.
- **Intro Splash Video:** Custom brand introduction video with skip controls and fallback mechanisms.
- **Animated Top Progress Bar:** Visual indicator showing reading progress on scroll.
- **Scroll Animations & Interactive UI:** Built using standard intersection observers and animations.

## SEO

The site is fully optimized for search engines and social sharing. **No visual design, layout, copy, or behaviour was changed** — all SEO work is in metadata, structured data, crawler files, and accessibility attributes.

Canonical site URL: `https://nadeemsulehri.vercel.app/`

### What's implemented

**On-page metadata (`index.html` `<head>`)**
- Keyword-rich `<title>` and `<meta name="description">` targeting *Nadeem Sulehri*, *Sulehri Endeavours*, *PAF educational consultant*, *cadet college preparation*, *military aptitude test*, *interview & personality grooming*.
- `canonical` link, `robots` / `googlebot` directives with `max-image-preview:large` (enables large thumbnails in Google results).
- Language, geo (`PK`), author, and theme-color tags.

**Social sharing (link previews)**
- Full Open Graph set (Facebook, WhatsApp, LinkedIn) + Twitter/X `summary_large_image` card.
- Branded 1200×630 preview image at `assets/og-image.jpg`.

**Structured data (JSON-LD, `@graph`)**
Seven linked entities so Google can build a rich/knowledge-panel understanding:
`WebSite`, `WebPage`, `ImageObject`, `Person` (Nadeem Sulehri — credentials, awards, `knowsAbout`, `sameAs`), `ProfessionalService`/`EducationalOrganization` (Sulehri Endeavours with a three-item `hasOfferCatalog`), `FAQPage` (FAQ rich-result eligible), and `BreadcrumbList`.

**Crawler & PWA files**
- `robots.txt` — allows all major search, social and AI crawlers; points to the sitemap.
- `sitemap.xml` — includes image sitemap entries.
- `site.webmanifest` + generated icons (`favicon.ico`, `assets/favicon-32.png`, `assets/icon-192.png`, `assets/icon-512.png`, `assets/apple-touch-icon.png`).

**Technical / Core Web Vitals**
- `preconnect` to `fonts.gstatic.com` and `preload` + `fetchpriority="high"` on the hero photo (improves LCP).
- Explicit `width`/`height` on every image (eliminates layout shift / CLS).
- `loading="lazy"` + `decoding="async"` on all below-the-fold images.
- `vercel.json` adds security headers (HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) and correct `Content-Type`/cache rules for `robots.txt`, `sitemap.xml`, and the manifest.

**Semantics & accessibility (a Google ranking input)**
- Content wrapped in `<main>`; every `<section>` labelled via `aria-labelledby` / `aria-label`.
- Descriptive `alt` text on all images; decorative SVGs marked `aria-hidden`.
- Keyboard "Skip to main content" link (invisible until focused).
- `aria-expanded` state wired to the mobile nav toggle.
- `rel="noopener noreferrer"` on all external links.

### After deploying — do these three things

1. **Google Search Console** — add the property at [search.google.com/search-console](https://search.google.com/search-console), verify (the HTML-tag method: paste the `<meta name="google-site-verification" ...>` tag into `<head>`), then submit `https://nadeemsulehri.vercel.app/sitemap.xml` and hit **Request Indexing** on the homepage.
2. **Bing Webmaster Tools** — [bing.com/webmasters](https://www.bing.com/webmasters); you can import directly from Search Console. This also feeds DuckDuckGo and ChatGPT search.
3. **Validate** — run the URL through the [Rich Results Test](https://search.google.com/test/rich-results), [Schema Markup Validator](https://validator.schema.org/), the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/), and [PageSpeed Insights](https://pagespeed.web.dev/).

> **If the domain changes**, find-and-replace `https://nadeemsulehri.vercel.app` across `index.html`, `robots.txt`, and `sitemap.xml`.
