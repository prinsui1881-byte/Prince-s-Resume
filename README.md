# Resume Site

A personal resume/portfolio site built with React + Vite + Tailwind CSS v4.

## How to run this (in VS Code)

1. **Extract this zip** somewhere on your PC (e.g. Desktop or Documents).
2. **Open VS Code.**
3. Go to **File → Open Folder...** and select the extracted `resume-site` folder.
4. Open a terminal inside VS Code: **Terminal → New Terminal** (or `` Ctrl + ` ``).
5. In that terminal, run:
   ```bash
   npm install
   ```
   This downloads all the packages the project needs (React, Vite, Tailwind, etc.) into a `node_modules` folder. This step only needs to be done once (or again if you delete `node_modules`).
6. Then start the local dev server:
   ```bash
   npm run dev
   ```
7. It will print a URL like `http://localhost:5173` — open that in your browser. The page auto-reloads whenever you save a file.

## Project structure

```
resume-site/
├── index.html              → the single real HTML page
├── package.json             → project info + dependencies
├── postcss.config.js        → connects Tailwind to the build
└── src/
    ├── main.jsx              → connects React to index.html
    ├── index.css             → Tailwind import + custom theme colors
    ├── App.jsx                → main app, holds page navigation state
    └── components/
        ├── Header.jsx              → top nav bar
        ├── Hero.jsx                → homepage intro section
        ├── AboutPage.jsx           → bio + timeline
        ├── SkillsProjectsPage.jsx  → skills + project cards
        ├── ContactPage.jsx         → working contact form
        └── Footer.jsx              → bottom footer
```

## Things to personalize

- Search all files for `"Your Name"` and replace with your actual name/title/bio.
- Replace placeholder image URLs (profile photo in `Hero.jsx`, project images in `SkillsProjectsPage.jsx`) with your own.
- Edit the `timeline` array in `AboutPage.jsx` with your real education/experience.
- Edit the `skills` and `projects` arrays in `SkillsProjectsPage.jsx`.
- Update social links in `Footer.jsx`.

## Notes

- Tailwind v4 doesn't use a `tailwind.config.js` file — custom colors (`brand-red`, `brand-dark`) are defined directly in `src/index.css` inside the `@theme` block.
- `node_modules` is intentionally not included in this zip (that's what `npm install` recreates) — this keeps the download small.
