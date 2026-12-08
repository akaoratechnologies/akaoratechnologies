# Akaora Technologies V28 — current apps, services and Maps

Upload the contents of this folder to the actual website root (not an extra wrapper folder). No build step needed. Preserve existing domain configuration. Clear host/CDN caches and hard-refresh.

This release replaces the old product catalogue with the seven listings from the supplied Akaora App Store source. All app access and download CTAs go to their individual App Store routes. Six service pages have original scoped copy and local service visuals (three existing representative photos and three original concept illustrations). Contact embeds the exact Google Maps listing supplied by the company; a directions search link and exact listing fallback are included. Google Maps requires internet access.

The current site retains clean hosted routes, SPA navigation, dark mode, existing contact/WhatsApp flow and original brand. Seven old product routes redirect to the updated catalogue or matching app. All active routes are in sitemap.xml.

Source CSS: assets/css/; router: assets/js/app.js. Run python tools/sync_embedded.py after changing them to update the bundled HTML. Update static fallback content and SEO when changing product data.

Local preview: open root index.html; for clean URLs run python -m http.server 8000 from this folder. Actual Google Maps availability, external App Store links, and hosting must be verified online after deploying.
