# Youssef Chkir – Cybersecurity Engineer Portfolio

Static portfolio (HTML, CSS, vanilla JavaScript, no build step, no dependencies).
English by default, French via the EN/FR switcher.

## Structure

```
index.html            English content (default, SEO-friendly)
css/style.css         Dark theme, responsive layout
js/i18n.js            French translations (keys = data-i18n attributes)
js/main.js            Language switcher, menu, scroll reveal, date formatting
assets/img/           Optimized profile photo (JPG + WebP) and favicon
assets/cv/            Youssef_Chkir_CV_EN.pdf and Youssef_Chkir_CV_FR.pdf
```

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy on GitHub Pages (user site)

Your GitHub username is `JoeChkir`, so the repository must be named exactly `JoeChkir.github.io`.
GitHub serves user sites in lowercase, so the published URL is:

**https://joechkir.github.io/**

> The brief mentioned `joeckhir.github.io` (letters "c" and "k" swapped). That address would belong to a different GitHub account. The site can only live at `joechkir.github.io` under the `JoeChkir` account.

1. On GitHub, create a **public** repository named `JoeChkir.github.io` (empty, no README).
2. In this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/JoeChkir/JoeChkir.github.io.git
   git push -u origin main
   ```
   (Authenticate with GitHub's browser login or `gh auth login`. Never share tokens in chat.)
3. Repository → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.
4. Wait 1–2 minutes, then open https://joechkir.github.io/. Under Settings → Pages, tick **Enforce HTTPS** (enabled by default).

## Updating the site

Edit the files, then `git add . && git commit -m "Update" && git push`. GitHub Pages redeploys automatically.
To replace a CV, overwrite the PDF in `assets/cv/` keeping the same file name.
To add or change French text, edit the matching key in `js/i18n.js`.

## Content notes

- All content comes from the English and French CVs. No project links, certificate IDs or verification URLs were invented.
- The phone number on the CVs is intentionally not displayed on the public site (the PDFs still contain it).
