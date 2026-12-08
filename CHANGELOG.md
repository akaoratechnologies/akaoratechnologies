## V24 - Refined Spacing Edition

- Compact product, app and service detail starts; no doubled spacing after breadcrumbs.
- Responsive section spacing and tighter homepage, page intro, catalogue, credentials, cards, form and footer layout.
- Preserve design and features. Cache version 24.

## V23 - Startup Credentials Edition

- Replaced the generic business registration card with Indian Startup Registered and updated its WhatsApp enquiry.
- Matched the credential layouts and corrected text contrast in both themes.
- No official startup scheme logo or DPIIT recognition is asserted; registration details remain unverified.
- Updated shared cache versions to V23.

## V22 - Live Hero Carousel Edition

- Four existing local photographs in the homepage hero, auto-rotating every 2000ms with crossfades.
- Compact glass slide indicators and pause/play controls, reduced-motion support, and route-safe timer cleanup.
- Updated static and SPA homepage markup and V22 cache versions. Other sections unchanged.

## V21 - Refined Glass Edition

- Removed the registration announcement strip from all public pages.
- Introduced compact, theme-aware page introductions and reduced excessive hero typography and spacing.
- Refined floating glass navigation dimensions and shadows; retained keyboard focus indicators.
- Updated shared cache versions to V21.
- Static page and local-link checks passed. Browser rendering remains blocked by administrator policy.

## V20 - Floating Glass Edition

- Added a site-wide floating, sticky frosted-glass header and matching mobile menu.
- Added glass button treatments and light/dark theme tokens without blurring foreground labels.
- Added desktop resize menu cleanup and updated shared asset cache versions.
- CSS and JavaScript validated statically; live browser navigation remains blocked in this environment.

# Akaora Technologies V16 — SVG Edition

Website improvements in this release:
- Removed Unsplash stock-photo dependencies; homepage, carousel and product sections now use **authored local SVG artwork**.
- Dedicated SVG illustrations for Inventory Standard, Pro, POS, thermal printer and receipt workflow.
- All six other software initiatives retain their local, product-specific SVG concept illustrations.
- Interface actions and service feature icons use lightweight inline SVG. Mobile hamburger icon uses SVG too.
- Original official brand wordmarks and founder photography are preserved; these are real brand assets, not random stock images.
- All original SEO-friendly pre-rendered HTML routes are updated, not just JavaScript-rendered SPA navigation.
- Local images work without Unsplash access. Styles and scripts include V16 version identifiers to aid cache refresh.

**Visual note:** Product illustrations are graphical concepts, not actual application screenshots or guaranteed hardware models. Confirm the exact specifications before purchase.

## Deployment
Extract this ZIP and upload everything inside the `akaora-technologies-site` folder to your hosting public web root (such as `public_html`). Keep hidden `.htaccess` and the `assets/` directory. After deploying, do a hard refresh or clear the hosting cache.

## Files and credits
No npm or server framework required. The site is a static SPA with pre-rendered public routes, local images, CSS, JS, and a native browser-based WhatsApp enquiry flow.

---

# Akaora Technologies Corporate SPA — V15 Product Catalogue & Optimization

## What's new in V15

- **Stable product images across SPA navigation.** Dynamic image URLs now resolve from the site root on HTTP/HTTPS. This prevents the broken `/products/assets/img/...` references that could occur when navigating from the homepage to product detail pages.
- **Eight individually presented products.** Akaora Inventory Standard (₹4,999) and Pro (₹6,999) are shown first with package details; the six Akaora software initiatives each have their own lightweight, locally hosted concept illustration.
- **Clearer product catalogue.** Inventory packages and software initiatives are separated into named sections with accessible jump navigation, refreshed spacing, consistent cards, better responsive grid layouts, and improved image sizing.
- **Updated colors.** Midnight navy, cobalt blue and subtle teal accents complement the existing Akaora orange brand marks. Both light and dark themes remain available.
- **Performance improvements.** Local, lightweight SVG product illustrations replace remote stock images in the product catalogue; below-the-fold product images load lazily, image assets can be cached using Apache rules, and CSS/JS use V15 cache-busting URLs.
- **Navigation and metadata fixes.** Normal `#section` links no longer conflict with SPA hash routes, social metadata updates during SPA navigation, and specific product details have their own Open Graph images.
- **SEO preserved.** 20 direct URL pages contain freshly prerendered content for search crawlers, plus existing canonical links, metadata, structured data, sitemap, robots.txt and llms.txt.

### Accurate visual representations

The six software-initiative visuals are illustrative concepts **not actual application screenshots**. Contact Akaora Technologies for current software release status and availability. Inventory bundles retain the supplied promotional product images; confirm hardware models, device support, taxes and delivery before purchase.

