# Cash for Work, Digitized

A case-study page for Fanamby Randriamahenintsoa's portfolio, built from Group 23's submission to the **GovStack Women in GovTech Challenge 2026** — redesigning Zambia's Cash for Work programme as digital public infrastructure.

Live structure: pure HTML/CSS/JS, no build step, no dependencies beyond a Google Fonts import. Deploys as-is to GitHub Pages.

## Files

- `index.html` — all page content
- `styles.css` — design system (tokens, layout, components)
- `script.js` — the As-Is/To-Be journey toggle, scroll-spy nav, and scroll-reveal animation
- `README.md` — this file

## Deploy to GitHub Pages

**Option A — new repository dedicated to this project**

1. Create a new GitHub repository, e.g. `cfw-digitized` (or a name of your choice).
2. Upload `index.html`, `styles.css`, and `script.js` to the repository root (drag-and-drop on github.com works fine, or `git add . && git commit -m "Add case study" && git push`).
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Set **Branch** to `main` and folder to `/ (root)`, then **Save**.
6. GitHub publishes the page within a minute or two, at:
   `https://<your-username>.github.io/<repo-name>/`

**Option B — as a project page inside your existing portfolio repo**

If your portfolio (`datascienceportfol.io/fanambyrandri`) already lives in a GitHub repo, drop these three files into a subfolder, e.g. `/projects/cfw-digitized/`, and link to `/projects/cfw-digitized/index.html` from your portfolio's projects section. No separate Pages setup needed if that repo is already published.

**Option C — your `<username>.github.io` user site**

If you want this as your GitHub Pages *root* profile site instead of a project, rename the repo to `<your-username>.github.io` and put these files at its root — it will publish at `https://<your-username>.github.io/` directly.

## Customizing

- **Colors, type, spacing** are all CSS custom properties at the top of `styles.css` (`:root`) — change the palette there and it propagates everywhere.
- **Content** is plain HTML in `index.html`, organized into five `<section>` "acts" matching the pitch deck's structure (Crisis → People → Solution → Build → Safeguards).
- **Journey toggle copy** (the As-Is/To-Be stepper) lives as data objects at the top of `script.js` if you want to edit the six stages without touching HTML.
- To link to real screenshots of the Figma prototype or Liquio form instead of the schematic phone mockups, drop images into an `assets/` folder and swap the `.phone .screen` placeholder divs in `index.html` for `<img>` tags.

## Source material

Built from the group's five weekly submissions plus the final pitch deck (service catalog, AS-IS/TO-BE journey maps, personas, DPI and policy mapping, BPMN process, Liquio form implementation, and risk safeguards).
