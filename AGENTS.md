## Project rules

- Colours, fonts and shadows are tokens in `src/styles.css`; pages compose the shared parts in `src/components/site`. Why: every page must share one look.
- The Home 3D scene is plain three.js in `src/components/hero3d/scene.ts`, loaded only on capable mouse devices; `sprites.json` and `src/assets/hero` are stills of the same objects for everyone else. Why: visitors browse on mobile data. Read the `3d-game` skill, when available, before changing it.
- Photos are real files in `src/assets/photos` (480/960/1600 `.webp` variants generated from the `.jpg` originals); `src/lib/photos.ts` maps `PhotoName` to them. No external asset host. Why: the site must work fully offline/self-hosted.
- Build is plain Vite + TanStack Start + nitro (cloudflare-module preset); no Lovable packages.
