# Akaora Technologies V29 — Social previews, brand SEO & founder profile

Production domain: https://www.akaoratechnologies.in/

## Deploy
1. Back up the current website files and existing hosting configuration.
2. Extract this ZIP directly into the website's document root (usually `public_html` on Hostinger). Include hidden `.htaccess`, all route folders and assets. Do not place the files inside an extra wrapper folder. Keep existing SSL/domain configuration. If another CMS or maintenance app currently handles this domain, replace/disable it only after backing it up and confirming the correct document root.
3. Purge hosting/CDN/page caches. Confirm both www and non-www resolve, SSL works, and redirects do not loop. Apache-compatible `.htaccess` rules are provided; non-Apache hosting requires equivalent redirects in its own configuration.
4. Check the homepage and `/akshay-goyal/` as public pages with no login. Check `/assets/img/akaora-technologies-share-v29.jpg` returns HTTP 200 and `Content-Type: image/jpeg` without a challenge or authentication. Inspect the original HTML head (not only the JS-rendered DOM) for Open Graph tags.
5. Test WhatsApp with the live HTTPS URL in a new message, waiting for its preview before sending. If available, refresh the URL via Meta's Sharing Debugger. For a fresh test you can try `https://www.akaoratechnologies.in/?v=29`; the canonical stays at `/`. WhatsApp may retain its own cache or suppress previews based on user settings; Meta's debugger does not guarantee a WhatsApp refresh.

## Google Search Console
Use the verified property for `https://www.akaoratechnologies.in/` or the domain property. Submit `sitemap.xml` and `sitemap-images.xml` from the Sitemaps report. Use URL Inspection to test and request indexing for `/`, `/akshay-goyal/`, `/about/` and `/products/`. Check Page indexing and image results over time. The original portrait and app/service images are exposed as normal HTML images and through the image sitemap.

Maintain the matching Google Business Profile, website URL, company name, address and contact information. Add verified public founder/company profile URLs to schema `sameAs` only after confirming they belong to the correct person/company. No unverified personal social profile links were added. Search ranking, image selection, Knowledge Panels and AI citations are determined by the relevant platform; there is no guaranteed placement or instant indexing. `llms.txt` is supplied as an optional reference for systems that use it, not as a Google ranking mechanism.

## V29 details
- 20 crawlable, canonical route pages with original server-readable titles, descriptions and OG/Twitter metadata.
- 15 branded 1200x630 JPEG share cards using the actual existing logo, portrait and app/service visuals; unique filename version to avoid stale image cache. Homepage card is approximately 83 KB.
- New `/akshay-goyal/` founder profile, linked from the site footer, homepage and About page. Original portrait used under a descriptive permanent URL, with previous portrait URLs redirected on Apache. No generated or altered identity photo.
- Organization/LocalBusiness, Person, WebSite, WebPage/ProfilePage, Service, SoftwareApplication and BreadcrumbList JSON-LD. Brand alternate names: Akaora and Akaora Tech.
- Route-aware SPA metadata updates, 20-page XML sitemap, image sitemap, crawlable robots.txt, expanded llms.txt, canonical HTTPS/www redirects, and permanent legacy-product redirects.
- Existing visual layout, product and service content, dark mode and contact flows retained. Repaired invalid XML in the existing custom-service SVG.

No build step needed. Source CSS: `assets/css/`; source router: `assets/js/app.js`. Run `python tools/sync_embedded.py` if modifying either. SEO data is also stored in each static page's `window.AKAORA_SEO` and its initial metadata; keep all versions consistent when changing routes.

## Validation performed
Static HTML metadata, sitemap URLs, JSON-LD parsing, image files/dimensions, and JavaScript syntax were checked locally. A real browser navigation test was blocked by the execution environment's administrator policy. Actual hosting behavior, rich results eligibility, WhatsApp previews, external App Store/Maps links and indexing must be verified after deployment. This ZIP is not a live deployment.
