# Gennievieve's Portfolio

Retro **desktop / pop-up tab** portfolio. Built with **Vite + React + TypeScript**.

Repo: [github.com/nbjupiterr/gennievieve-portfolio](https://github.com/nbjupiterr/gennievieve-portfolio)

## Run locally

```bash
npm install
npm run dev
```

## Where to edit content

| What | File |
|------|------|
| Profile, links, gallery placeholders | `src/data/site.ts` |
| Tab labels & fake “file” names | `TABS` in same file |
| Layout / chrome styling | `src/App.css` |
| New section logic | `src/App.tsx` + new panel under `src/components/panels/` |

## Architecture (plan)

```mermaid
flowchart TB
  Desktop[Desktop grid background]
  Main[Main Window: Gennievieve's Portfolio]
  Tabs[TabStrip: 5 sections]
  Panels[Tab panels: Home + 4 galleries]
  Side[Sitemap + Widgets windows]
  Dock[Social + embed + mascot dock]

  Desktop --> Main
  Desktop --> Side
  Desktop --> Dock
  Main --> Tabs
  Tabs --> Panels
```

### Sections

1. **Home** — banner, avatar, meta table, bio, tags, links (first reference image).
2. **Illustrations / 3D / Graphic / UI** — shared `GalleryPanel` grid; swap thumbs for `/public` assets or imports.
3. **Sitemap** — mirrors tabs (second nav, like reference sidebar).
4. **Widgets** — webring stub + `Updates.log` (easy blog/status strip).

### Suggested next steps

- [ ] Replace Picsum placeholders with `public/work/...` images and WebP.
- [ ] Lightbox modal on gallery cards (keep keyboard focus trap).
- [ ] Optional: draggable windows (`pointer-events` + position state) for true OS feel.
- [ ] Deploy static build to Vercel/Netlify (`npm run build` → `dist/`).
- [ ] Add real favicon + 88×31 button GIF in dock snippet.

## Build

```bash
npm run build
npm run preview
```