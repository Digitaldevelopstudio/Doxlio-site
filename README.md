# Doxlio — free document tools (static site)

Doxlio is a free, no-sign-up document toolkit that runs in the browser:
document scanner, OCR (including Urdu/Arabic), PDF tools (merge, split,
rotate, crop, compress, sign, watermark, page numbers and more), image
tools, edit-text-in-image, resume and cover letter builders, and guides.
Files are processed on the user's device; there is no backend.

Live site: https://doxlio.com/ (custom domain via the `CNAME` file).

## Deploy (GitHub Pages)

1. Upload everything in this folder to the **root** of the repo
   `Digitaldevelopstudio/Doxlio-website`, branch `main`.
2. GitHub repo → Settings → Pages → Source: **Deploy from a branch** →
   `main` / `/ (root)`.
3. Custom domain: `doxlio.com` (the `CNAME` file in this folder sets it).
   Keep only one publishing method — delete any old `.github/workflows`
   Pages workflow if one exists.
4. After uploading, hard-refresh the site (Ctrl/Cmd + Shift + R) and test
   the scanner download on a phone.

## Structure

- `index.html` and `<tool>/index.html` — one small shell per page with its
  own title, description, canonical URL and `window.DX_ROUTE`. The app
  itself is shared, so shells stay tiny.
- `app.js` — all views and tool logic (scanner, PDF/image tools, OCR,
  resume/cover builders, guides, contact form, router). Clean URLs like
  `/ocr/` are the real routes; old `#/ocr` hash links still work.
- `seo-content.js` — About / How to use / FAQ text shown under each tool.
- `style.css` — all styling, including the download toast.
- `config.js` — the only file to edit for settings (Formspree contact
  endpoint, optional public contact email).
- `manifest.webmanifest`, `sw.js`, `icon*.png` — PWA metadata, offline
  cache (network-first) and icons.
- `sitemap.xml`, `robots.txt`, `404.html` — search engines and not-found page.
- `blog/<guide>/index.html` — guide shells; guide text lives in `app.js`
  (`ART` list + `ARTB` bodies).

Libraries load from public CDNs on demand (pdf-lib, pdf.js, jsPDF,
Tesseract.js, OpenCV.js, html2canvas, qrcode-generator, fonts), so tools
need an internet connection the first time they are used.

## Adding a tool

1. Add a catalogue entry in `app.js` (`var T=[...]`).
2. Implement it: either a generic entry in `var P={...}`, or a custom
   draw function registered in `var CUSTOM={...}`.
3. Copy an existing tool shell to `<tool>/index.html`; update title,
   description, canonical, OG/Twitter tags, the `#seo` heading/text and
   `window.DX_ROUTE`.
4. Add About/steps/FAQ in `seo-content.js`.
5. Add the URL to `sitemap.xml`.
6. Optionally add a guide: entry in `ART`, body in `ARTB`, shell in
   `blog/<guide>/index.html`, and a sitemap URL.

## Notes

- Hidden AI/Convert code in `app.js` needs a server and stays off on
  static hosting (`window.DX_STATIC=true` in every shell).
- There is currently no analytics, advertising or account system.
- Bump the cache version in `sw.js` (`dx-v2`, `dx-v3`, …) when you ship
  changes you want offline visitors to pick up cleanly.
