# Krutika Salve — Software Engineer Portfolio

An interactive Ubuntu-inspired desktop portfolio with a one-click **Simple View** for quick recruiter scanning, built with React, TypeScript, Vite, and Tailwind CSS.

**Live Site:** https://krutika9021.github.io/ubuntu-theme-io/  
**Simple View:** https://krutika9021.github.io/ubuntu-theme-io/?view=simple

## Features

- **Interactive Desktop Mode** — Draggable, resizable, minimizable, and maximizable windows with a GNOME-style top bar, application dock, searchable launcher, right-click context menu, lock screen, and appearance settings.
- **Simple View** (`?view=simple`) — Clean single-scroll layout covering Experience, Benchmarks, Projects, Technical Skills, Education, Certifications, and Contact details.
- **Resume.pdf Viewer** — 1-page printable US Letter resume with direct PDF printing and downloadable `.tex` LaTeX source.
- **Code Explorer & Live GitHub Sync** — Curated architecture notes for flagship projects plus a live **All GitHub Repos** tab powered by the GitHub REST API with search, language filtering, sorting, and `README.md` preview.
- **Interactive Terminal** — Safe command shell (`help`, `ls`, `cd`, `cat`, `whoami`, `skills`, `experience`, `projects`, `certs`, `contact`, `mkdir`, `open <app>`).
- **Desktop Utilities** — Chrome-style bookmark browser, Gedit-style email composer (`mailto:`), scientific calculator, Web Audio ambient focus player, persistent Notes & Tasks, wallpaper/brightness settings, and Trash.

## Free Deployment (GitHub Pages)

This repo includes `.github/workflows/deploy.yml` for automatic free deployment:

1. Push your code to the `main` branch of `Krutika9021/ubuntu-theme-io` (make sure the repo is **Public**).
2. In GitHub, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Wait ~1 minute for the **Actions** tab workflow to finish — your portfolio will be live at `https://krutika9021.github.io/ubuntu-theme-io/`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Links

- **GitHub:** https://github.com/Krutika9021
- **LinkedIn:** https://www.linkedin.com/in/krutika-salve
- **Email:** krutikasalve24@gmail.com
