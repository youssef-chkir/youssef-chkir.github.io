# Youssef Chkir – Cybersecurity Engineer Portfolio

Live site: **https://youssef-chkir.github.io/**
GitHub profile: https://github.com/JoeChkir

Static portfolio (HTML, CSS, vanilla JavaScript, no build step, no dependencies).
English by default, French via the EN/FR switcher.

## Structure

```
index.html            English content (default, SEO-friendly)
css/style.css         Light "paper" theme, responsive layout
js/i18n.js            French translations (keys = data-i18n attributes)
js/main.js            Language switcher, menu, scroll reveal, date formatting
assets/img/           Optimized profile photo (JPG + WebP) and favicon
assets/cv/            Youssef_Chkir_CV_EN.pdf and Youssef_Chkir_CV_FR.pdf
```

`index.html` must stay at the **root** of the repository, not inside a subfolder.

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## How the address works

A GitHub Pages "user/organization site" is served at `https://OWNER.github.io/`, where `OWNER` is the account or organization that owns the repository, and the repository must be named `OWNER.github.io`.

| Item | Value |
| --- | --- |
| Personal account (profile) | `JoeChkir` → https://github.com/JoeChkir |
| Organization (owns the site) | `youssef-chkir` |
| Repository | `youssef-chkir/youssef-chkir.github.io` |
| Published URL | https://youssef-chkir.github.io/ |

If the repository is owned by the personal account instead, GitHub serves it as a project site at `joechkir.github.io/youssef-chkir.github.io/`. To keep the short address, the repository must stay in the `youssef-chkir` organization.

## Deploy on GitHub Pages (first time)

1. Create the organization `youssef-chkir` (free plan) on GitHub.
2. In that organization, create a **public** repository named exactly `youssef-chkir.github.io`. Leave it empty (no README, no .gitignore, no license).
3. In the project folder (the one that directly contains `index.html`):
   ```bash
   git init
   git add -A
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/youssef-chkir/youssef-chkir.github.io.git
   git push -u origin main
   ```
   Sign in through the browser window GitHub opens. Never share a password or token in a chat.
4. Repository → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → **Save**.
5. Wait 1–2 minutes, then open https://youssef-chkir.github.io/ and press **Ctrl + F5**. **Enforce HTTPS** is enabled by default.

## Updating the site

```bash
git add -A
git commit -m "Update portfolio"
git push
```

GitHub Pages redeploys automatically in 1–2 minutes. Progress is visible in the repository's **Actions** tab.

- **Update a CV**: replace the PDF in `assets/cv/` and keep the same file name (`Youssef_Chkir_CV_EN.pdf` or `Youssef_Chkir_CV_FR.pdf`).
- **Update the text**: edit the English text in `index.html` and the matching key in `js/i18n.js` for French.
- **Change the address**: if the site address changes, update `canonical`, `og:url` and the JSON-LD block in `index.html`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| 404 "File not found" | `index.html` is not at the repository root. Run `git ls-files`: the first entries must be `index.html`, `css/...`, not `SomeFolder/index.html`. Move the files up, commit and push. |
| `rejected ... (fetch first)` on push | The remote has a commit you do not have. Run `git pull origin main --rebase`, then `git push`. |
| 404 "There isn't a GitHub Pages site here" after a repository transfer | Re-run the deployment: **Actions → pages build and deployment → Re-run all jobs**, or push a new commit. |
| Old version still showing | Hard refresh with **Ctrl + F5**. Browsers may also cache old PDFs. |
| `remote origin already exists` | `git remote set-url origin https://github.com/youssef-chkir/youssef-chkir.github.io.git` |

## Content notes

- All content comes from the English and French CVs. No project links, certificate IDs or verification URLs were invented.
- The source code of the AI agent project is not public, and the site says so.
- The phone number on the CVs is intentionally not displayed on the public site (the PDFs still contain it).
