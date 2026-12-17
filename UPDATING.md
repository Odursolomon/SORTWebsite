# How to update the SORT website

The site is plain HTML, CSS and a little JavaScript. There is no build step. GitHub Pages serves the `main` branch at https://www.sort.co.ug/. Whatever is merged into `main` goes live a minute or two later.

## The rules that keep the site safe

1. **No inline scripts or styles.** Every page has a strict Content-Security-Policy (a `<meta http-equiv="Content-Security-Policy">` tag). Put code in `assets/js/` and styling in `assets/css/`. Do not add `<script>…</script>` blocks, `onclick="…"` or `style="…"` attributes: the browser will block them.
2. **No outside fonts, scripts or trackers.** Fonts (Barlow) are in `assets/fonts/`. If you add an outside service, the policy must be changed on purpose.
3. **Company name:** Savannah Oasis for Research and Technology (SORT) Limited. Based in Arua, Uganda.
4. **Only real facts.** No invented news, numbers, clients, awards or certificates.
5. **Never put passwords, keys or tokens in the repository.** The contact form uses a public Formspree address; that is fine.

## Where things are

| What | Where |
|---|---|
| Pages | `index.html`, `about.html`, `services.html`, `products.html` (Software), `research.html`, `training.html`, `partnerships.html`, `contact.html`, `sortlims.html`, `faeslims.html`, `health-platform.html`, `gynocare-uganda.html`, `greenflame-muni-waste.html`, `green-flame.html`, `company-profile.html`, `privacy.html`, `thank-you.html`, `404.html` |
| Styles | `assets/css/style.css` (base), `shell.css` (header and footer), `calm.css` (home page only), `type.css` (fonts), `photos.css` (photos, rows, footer details, news cards), `motion.css` (animation) |
| Scripts | `assets/js/main.js` (menu, fade-in on scroll, contact form topic), `boot.js` |
| Images | `assets/images/` |
| Search engine list | `sitemap.xml` |
| The separate Green Flame app | `projects/greenflame/` (has its own build; leave it alone) |

## Test before you publish

1. Open a terminal in the repository folder and run: `python -m http.server 8000`
2. Open http://localhost:8000/ and click through the pages.
3. Check each page at **desktop width (about 1440 px)** and **phone width (375 px)**: no sideways scrolling, text readable, menu opens and closes.
4. Open the browser console: there should be no red errors.
5. Do not submit the contact form while testing: it sends a real message to Formspree.

## Common updates

### Change wording
Edit the text in the page file. Keep it plain and specific. If the wording appears in several places (home page, Software page, footer, `README.md`), change all of them.

### Add a news item or an event (home page)
In `index.html`, find the section `id="news"`. Each card has a comment showing an item to copy. Add it above the "empty" message and delete the empty message:

```html
<a class="upd-item" href="PAGE.html"><time datetime="2026-01-31">31 Jan 2026</time><strong>Headline</strong><span>One line summary.</span></a>
```

Use a real date, a real headline and a real link. When a card has several items, newest first.

### Add or change a photo
1. Use a photo you have the right to use. If it is from a free library, keep a note of the source and licence.
2. Resize to about 1600 px wide and keep it under about 300 KB (WebP or JPEG).
3. Put it in `assets/images/`, then reference it with width and height set and `alt=""` (decorative) or a short description.
4. Service tiles and service items use `<span class="ph …"><img …></span>`. A service without a photo uses `<span class="ph ph-icon">` with an icon.

### Add a service, software item or care platform
- **Home page tile:** copy a `<a class="tile rv" …>` block in `index.html`.
- **Services page:** copy an `<div class="item rv" id="…">` block in `services.html`.
- **Software page row:** copy a `<div class="row">` block in `products.html`. Pills for systems inside a row use `<ul class="platforms">`.
- **Care platforms:** edit the list in `health-platform.html` and the pills in the SORT Health Platform row on `products.html` and `index.html`. Confirm each platform address works first.

### Change the menu, header or footer
The header and footer are repeated in every page file. After editing one, make the same change in **all** pages (use find and replace across the folder, then check three or four pages). Also update `sitemap.xml` when you add or remove a page.

### Add a new page
1. Copy a similar page (for example `research.html`), change the title, description, canonical address, heading and content.
2. Add it to the menu or footer if people should reach it, and to `sitemap.xml`.
3. Give it a single `<h1>`.

### Change the logo
Replace `assets/images/sort-logo.webp` (and the small emblem files if the emblem changes). Keep the same file name so every page picks it up.

### Cache: make browsers load the new files
Stylesheet and script links end in `?v=NN` (for example `photos.css?v=16`). When you change a CSS or JS file, raise that number in every page that links it, so visitors do not see the old version.

## Publish (deploy) procedure

1. Work on a branch, not on `main`: `git switch -c update/short-description`
2. Make the change and test it (see above).
3. Commit with a clear message: `git add <files>` then `git commit -m "What changed and why"`
4. Push the branch: `git push -u origin update/short-description`
5. Open a pull request into `main` on GitHub. Read the changed files once more.
6. Merge the pull request. GitHub Pages then publishes `main`.
7. Wait one to two minutes, open https://www.sort.co.ug/ (hold Ctrl and press F5 to skip the browser cache) and check the page you changed on desktop and phone.
8. If Cloudflare is in front of the site, purge its cache if the old version still shows.

## Roll back a mistake

On GitHub open the merged pull request and press **Revert**. Merge the revert pull request. The previous version comes back within a couple of minutes.

## Things to confirm periodically

- The care platform addresses (`dental.`, `eye.`, `children.`, `telehealth.`, `gynocare.`, `health.sort.co.ug`) are live and the status wording ("Test version", "In development", "Product family") is still true.
- The WhatsApp link in the footer (`wa.me/256750524649`) opens a working WhatsApp chat.
- The company profile PDF (`SORT-profile.pdf`) uses the correct company name.
- The Formspree form still delivers: send one controlled test message after any change to `contact.html`.
- Photo credits: the services photos come from Pexels (free to use, credit optional) and from the field interview image.
