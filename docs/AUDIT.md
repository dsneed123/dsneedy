# dsneedy.com: Site Audit

_Audited 2026-12-14 against the working tree on `master` (HEAD `1647732`), **including the uncommitted edits** to `src/app/page.tsx` and `src/app/globals.css` (the "ledger" list and "stack-table" restyle). The build and lint were run in a scratch copy, so nothing in the repo or `out/` was touched._

---

## 1. Stack & tooling

| Area | What's there | Notes |
|---|---|---|
| Framework | **Next.js 15.1.0**, App Router | `output: 'export'` gives a fully static site. Latest is 16.x. **15.1.0 has a critical advisory** in `npm audit` (static export limits the exposure, but upgrade anyway). |
| Language | TypeScript 5.7, `strict: true` | Path alias `@/*` → `src/*` (never used). |
| UI runtime | React 19.0 | |
| Styling | One hand-written **`globals.css` (2,332 lines)** with CSS custom properties, plus Tailwind **v3.4** loaded through PostCSS | Tailwind is barely used. It covers `@tailwind base` (preflight) and a few `w-5 h-5` icon classes in CheatSheet. `cheatSheets` data still carries Tailwind gradient class strings (`from-blue-600 …`) that nothing renders. |
| Fonts | Self-hosted via `next/font/local`: Archivo (variable), IBM Plex Sans (variable), IBM Plex Mono 400/500/600 | About 180 KB of woff2, and **all five files are preloaded** on every page. |
| Package manager | npm (`package-lock.json`, lockfile v3) | |
| Node | Local v22.23.5. CI uses Node 20. No `.nvmrc` or `engines` | |
| Build tool | Next's built-in webpack (`next build`). `next dev --turbopack` for dev | |
| Deploy target | **GitHub Pages** via `.github/workflows/nextjs.yml` (on push to `master`, `actions/deploy-pages`). Custom domain `dsneedy.com` | `CNAME` sits at the repo root, not in `public/`, so it never reaches `out/`. With `deploy-pages` the domain comes from repo settings, so this is harmless but misleading. |
| Lint | `.eslintrc.json`: `next/core-web-vitals` + `next/typescript`, ESLint 8 (EOL) | No `lint` npm script. Next 16 removes `next lint`, so the ESLint CLI with a flat config would be needed after an upgrade. |

