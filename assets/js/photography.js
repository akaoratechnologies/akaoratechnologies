/* Akaora V18: progressive real-photo enrichment. Local photographic fallbacks remain visible
   until a relevant free Unsplash photograph successfully loads; no API keys required. */
(() => {
'use strict';
if (!/^https?:$/.test(window.location.protocol)) return;
const sources = {
  "site-hero": "UcYBL5V0xWQ",
  "service-websites": "p6YWrjhmjhM",
  "service-android": "oYzjGQ7LCVE",
  "service-erp-crm": "RdEFWm0N84o",
  "inventory-software": "uSUUOoLt3nI",
  "inventory-standard": "IlHemAQpJ-U",
  "inventory-pro": "FbespiO-VQ8",
  "thermal-printer": "KnDM23QuRMI",
  "receipt-workflow": "iJMitgqRaZ8",
  "product-barcode-studio": "iJMitgqRaZ8",
  "product-classroom": "lKxSeXSrKlM",
  "product-meet": "LCDQCcENnc8",
  "product-messenger": "oYzjGQ7LCVE",
  "product-student-os": "8gAbl776pc0",
  "product-workspace": "Vvn0OD0IxBM"
};
const seen = new WeakSet();
const waiting = new WeakMap();
let io;
const queue = (img) => {
  if (seen.has(img)) return;
  const matched = /(?:^|\/)([a-z0-9-]+)\.webp(?:[?#]|$)/i.exec(img.getAttribute('src') || '');
  if (!matched || !sources[matched[1]]) return;
  seen.add(img);
  const url = `https://unsplash.com/photos/${sources[matched[1]]}/download?force=true&w=1400`;
  const upgrade = () => {
    const probe = new Image();
    const timeout = window.setTimeout(() => { probe.onload = null; probe.onerror = null; }, 9000);
    probe.onload = () => {
      clearTimeout(timeout);
      if (img.isConnected) {
        // Only replace after successful image decode; local visual is always the fallback.
        img.src = url;
        img.dataset.photoSource = 'Unsplash';
      }
    };
    probe.onerror = () => clearTimeout(timeout);
    probe.src = url;
  };
  if (io) io.observe(img);
  else upgrade();
  waiting.set(img,upgrade);
};
if ('IntersectionObserver' in window) {
  io = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      io.unobserve(entry.target);
      const fn=waiting.get(entry.target);if(fn)fn();
    }
  }, {rootMargin:'400px 0px'});
}
const refresh = () => document.querySelectorAll('img').forEach(queue);
refresh();
const observer = new MutationObserver(refresh);
observer.observe(document.body, {childList:true,subtree:true});
})();
