OpenGroove v0.9: installable, offline-capable PWA
==================================================
Files (all in this one folder, relative paths only):
  index.html  manifest.json  sw.js  icon.svg  icon-192.png  icon-512.png  README.txt

A PWA installs only from a secure origin, so host this folder over HTTPS:
  * GitHub Pages / Netlify / Cloudflare Pages / any static host: upload the folder as it is.
  * Quick local test: run  python3 -m http.server 8000  in this folder, open http://localhost:8000
    (localhost counts as secure, so the service worker and the Install button work there too).

Install
  * Android / desktop Chrome and Edge: open the hosted page once, then Install / Add to Home screen.
  * iPhone / iPad Safari: Share > Add to Home screen (iOS ignores the landscape lock in the manifest).
After the first load everything is cached and the app runs with no network at all.

Updating
  sw.js names its cache  opengroove-v0.9-<SHA-256 of index.html>.  Replace index.html, recompute the hash
  (sha256sum index.html), put it in the CACHE line of sw.js, and installed copies refresh on the next visit;
  the old cache is deleted when the new service worker activates.

Your sounds, patterns and tempo live in the browser's localStorage (keys og7, with og6 read as a fallback).
