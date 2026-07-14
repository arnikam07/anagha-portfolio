# Anagha Nikam — Portfolio

A Spotify-inspired personal portfolio site. Plain HTML/CSS/JS — no build step,
no framework, no dependencies to install.

```
portfolio/
├── index.html          → all the content and structure
├── css/
│   └── style.css        → all styling
├── js/
│   └── script.js        → carousel, theme toggle, nav highlighting, contact form
├── assets/
│   └── images/           → put your project screenshots here
└── README.md
```

## 1. Open it in VS Code

1. Download/unzip this folder.
2. Open VS Code → **File → Open Folder** → select the `portfolio` folder.
3. Install the **Live Server** extension (by Ritwick Dey) from the Extensions
   panel (`Ctrl+Shift+X` / `Cmd+Shift+X`, search "Live Server").
4. Right-click `index.html` → **Open with Live Server**.
   Your site opens at `http://127.0.0.1:5500` and auto-refreshes every time
   you save a file. This is the fastest way to see your changes live.

## 2. Where to make common edits

| What you want to change      | File            | What to look for                          |
|-------------------------------|------------------|--------------------------------------------|
| Text, project details, links | `index.html`     | Just edit the text between tags directly   |
| Colors, fonts, spacing        | `css/style.css`  | Variables are at the very top under `:root`|
| Carousel images                | `index.html`     | See `assets/images/README.md`              |
| Behavior (toggle, form, etc)  | `js/script.js`   | Functions are labeled with comments        |

The color palette and fonts are controlled by CSS variables at the top of
`style.css` — change `--accent` to swap the green everywhere at once, for
example.

## 3. Add your real links

Search `index.html` for these placeholders and replace them:
- `id="linkedinLink"` and `id="githubLink"` (contact section)
- `id="playerGithub"` (bottom player bar)
- Each project's `<a href="#">View Repo →</a>` inside its modal

In VS Code, `Ctrl+F` / `Cmd+F` → search `href="#"` to find them all quickly.

## 4. Deploy it

The easiest free options, in order of simplicity:

### Option A — Vercel (recommended)
1. Push this folder to a GitHub repo.
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo.
3. Framework preset: **Other** (it's static HTML, no build command needed).
4. Deploy. You get a live URL in under a minute, and every push to `main`
   auto-redeploys.

### Option B — GitHub Pages (free, built into GitHub)
1. Push this folder to a GitHub repo.
2. Repo → **Settings → Pages** → Source: `main` branch, `/ (root)` folder.
3. Save. Your site will be live at `https://<username>.github.io/<repo-name>/`
   within a few minutes.

### Option C — Netlify
1. Go to [netlify.com](https://netlify.com) → drag and drop the whole
   `portfolio` folder onto the dashboard. That's it — no GitHub required,
   though connecting a repo lets you auto-deploy future changes.

## 5. Quick checklist before you share the link

- [ ] Swap placeholder GitHub/LinkedIn URLs for your real ones
- [ ] Add real project screenshots to `assets/images/` (see the README in
      that folder) and update the carousel slides
- [ ] Confirm which projects were solo vs. group work
- [ ] Wire up the "Download Résumé" button to an actual PDF (add the PDF to
      `assets/` and update `id="resumeLink"` in `index.html`)
- [ ] Double check the site on your phone — resize your browser or use
      Live Server's mobile preview