### Dead or broken tooling
- **`.github/workflows/deploy.yml`**: triggers on `main`, which doesn't exist, and pins Node 16. It never runs. Delete it.
- **`/workflows/*.yml`** (repo root, not under `.github`): inert. `publish.yml` references a non-existent composite action. Delete it.
- **`npm run export`** calls `next export`, which was removed in Next 14. It's broken.
- **`npm run deploy`** (`gh-pages -d out`) and the `gh-pages` dep duplicate the Actions deploy. There is also a stale `origin/gh-pages` branch.
- **`README.md`** is the create-next-app boilerplate (it mentions Geist, which isn't used).
- `tsconfig.tsbuildinfo` and `next-env.d.ts` are committed or present despite `.gitignore` entries.

### Unused dependencies (none are imported anywhere in `src/`)
`@mui/material`, `@mui/icons-material`, `@mui/styled-engine-sc`, `@emotion/react`, `@emotion/styled`, `styled-components`, `swiper` (**critical advisory**), `react-toastify`, `@types/react-toastify` (deprecated stub), `@tailwindcss/postcss` (v4 plugin, installed but not wired up), `gh-pages`.

Tree-shaking keeps them out of the bundle, but they slow installs and account for most of the **9 `npm audit` findings (2 critical, 4 high, 3 moderate)**.

---

## 2. Architecture

```
src/app/
  layout.tsx            Root layout: fonts, full Metadata, OG/Twitter, 2× JSON-LD (Person, WebSite)
  page.tsx              "use client". The entire home page (675 lines): data arrays + markup + ProjectPanel
  globals.css           Every style for every page
  Landing/layout.tsx    Metadata only
  Landing/page.tsx      Link-in-bio directory (server component)
  CheatSheet/layout.tsx Metadata only
  CheatSheet/page.tsx   "use client". 1,791 lines, mostly an inline data object (Python, JavaScript, Java, C++, SQL)
  CheatSheet/cheatSheets.ts  Unused, truncated duplicate of that data ("add the full data from the original code")
  fonts/                woff2 files
  favicon.ico, icon.png
public/
  media/                Images and GIFs (see §5)
  robots.txt, sitemap.xml  (hand-written)
  file/globe/next/vercel/window.svg  create-next-app leftovers, unused
```

- **Routing:** `/`, `/Landing/`, `/CheatSheet/` (PascalCase URLs, `trailingSlash: true`).
- **Component tree:** there are no shared components. The header, footer, wordmark and buttons are copy-pasted between the three pages. The only extracted pieces are `ProjectPanel` (inside `page.tsx`) and `LinkCard` (inside `Landing/page.tsx`).
- **Rendering:** the home page is marked `"use client"` only for the scroll progress bar, the mobile menu, the reveal-on-scroll animation and the active-nav highlight. The whole page ships as a client component even though nearly all of it is static content.
- **Content storage:** all hardcoded as TypeScript arrays at the top of `page.tsx` (`projects`, `alsoBuilt`, `experience`, `skills`, `nav`). There is no MDX, JSON or CMS. The résumé is an external Google Drive link.
- **Assets:** `public/media/`, served unoptimized (`images.unoptimized: true`, which static export requires).

---

## 3. Content inventory

### `/` (home)
| Section | Current copy (summary) |
|---|---|
| Header | Wordmark "Davis Sneed"; nav Spec / Work / Projects / Stack / Contact; "Résumé (PDF)" button; orange scroll-progress hairline |
| Hero | Doc-control strip "AI Automation Engineer · Seattle · Rev 2026.11 · Sheet 1 of 1". H1 **"Davis Sneed, AI automation engineer in Seattle."** The lede describes RAG agents at Amazon Fauna that diagnose robotics hardware, Python/ROS 2 tooling, and **AWO**. CTAs: résumé, email, LinkedIn, GitHub. Badge: "Open to AI automation roles". Headshot "Fig. 0" |
| Spec (`<dl>`) | Seattle · Gonzaga BA CS '25 · Robotics Data Collection Researcher III, Amazon Fauna · Latest ship: AWO early access |
| 01 Experience | **Amazon Fauna (via Apex Systems)**, Robotics Data Collection Researcher III, Jun 2026–present, Bellevue. Bullets: promoted from QA Technician ML Ops Nov 2026; teleop training of *humanoid* robots + data-collection protocols; RAG agents running shell commands for diagnosis; Python/ROS 2 tooling; **98%+ quality pass rate**. **Qualitest (client: Meta)**, *Graduate Engineer*, Feb–Jun 2026: AR/VR data for *Meta humanoid robotics programs*; Site Lead for a 5-person team; >95% pass rate. **PIVOT**, Software Engineer, Sep 2025–Jan 2026: Django/PostgreSQL/JS full-stack work with the CEO. |
| 02 Projects (featured) | **AWO** (founder, agentic workflow orchestrator, awo.so, 2 screenshots, 4 highlights). **Timeline Visualization** (Gonzaga capstone for R7D LLC; Scrum Master; Best Senior Design CS Project 2025) |
| 02 Also built | local-agents (28 agents on Ollama) · TARS (autonomous coding agent, tarsai.dev) · Lighter (model-routing agent suite) · HygGeo (co-founded eco-travel site, Django) · Centrebyte (BTC marketplace prototype) · Physics Engine (Rust) · Shamir Secret Sharing (coursework) |
| 03 Stack | AI & LLM / Languages / Frameworks / Data & cloud lists |
| 04 Contact | "Hiring? Let's talk." Email `dlsneed1298@gmail.com`, résumé, LinkedIn, GitHub, awo.so; fake terminal ("whoami / status: open to work") |
| Footer | © year · "Built with Next.js" · back to top |

### `/Landing/` (links page)
GitHub · LinkedIn · Portfolio · **X @dsneedy2** · Cheat Sheets · **Discord "The Vault"** · **Contact `contact@dsneedy.com`** (a different email from the home page) · HygGeo · **Relays.social** ("social media app in beta"). H1 "AI and software engineer in Seattle."

### `/CheatSheet/`
A searchable reference for Python, JavaScript, Java, C++ and SQL, plus a time-complexity panel. Its **metadata promises Rust**, which isn't there.

### NDA review of live copy (updated 2026-12-14)
The current site mentions RAG agents for diagnosing robotics hardware in five places (`layout.tsx:32, 56, 131`; `page.tsx:131, 334-335`). **Davis confirmed these are acceptable** at a high level ("I use RAG agents to debug robotics hardware"). No hotfix is needed. The new site keeps to that level and adds nothing proprietary (internal names, architecture, metrics, dashboards).

### Stale or inaccurate against "About me"
| Item | Problem |
|---|---|
| Positioning everywhere ("AI automation engineer", title tag, OG, JSON-LD, og-card alt) | Out of step with the new story (intelligent machines / robot learning / agents) |
| Title "Robotics Data Collection Researcher III" | ✅ Correct. Keep it (no "tech lead"). |
| RAG debugging agents at Amazon | OK at a high level only; no proprietary details, metrics or dashboards |
| "humanoid robots", "98%+ quality pass rate", "promoted from QA Technician" | Drop: too specific for public copy |
| Missing: **teleop data collection** framing and **SOP design** | These are the public centerpiece and are under-told today |
| Qualitest title "Graduate Engineer" | Change to **Site Lead**. "Meta AR/VR + robotics ML data programs" is OK to name. |
| Missing: **DGX Spark** home lab | Not on the site |
| Project list | Decision: feature local-agents, keep AWO + TARS, mention the capstone award in About, drop Lighter, HygGeo, Centrebyte, Physics Engine, Shamir and Relays.social. No "Xoia" and no "freelance web developer" copy exist anywhere ✅ |
| Social links (X, Discord, TikTok/YouTube) | Decision: **no social media** on the site |
| `sameAs` in JSON-LD lists awo.so and tarsai.dev | Update to match the kept projects (GitHub, LinkedIn, awo.so, tarsai.dev) |
| "Open to AI automation roles" badge + terminal "open to work" | Decision: **remove; say nothing about availability** |
| Two contact emails (gmail on home, `contact@dsneedy.com` on Landing) | Decision: **`dlsneed1298@gmail.com`** everywhere |
| `og-card.png` | Says "AI automation engineer". Needs a redesign. |

---

## 4. Styling system

- **Concept:** "engineering datasheet". Graph-paper background, ink hairlines, square corners (`--radius: 3px`), hard offset shadows (`5px 5px 0 ink`), uppercase mono labels, "Fig. N" captions.
- **Colors:** paper `#f5f5f3`, surface `#fff`, ink `#14181f`, text-secondary `#4a515c`, text-tertiary `#6f7681`, one accent `#e8541a` (oscilloscope orange), status green/amber/red, plus one inverted dark block (contact, featured project).
- **Type:** Archivo 800 at 112% width for H1/display, IBM Plex Sans for body, IBM Plex Mono for labels. Scale tokens run `--text-xs` (11px) to `--text-h1` (clamp 34 to 52px).
- **Spacing:** a 4px-based scale `--s1` to `--s9`, plus fluid `--wrap`, `--gutter` and `--section`.
- **Motion:** a single easing `--ease`; CSS keyframes `menu-drop`, `ping` (availability dot), `blink` (terminal cursor); IntersectionObserver `.reveal` fade-ups. **No animation library.** A `prefers-reduced-motion` block zeroes all transitions ✅.
- **Dark mode:** none (`colorScheme: "light"`).
- **Tailwind theme:** extends `accent`, `background`, `foreground` and the font families, all effectively unused.

The whole aesthetic (square, inked, monochrome-plus-orange) is the opposite of the requested friendly-futuristic pastel direction. Almost none of the CSS carries over visually.

---

## 5. Quality check

### Build & lint
- `next build`: ✅ compiles, type-checks and exports 3 routes.
  - `/` → **7.06 kB page, 118 kB first-load JS**; `/CheatSheet` 124 kB; `/Landing` 111 kB; shared 105 kB.
  - CSS: a single **43.6 kB** stylesheet (every page's styles) loaded render-blocking on every route.
- `next lint`: ✅ no warnings or errors.
- `npm audit --omit=dev`: ❌ 9 vulnerabilities (next, swiper critical; postcss, nanoid, sharp, source-map-js high).

### Performance (Lighthouse-relevant)
| Issue | Impact |
|---|---|
| **`headshot.png` is 7.4 MB, 2790×2790**, rendered at 520px and **preloaded as the hero image**, with no optimization (static export) | By far the biggest problem. It's the likely LCP element and costs multiple seconds on mobile. |
| `awo-hero.png` (2880×1800, 215 KB) and `awo-builder.png` (3200×1720, 254 KB) served full-size for ~600px slots | Wasted bytes; no `sizes`/srcset |
| Five font files preloaded (~180 KB), including three mono weights | Competes with LCP. Preload only display + body. |
| Entire home page is a client component | Hydrates static content for no reason |
| 2.3 MB `centrebyte.png`, 3.7 MB `bouncing-balls.gif`, 1.3 MB `solarsystem.gif`, etc. | Unused, but shipped in `out/`. Delete them. |
| `favicon.ico` is 83 KB | Should be about 5 KB |

**Unused media:** `bouncing-balls.gif`, `centrebyte.png`, `Core-roullete.png`, `Figure_1.png`, `headshot.jpeg`, `insightglobal-logo.png`, `langtons_ant.gif`, `solarsystem.gif`, `weather-app.png`, and all five root SVGs.

### Accessibility
| Gap | Where |
|---|---|
| **Skip link never becomes visible on focus** (`.sr-only` has no `:focus` override) | `page.tsx:257`, `globals.css:223` |
| **`--text-tertiary #6f7681` on paper = 4.20:1**, which fails AA for normal text. It's used for 11px mono eyebrows and meta | `globals.css:164, 259, 408, 454` |
| **Accent `#e8541a` as text on paper = 3.37:1**, which fails AA (mobile-menu active item, index numbers) | `globals.css:392, 400` |
| Featured project cards are one big `<a>` with `aria-label="Open the X project"`, which **replaces the whole card's content** for screen readers | `page.tsx:657-666` |
| `<h3>` nested inside a `<span>` (invalid; block content in phrasing content) | `page.tsx:480-481` |
| Two `<nav>` landmarks with the same label "Sections" (desktop + mobile) | `page.tsx:265, 293` |
| Decorative terminal is correctly `aria-hidden` ✅ ; focus-visible outline exists ✅ (accent outline 3.37:1 passes the 3:1 non-text minimum) ; `lang="en"` ✅ ; reduced motion ✅ | |
| CheatSheet: the search input removes the default outline in `.cs-search input:focus`. Verify that a replacement focus style is visible | `globals.css:1829` |

### SEO / meta / OG
- ✅ Solid basics: `metadataBase`, title template, description, canonical, OG + Twitter cards, robots, Person + WebSite JSON-LD, `robots.txt`, `sitemap.xml`, per-route metadata.
- ❌ All copy carries the old positioning, and the keyword list is stuffed (27 terms, including "AWO" and "open to work"). Search engines ignore `keywords`, so trim it.
- ❌ The sitemap is hand-maintained. Use `app/sitemap.ts` instead.
- ❌ The OG image is a static PNG with old copy. The OG `alt` repeats the old title.
- ⚠️ JSON-LD includes the email in plain text. That's your choice, but it is a spam magnet.
- ⚠️ PascalCase routes (`/CheatSheet/`, `/Landing/`) are unusual and case-sensitive on GitHub Pages.

---

## 6. Reuse verdict

**Keep**
- Next.js App Router with static export to GitHub Pages: a simple, free, fast setup that fits a portfolio. Upgrade to Next 16.
- The `next/font/local` self-hosting pattern and the IBM Plex Sans/Mono files (a good, clean body and mono pairing).
- The metadata, OG and JSON-LD structure in `layout.tsx` (rewrite the values, keep the shape).
- Good a11y habits already present: reduced-motion handling, focus-visible, `aria-current`, mobile menu with Escape handling, `aria-labelledby` sections.
- `/CheatSheet` (works and has some SEO value; move its data to its own file and route it as is).
- `/Landing` as a link-in-bio page (restyle it with the new system).

**Refactor**
- Extract the data arrays into a typed content layer.
- Split the home page into server components, with small client islands.
- Shared `<SiteHeader>` and `<SiteFooter>` components instead of three copies.

**Throw away**
- `globals.css` (the datasheet visual language), the Archivo display face, the unused deps, the dead workflows and scripts, the unused media, and the boilerplate README.

### Recommendation: **rebuild in place**, not a reskin
Keep the repo, the Next.js/static-export/GitHub Pages pipeline, the fonts infrastructure and the SEO scaffolding. Rebuild the **design system, components and content model from scratch**. Reasons:
1. **The visual language is the opposite of the target.** Square, inked, monochrome datasheet versus rounded, pastel, playful. A reskin would mean rewriting ~95% of a 2,332-line global stylesheet anyway, while fighting its selectors.
2. **There is no component structure to reskin.** One 675-line client page with inline data has no seams to hang a mascot, scroll scenes or lazy-loaded animation islands on.
3. **The new site needs architecture the old one lacks:** server components with client islands, code-split animation, a content model, and design tokens that both CSS and the animation code can read.
4. **The content is changing too.** Most copy is being rewritten for the new narrative, so there's little to preserve in the markup.
5. **The cost is low.** The current site is small (about 900 lines of TSX excluding cheat-sheet data), so starting fresh costs hours, not weeks, and the risky parts (deploy, fonts, metadata) are reused.
