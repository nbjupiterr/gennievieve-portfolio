# Gennievieve's Portfolio

Retro **desktop / pop-up tab** portfolio — **Vite + React + TypeScript**.

- **Live:** [gennievieve-portfolio.vercel.app](https://gennievieve-portfolio.vercel.app)
- **Repo:** [github.com/nbjupiterr/gennievieve-portfolio](https://github.com/nbjupiterr/gennievieve-portfolio)

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Where to edit content

| What | Where |
|------|--------|
| Profile, social links, résumé path, Spotify, tools | `src/data/site.ts` → `PROFILE`, `RESUME_*`, `NOW_PLAYING`, `TOOL_APPS` |
| Gallery items & hover titles | `GALLERIES` in `src/data/site.ts` (per-section `{ file, title }` lists) |
| Tab labels | `TABS` in `src/data/site.ts` |
| Section intro lines | `GalleryPanel` `intro` props in `src/App.tsx` |
| Layout & chrome | `src/App.css`, tokens in `src/index.css` |

## Assets (`public/`)

| Folder | Section |
|--------|---------|
| `illustrations/` | Illustrations tab |
| `3d-models/` | 3D Models tab |
| `graphic-design/` | Graphic Design tab |
| `ui:front-end/` | UI / Front-end tab (folder name includes `:`) |
| `tools/` | Home tool dock icons |
| `resume.pdf` | Dock “View résumé” link |
| `1by1.png`, `profile-idle.png` | Profile photo (hover) vs pixel idle art |
| `cover.jpeg` | Home banner |

Favicon uses **`profile-idle.png`** (see `index.html`).

## What’s in the UI

- **Home** — banner, pixel→photo avatar, meta, bio, skill tags, tool icons.
- **Illustrations / 3D / Graphic / UI** — packed gallery grid, lightbox, category titles on hover.
- **Sidebar** — live clock (timezone from profile), Spotify **AM** embed.
- **Dock** — intro blurb, résumé PDF, social links.
- **Tabs** — home stays in the main window; other sections open in a draggable pop-up.

## Deploy (Vercel)

Project is linked to this GitHub repo; pushes to **`main`** deploy to Vercel.

```bash
vercel link    # once per machine
vercel deploy --prod
```

Output directory: **`dist`** (Vite default). Optional headers: `vercel.json`.

## Architecture

```mermaid
flowchart TB
  Desktop[Desktop layout]
  Main[Main window + tabs]
  Popup[Draggable gallery pop-ups]
  Side[Clock + Spotify]
  Dock[Résumé + socials]

  Desktop --> Main
  Desktop --> Side
  Desktop --> Dock
  Main --> Popup
```