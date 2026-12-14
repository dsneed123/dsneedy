# dsneedy.com

Personal site of Davis Sneed. Next.js (App Router), static export, deployed to GitHub Pages.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run lint && npm run typecheck
npm run images     # re-generate AVIF/WebP from assets/
```

## Where things live
- `content/`: all copy. Projects are one MDX file each in `content/projects/` (frontmatter is validated by zod in `src/lib/content.ts`; a bad file fails the build).
- `src/styles/tokens.css`: design tokens (colors, type, radius, shadows, motion).
- `src/components/mascot/`: TARS, the site mascot (hand-authored SVG + Motion).
- `src/components/scenes/`: animated scenes. Each one is lazy-loaded and has a static fallback for `prefers-reduced-motion`.
- `docs/`: audit and redesign plan.

## Adding a project
Copy `content/projects/local-agents.mdx`, edit the frontmatter, and set `order`. Set `status: archived` to hide one.