## Deployment

1. Extract this ZIP and open `akaora-technologies-site/`.
2. Upload **all files and folders inside that folder**, including the hidden `.htaccess`, to the Hostinger domain's `public_html` root. Do **not** upload just the outer folder.
3. Make sure the server is serving the website at the domain root (`/`). On Apache or Hostinger, existing directories work as direct SEO URLs such as `/products/pro/`.
4. Hard-refresh after deployment if an older site version is cached. Query strings `?v=15` on CSS/JS help ensure the new files are loaded.
5. Visit `/products/`, `/products/standard/`, `/products/pro/`, and each `/products/apps/<slug>/` URL. Confirm image display, WhatsApp enquiries, light/dark themes, mobile layout and the header carousel.

## Notes

- This is a **static HTML, CSS and JavaScript** website with client-side SPA navigation and pre-rendered pages. No build dependencies, backend, Firebase, server-side runtime or Node.js hosting are required.
- `index.html` supports hash navigation when previewed using `file://`, but direct clean URLs are intended for web hosting. For a closer local preview use a simple HTTP server started from the site directory.
- The portfolio route and publicly named client projects remain removed from V14. The `.htaccess` rule returns HTTP 410 (Gone) at `/portfolio/` under Apache hosting.
- Home and service imagery may use remote Unsplash photographs with built-in local fallbacks. The **six software catalogue illustrations themselves are stored locally** and do not depend on external image hosts.
- Static validation checked all 20 pre-rendered pages, local image references and direct route links, as well as JavaScript syntax. Automated browser navigation was unavailable in the test environment; conduct a final live-device check after upload.

## V18 Photographic Website Update (17 Nov 2026)

- Replaced 15 full-size SVG illustrations with realistic photographic WebP assets bundled in `assets/img/`.
- All image references on homepage, service pages, product catalogue, app product pages, and product galleries now point to WebP files.
- Preserved the original Akaora logo, favicon, MSME image, founder portrait, content, SEO, theme and routing.
- Added `assets/js/photography.js`. While online, it attempts to upgrade matching photos with topic-specific royalty-free Unsplash photos, and keeps the packaged local WebP image if a remote photo cannot load. The bundled site therefore works without relying on image hosting.
- The locally bundled realistic images were generated for this site, using four distinct photographic scenes, with crop variants for 15 image positions. The Unsplash photographs are **not** included in the ZIP because this environment could not retrieve them.
- Unsplash photo sources: https://unsplash.com/license — see IDs in `photography.js` (no attribution required for use under the license; attribution welcomed).
- Images are representative category photography, not screenshots of shipped software or a guarantee about hardware models.
- To deploy: upload every file from `akaora-technologies-site/` to your hosting web root (including the new `photography.js`). If using caching/CDN, clear cache after upload.

## V25 - Production copy
- Replaced placeholder-like slogans, concept labels and development notes with concise customer-facing copy across all 20 routes and fallback JS templates.
- Preserved prices, contact information, navigation and visual styling. Product availability and registration details remain subject to confirmation; photographs are not actual product screenshots.
- Removed an unverified attributed founder quotation. Updated SEO descriptions and llms.txt to match.

- Official company tagline: **Smart Solutions. Real Results.** Used in the homepage headline, shared footer and SEO organization metadata.

## V26 — Akaora ecosystem redesign
- App Store-inspired shared UI theme and all-page visual refresh.
- Original company logo and app-specific branding preserved.
- Seven-app ecosystem catalogue added to Home and Products, with App Store navigation links.
- Existing routes, pricing, contact forms, canonical metadata, and carousel retained.

## V27 — theme delivery fix
- Embed full stylesheet cascade and router in every public HTML entry point.
- Correct file-preview asset base and local navigation; flat deployment ZIP.
- Preserve original brand logos and product/service content.

## V28
- Replaced legacy products with current seven apps and store links.
- Expanded all six service pages with original content and visuals.
- Added Google Maps listing and directions on Contact and office links across site.
- Updated routes, sitemap and metadata; legacy URLs redirect.

## V29 — Social previews and founder SEO (2026-12-08)
- Added 15 branded OG JPEGs and complete route-specific social metadata across all 20 live routes.
- Added a dedicated founder profile for Akshay Goyal with original portrait, descriptive image URLs, internal links and ProfilePage/Person markup.
- Expanded entity and local SEO, per-service/application schemas, breadcrumb markup, XML image sitemap and canonical routing.
- Fixed the malformed ampersand in the existing custom-service SVG and synchronized the router source with bundled HTML.
- See README for deployment and Search Console verification steps.
