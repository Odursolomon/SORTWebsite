# Savannah Oasis for Research and Technology Limited (SORT)

Static site for www.sort.co.ug. Serve this directory with `python -m http.server 8000` and open http://localhost:8000/ for a local review. No build is required.

- Design: one stylesheet (`assets/css/style.css`) and one script (`assets/js/main.js`, plus the one-line `assets/js/boot.js`). No inline scripts or styles and no external fonts, so the strict Content-Security-Policy meta tag in every page works.
- Shared header, footer and the Content-Security-Policy are repeated in each page. When you change navigation or the footer, change every page and `sitemap.xml`.
- The contact form uses the Formspree endpoint in `contact.html`. Submitting from a preview sends a real message. Keep the topic values in `contact.html` in sync with `assets/js/main.js`.
- `404.html` uses root-relative links so it works at any path.
- The separate Green Flame application lives under `projects/greenflame` with its own build workflow.
- The company profile is `SORT-profile.pdf`.
- Legal name: Savannah Oasis for Research and Technology Limited.
