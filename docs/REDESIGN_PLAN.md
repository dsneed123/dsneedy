# dsneedy.com: Redesign Plan

_Draft v4, 2026-12-14. Builds on [`AUDIT.md`](./AUDIT.md). No site code has been changed. v4 applies your third round of answers (see §0). All open questions are resolved._

---

## Build status (2026-12-14, branch `redesign`)

Phases 0 to 8 are implemented on the `redesign` branch (not yet merged to `master`, which deploys to dsneedy.com).

**Measured** (local build, Lighthouse 12 mobile profile, gzip server): Performance 92 to 96 · Accessibility 100 · Best practices 100 · SEO 100 · CLS 0 · TBT 40 ms.

**Deviations from the plan:**
- **JS budget:** first-load JS is ~197 KB gzipped (excluding the legacy-browser polyfill chunk), over the 160 KB target. About 125 KB of that is React 19.2 + the Next 16 runtime, a larger baseline than this plan assumed. Lighthouse still clears 90, so I left it. Next lever if needed: lazy-load the below-the-fold scenes behind static posters.
- **Hero parallax:** skipped. The hero is already busy (particles + waving TARS) and the static blobs read fine.
- **Dark "night lab" theme:** not built (post-launch, as planned).
- **Stat counters:** not built (no publishable metrics). local-agents shows its 28 agents as an animated grid instead.
- **Agent terminal** sits on the TARS project card. It's labeled as an illustrative session.
- **OG image** is a static `/og.png` route, because GitHub Pages sets content types by file extension.

---

## 0. Decisions so far

| Topic | Decision |
|---|---|
| Amazon title | **Robotics Data Collection Researcher III**, **Amazon Fauna (via Apex Systems)**. No "tech lead" |
| Hero | **Option A** ("Building the future of intelligent machines.") |
| Automation pillar | Generic Claude Code / AI-tools wording is **OK** |
| Links | **GitHub and LinkedIn** are on the site; no other social media |
| Cheat Sheets | **Removed.** `/CheatSheet/` redirects to home |
| NDA | **OK at a high level:** "I use RAG agents to debug robotics hardware." **Not OK:** anything proprietary, such as internal tool or system names, architecture, data sources, metrics (no "hours → <5 min"), dashboards (no "30+ engineers"), robot details or screenshots. The current site's agent mentions are acceptable. |
| `/Landing` | **Removed.** Redirects to home |
| Headshot | In About, next to TARS (default; easy to change) |
| Other Amazon specifics | Drop "humanoid", "98%", the promotion. Teleop data collection and SOP design are OK |
| Qualitest | **Site Lead**, client Meta, "AR/VR + robotics ML data programs" |
| Projects | Feature **local-agents**; keep **AWO** (for now) and **TARS** (the coding agent); capstone award goes in About; drop the rest |
| Social media | **None.** No TikTok/YouTube/X/Discord, and no content section |
| Availability | **Say nothing** about being open (or not) to roles |
| Email | **dlsneed1298@gmail.com** |
| Mascot name | **TARS** |
| Accent | **Light blue** (not violet); creative direction in §2.4 |

---

## 1. Positioning & narrative

**Core message:** _Building the future of intelligent machines._

**Story arc:** I work where AI meets the physical world. At Amazon Fauna I **design how robots learn**, collecting teleoperation demonstrations and writing the SOPs that make that data trustworthy. Around that, I **automate the work** with AI tools like Claude Code. On my own time I **build AI agents**: local-agents, AWO and TARS, run on my own DGX Spark.

> Every agent claim on the site is about **personal, public projects**. The Amazon section talks only about data collection, SOPs and (generically) AI-assisted automation.

**Readers and what they need to see in 30 seconds**
| Reader | Wants proof of… | Where the site proves it |
|---|---|---|
| Hiring manager, robotics/AI co. | Real robot-learning experience and rigor | Fauna section: teleop + SOPs + pipeline scene |
| Engineer on that team | Technical depth | local-agents / AWO / TARS, the DGX Spark lab, the stack |
| Company wanting automation | Can Davis turn manual work into reliable automation? | The "Automate the work" pillar, AWO, TARS |

### Hero options

**Option A: "The mission"** ✅ **CHOSEN**
> **Eyebrow:** Robot learning · AI agents · Automation
> # Building the future of intelligent machines.
> I design how robots learn through teleoperation data and the SOPs behind it, automate the work around them, and build AI agents on my own hardware. Robotics Data Collection Researcher III at Amazon Fauna (via Apex Systems).

**Option B: "The hook"**
> **Eyebrow:** Building the future of intelligent machines
> # Robots learn from demonstrations. I design them.
> I operate robots remotely to demonstrate tasks, turn those demos into clean training data, and write the playbooks that keep it consistent. Then I go home and build AI agents.

**Option C: "The two worlds"**
> **Eyebrow:** Building the future of intelligent machines
> # Teaching robots by day. Building agents by night.
> Robot-learning data at Amazon Fauna, plus open-source AI agents running on my own DGX Spark.

**CTAs:** `See the robotics work ↓` (primary) · `Résumé` · `Email me`

### Section order & draft copy

**0. Header** (sticky, slim): wordmark with a mini TARS head · Work · Projects · About · Contact · `Résumé` pill.

**1. Hero:** the chosen option. TARS waves, and sensor-dot particles drift in and settle under the accent word.

**2. What I do** (three pillar cards)
- **Design how robots learn.** I collect robot-learning data through teleoperation, operating robots remotely to demonstrate tasks, and I write the SOPs that define how that data is captured, labeled and quality-checked.
  _Mini-scene:_ TARS with a controller, and a little arm mirrors it.
- **Automate the work around them.** I use Claude Code and other AI tools to turn repetitive manual processes into automated pipelines, so people spend their time on judgment, not busywork.
  _Mini-scene:_ a pile of task cards gets sorted and zapped by tiny TARS clones.
- **Build AI agents.** On my own hardware: **local-agents** (an open-source suite of local AI agents on Ollama), **AWO** (an agentic workflow orchestrator) and **TARS** (an autonomous coding agent), tested on my own DGX Spark.
  _Mini-scene:_ a terminal line resolves to ✓.

**3. Featured: Robotics @ Amazon Fauna** (the centerpiece)
> **Robotics Data Collection Researcher III · Amazon Fauna (via Apex Systems)**
> Robots don't learn from code alone. They learn from examples. My job is to make those examples good, consistent and useful. I demonstrate tasks through teleoperation, then clean and analyze the data with Python and ROS 2, and I write the SOPs that define how training data gets captured, labeled and quality-checked, so robots can learn complex tasks.

- **Four "what I do" cards** (qualitative, no metrics): *Teleop demonstrations* · *Data cleaning & analysis (Python, ROS 2)* · *Collection SOPs* · *AI-assisted debugging*: "I use RAG agents to debug robotics hardware." (Use exactly this level of detail: no internal names, architecture or metrics.)
- **Teleop scene → scroll scene "How a robot learns"** (§2.2): SOP → Teleop capture → QA → Training → Deployed robot. A caption reads: _"A general picture of robot learning, not a depiction of Amazon systems."_
- Stack chips: Python · ROS 2 · Teleoperation · Data QA · RAG

**4. Projects**
- **local-agents** (featured): an open-source suite of AI agents that run entirely on your machine through Ollama. It detects your installed models and picks the best one for each role. Link to GitHub.
  - **Spotlight terminal:** an animated session of a local agent working through a task. It's your public project, so it's safe to show real-looking commands.
- **TARS**: an autonomous coding agent that pulls tasks from GitHub issues, writes and tests the change, reviews its own diff and opens the PR. (Yes, the mascot is named after it. See §2.1.)
- **AWO**: an agentic workflow orchestrator. Watch a page, a price or a channel, let AI decide what matters, and get a message. awo.so.
- **The DGX Spark lab**: I run local models on my own DGX Spark to test agents without cloud costs. A light card for now.

**5. About** (short, human, with the headshot next to TARS)
> I'm Davis, a Seattle-area engineer and Gonzaga CS grad ('25) with concentrations in software development, security and philosophy. That last one matters more than you'd think. Teaching machines is mostly about deciding what "good" looks like and writing it down clearly.
>
> Before Fauna I was a Site Lead at Qualitest, supporting Meta's AR/VR and robotics ML data programs, and before that a software engineer and front-end developer. At Gonzaga my senior design team won Best Senior Design CS Project (2025).

A compact **path timeline** (Amazon Fauna → Qualitest → PIVOT → Gonzaga) and a **stack** strip follow.

**6. Contact**
> **Let's build something that thinks.**
> Robot learning, AI agents, automation. If you're working on any of it, I'd like to hear about it. Email is the fastest way to reach me.
> `dlsneed1298@gmail.com` · Résumé · GitHub · LinkedIn

The footer has TARS waving goodbye. There is no availability badge or "open to work" text anywhere.

**Not included anywhere:** proprietary Amazon details (internal names, architecture, metrics, dashboards, screenshots); robot hardware details or images; social media; availability status; "freelance web developer"; Xoia.

---

## 2. Visual direction: friendly-futuristic, "cool morning lab"

**Mood:** a bright robotics lab at 9am. Crisp cool-white surfaces, sky-blue light everywhere, pastel equipment, and one warm apricot spark (TARS's sensor dot) that makes the blue feel alive. Rounded everything, chunky headings, springy motion. Friendly, not cold sci-fi.

### 2.1 The mascot: **TARS**

**Name note ⚠️:** "TARS" is also the name of your coding-agent project (nice tie-in: the mascot can be "the face of" your agents) and of a well-known robot from the film _Interstellar_. Using the name is fine, but the design must stay **clearly unlike the film robot** (which is a tall rectangular monolith of articulated slabs). Ours is round, small and pastel, as below. I'd also avoid any monolith or slab gags in copy.

**Design (original, built from simple geometry):**
- **Head:** a soft squircle in **sky blue** with a slightly deeper blue rim.
- **Face:** no screen panel. Two **round white eyes with navy pupils** sit directly on the head, with sky-blue **eyelids** for blinks and **peach cheek LEDs** that glow when happy.
- **Antenna:** a short stalk topped by the signature **apricot sensor dot**. It pulses when TARS is "recording" a demonstration.
- **Body:** a small rounded trapezoid in **cloud white** with a mint chest status light.
- **Arms:** a stubby left arm. The right arm is a two-segment **gripper arm** used for waving and holding the controller.
- **Base:** a single ball-wheel. TARS bobs on it.
- **Build:** about 20 hand-authored SVG paths, each part in its own `<g>`. Target under 6 KB inline.

**Deliberately not:** rectangular or monolith body, egg shape, visor or binocular eyes, a single eye, a dome head, treads.

**Behaviors**
| Behavior | Trigger | Implementation | Reduced motion |
|---|---|---|---|
| Blink | Random every 3 to 6 s | Eyelid `scaleY` spring | Eyes stay open |
| Eye-follow cursor | Pointer move (desktop only) | Pupils translate ≤ 3px; rAF-throttled; only while in view | Off (eyes centered) |
| Wave | Hero load, footer in view | Gripper-arm rotate keyframes ×2 | Static raised arm |
| Hover react | Hover on TARS or its card | Squash-and-stretch + cheek glow + antenna wiggle | Cheek glow only |
| Recording | Teleop scene | Sensor dot pulses | Static glow |
| Poses | Per section | Thinking, holding controller, typing, celebrating | Static pose |

### 2.2 Animation ideas, evaluated

| Idea | Verdict | Notes |
|---|---|---|
| **Hero particles** | ✅ **Pick, light version** | The H1 renders immediately (it's the LCP element). 40 to 60 sensor dots (about 20 on mobile) drift in and settle into a glow under the accent word, then stop. |
| **Teleoperation moment** | ✅ **Pick, centerpiece** | TARS holds a controller; a generic 2-link arm mirrors it to stack a block. Each demo pops an apricot data point that flies into the pipeline. The arm must not resemble Fauna hardware. |
| **Scroll-driven learning pipeline** | ✅ **Pick** | Desktop: a sticky stage. SOP (clipboard) → Teleop (controller) → QA (magnifier; bad points bounce out) → Training (points become a mesh) → Deployed (the arm does it alone; TARS cheers). Mobile: a vertical stepper with no pinning. Captioned as a general illustration. |
| **Agent terminal** | ✅ **Pick, moved to Projects** | Now shows **local-agents/TARS** (your public work), not Amazon. DOM text plus a typing effect. Cheap and high-signal. |
| **Automation swarm** | ✅ **Pick, small** | Inside pillar 2 only. Plays once on view and replays on hover. |
| **Stat counters** | ⚠️ **Downgraded** | There are no publishable Amazon metrics. Use only public project facts (e.g. "28 agents" in local-agents), or skip counters entirely. |
| **Squishy card hovers** | ✅ **Pick** | A spring `scale(1.02)` + 1° tilt + shadow lift. Under reduced motion, only the shadow changes. |
| **Gentle parallax** | ⚠️ **Hero only** | Two layers, at most 12px. |
| **Page-transition wipe** | ⏸ **Defer** | Use native View Transitions when project detail pages exist. |
| 3D (R3F/Three.js) | ❌ **Skip** | 150 KB+ gzipped and GPU-heavy; a 2D SVG TARS is cuter. |

### 2.3 Library stack

**Recommendation: Motion (`motion/react`) as the only animation library, plus a hand-authored SVG mascot, plus CSS for everything simple.**

| Option | Use for | Approx. gzipped cost* | Verdict |
|---|---|---|---|
| **Motion** with `LazyMotion` + `m` | Springs, hover, `useScroll`/`useTransform`, `useInView`, `AnimatePresence` | ~5 KB initial; +~15 KB `domAnimation` (≈25 KB `domMax`), lazy | ✅ Primary |
| **Inline SVG TARS** | Mascot | ~6 KB markup | ✅ Full control over cursor tracking; themable with CSS vars |
| CSS transitions/keyframes | Blink idle, buttons, glows | 0 | ✅ Use first |
| GSAP + ScrollTrigger | Complex pinned timelines | ~25 KB + ~12 KB | ⏸ Fallback only, if the Motion pipeline gets janky |
| Rive | State-machine mascot | ~100 KB+ incl. WASM | ❌ The runtime outweighs the page |
| Lottie | Pre-baked animations | ~60 KB | ❌ Can't react to the cursor |
| Three.js / R3F | 3D | 150 KB+ | ❌ |

_* Approximate; verify with `@next/bundle-analyzer`._

**Budget:** home-page first-load JS **≤ 160 KB gzipped** (118 KB today). Every scene is a separate chunk loaded via `next/dynamic` as its section nears the viewport.

### 2.4 Design tokens

#### Palette: "cool morning lab"
One confident accent: **Signal Sky**, a light blue used as a *fill* (buttons, highlights, TARS's head) with navy text on it. Light blue is too pale to be readable *as text*, so links and accent text use its deep partner, **Deep Sky**. A single warm **apricot** is reserved for TARS's sensor dot and data points. It makes the blue pop and becomes the visual thread for "data".

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#F7FAFC` | Page (cool cloud white) |
| `--surface` | `#FFFFFF` | Cards |
| `--ink` | `#14233A` | Headings, body (deep navy) |
| `--ink-2` | `#3D4F66` | Secondary text |
| `--ink-3` | `#56677D` | Meta and captions (the lowest text tier) |
| `--accent` | `#7CC8FF` | **Signal Sky.** Primary buttons, highlights, TARS head. **Fill only.** |
| `--accent-soft` | `#A8DBFF` | Hover fill, glows |
| `--accent-ink` | `#1A5FA8` | **Deep Sky.** Links, accent text, focus ring |
| `--spark` | `#FF9A62` | Apricot: sensor dot, data points. Decorative, or a fill with ink text |
| `--sky` | `#DCEFFF` | Pastel surface: "learn" pillar, featured panel |
| `--mint` | `#D4F5E6` | Pastel surface: "automate" pillar, QA stage |
| `--peach` | `#FFE3D3` | Pastel surface: cheeks, warm highlights |
| `--butter` | `#FFF2C2` | Pastel surface: data-point glow |
| `--lilac` | `#ECE6FF` | Pastel surface: "agents" pillar (sparingly) |
| `--ok` | `#0E7A55` | Success text |
| `--err` | `#B42634` | Error text |

#### Contrast-checked pairs (WCAG 2.x, computed)
| Foreground | Background | Ratio | Allowed for |
|---|---|---|---|
| `--ink` | `--bg` | **15.05** | All text |
| `--ink-2` | `--bg` | **7.99** | All text |
| `--ink-3` | `--bg` / `--surface` | **5.52 / 5.78** | All text |
| `--ink` | `--accent` (Signal Sky) | **8.69** | Primary button label |
| `--ink` | `--accent-soft` | **10.70** | Hover-state label |
| `--accent-ink` | `--bg` | **6.17** | Links, accent text |
| `--accent-ink` | `--sky` | **5.49** | Accent text on sky panels |
| `#FFFFFF` | `--accent-ink` | **6.47** | Secondary "deep" button |
| `--ink` | sky / mint / peach / butter / lilac | **13.40 / 13.52 / 12.91 / 14.07 / 13.02** | All text on pastels |
| `--ink-2` | `--sky` | **7.11** | Secondary text on sky |
| `--ink` | `--spark` | **7.55** | Text on apricot chips |
| `--ok` / `--err` | `--bg` | **5.09 / 6.13** | Status text |
| `--accent` as text | `--bg` | 1.73 ❌ | **Never.** Signal Sky is a fill only |

#### Dark theme ("night lab", post-launch)
`--bg #0F1726` · `--surface #1A2436` · `--ink #EEF4FA` (16.19) · `--ink-2 #A9B8CB` (8.89) · `--accent #7CC8FF` (**9.88 as text** on the dark bg, so in dark mode Signal Sky *can* be the text accent; `#0F1726` label on it = 9.88). Pastels become 12%-opacity tints.

#### Type
- **Display (chunky, friendly):** **Bricolage Grotesque** (variable, OFL) at 700 to 800. Self-host and subset to Latin.
- **Body:** **IBM Plex Sans** (already self-hosted).
- **Mono:** **IBM Plex Mono 400/500** (already self-hosted; drop 600).

| Token | Size (mobile → desktop) | Line height | Weight |
|---|---|---|---|
| `display` | `clamp(2.5rem, 1.6rem + 4.5vw, 5rem)` | 1.02 | 800 |
| `h1` | `clamp(2rem, 1.4rem + 3vw, 3.5rem)` | 1.08 | 800 |
| `h2` | `clamp(1.625rem, 1.3rem + 1.6vw, 2.5rem)` | 1.12 | 750 |
| `h3` | `1.25rem → 1.5rem` | 1.25 | 700 |
| `lede` | `1.125rem → 1.3125rem` | 1.5 | 400 |
| `body` | `1rem → 1.0625rem` | 1.6 | 400 |
| `small` | `0.875rem` | 1.5 | 400/500 |

Only the display font and Plex Sans regular are preloaded.

#### Radius · shadow · spacing
- **Radius:** `--r-sm 10px` · `--r-md 18px` · `--r-lg 28px` · `--r-xl 40px` · `--r-pill 999px`.
- **Shadows** (soft, navy- and blue-tinted):
  - `--shadow-1: 0 1px 2px rgb(20 35 58 / 6%), 0 2px 8px rgb(20 35 58 / 5%)`
  - `--shadow-2: 0 4px 12px rgb(20 35 58 / 8%), 0 12px 32px rgb(26 95 168 / 10%)`
  - `--shadow-3: 0 12px 24px rgb(20 35 58 / 10%), 0 24px 64px rgb(26 95 168 / 16%)` (hover lift)
  - Focus: a `2px solid var(--accent-ink)` outline + a `0 0 0 6px rgb(124 200 255 / 45%)` halo.
- **Spacing:** 4px base: `4 8 12 16 24 32 48 64 96 128`. Section padding is `clamp(64px, 10vw, 128px)`.

#### Motion tokens
| Token | Value | Use |
|---|---|---|
| `--dur-instant` | 100ms | Press feedback |
| `--dur-fast` | 180ms | Hover |
| `--dur-base` | 280ms | Reveals, menus |
| `--dur-slow` | 520ms | Section entrances |
| `--dur-scene` | 1200 to 2400ms | Scene steps |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Default entrances |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Scene transitions |
| `--ease-squish` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | The "cute" overshoot |
| `spring.bouncy` | `{ stiffness: 420, damping: 18, mass: 0.8 }` | TARS reactions, card squish |
| `spring.soft` | `{ stiffness: 180, damping: 24 }` | Pupils, settling particles |
| `stagger` | 60ms | Lists |

### 2.5 Non-negotiables and how each is met
| Requirement | How |
|---|---|
| **`prefers-reduced-motion`** | A `useMotionPref()` hook + `MotionConfig reducedMotion="user"`. Calm fallback: static TARS poses, the pipeline as a static 5-step diagram, the terminal showing the finished transcript, no parallax or particles. |
| **60fps on mid-range laptops** | `transform`/`opacity` only. One rAF loop, paused off-screen. Scenes pause via IntersectionObserver. Particle cap of 60 (20 on mobile or when `hardwareConcurrency ≤ 4`). Profile at 4× CPU throttle. |
| **Lighthouse Perf ≥ 90, A11y ≥ 95** | LCP = H1 text. Build-time AVIF/WebP. Two preloaded fonts. Lazy scenes. Lighthouse CI gate in Actions (mobile). |
| **Mobile-first** | Authored from 360px up. Stepper instead of a pinned scene. No eye-tracking on touch. Tap targets ≥ 44px. |
| **Lazy-load heavy animation** | `next/dynamic({ ssr: false })` + an in-view trigger; a static SVG poster in the SSR HTML. |
| **No layout shift** | Fixed `aspect-ratio` scene containers, `next/font` fallback metrics, image dimensions. Target CLS = 0. |

---

## 3. Build plan

### 3.1 Decision: **rebuild in place** (see AUDIT §6)
Same repo, same Next.js static export to GitHub Pages. New design system, components and content layer, built on a `redesign` branch.

### 3.2 Stack changes
- Next **15.1 → 16.x**, React and TS latest; `engines` + `.nvmrc` (Node 22).
- **Tailwind v4** with `@theme` reading `tokens.css`.
- Add: `motion`, `zod`, `@next/mdx` + `gray-matter`, `sharp` (dev), `@lhci/cli`, ESLint 9 flat config.
- Remove: MUI ×3, emotion ×2, styled-components, swiper, react-toastify(+types), gh-pages, Archivo, Plex Mono 600, the dead workflows, and unused media.

### 3.3 File and component architecture
```
src/
  app/
    layout.tsx                 fonts, metadata, JSON-LD, <MotionProvider>
    page.tsx                   SERVER component composing sections
    Landing/page.tsx           redirect-only page → / (meta refresh + canonical), noindex
    CheatSheet/page.tsx        redirect-only page → / (meta refresh + canonical), noindex
    projects/[slug]/page.tsx   (later) MDX write-ups
    opengraph-image.tsx        build-time OG image (TARS + headline)
    sitemap.ts, robots.ts, not-found.tsx (confused TARS)
  components/
    layout/   SiteHeader, SiteFooter, Section, Container, SkipLink
    ui/       Button, Card (squishy), Chip, Pill, Icon
    mascot/   Tars.tsx · useEyeTracking.ts · useBlink.ts · poses.ts
    scenes/   HeroParticles · TeleopScene · LearningPipeline · AgentTerminal · AutomationSwarm
              (each = static <XPoster/> + lazy client <X/>)
    sections/ Hero · Pillars · FeaturedFauna · Projects · About · Contact
  content/
    site.ts          name, email, résumé URL, GitHub, LinkedIn
    hero.ts          pillars.ts   experience.ts
    fauna.ts         ALL public Amazon copy, in one reviewable file
    projects/*.mdx   one file per project
  lib/      content.ts (loaders + zod), motion.ts, useMotionPref.ts, useInViewOnce.ts
  styles/   tokens.css, globals.css
scripts/optimize-images.mjs
```

### 3.4 Content model
Projects are MDX with zod-validated frontmatter. Adding one means adding a single file:

```yaml
# content/projects/local-agents.mdx
---
title: local-agents
summary: Open-source suite of AI agents that run entirely on your machine via Ollama.
role: Creator
year: 2026
status: active          # active | shipped | archived
featured: true
order: 1
tags: [Python, Ollama, Agents]
links:
  repo: https://github.com/dsneed123/local-agents
cover: /media/projects/local-agents.png   # optional
coverAlt: Terminal running several local agents side by side
mascotPose: typing
---
Optional long-form write-up (later renders at /projects/local-agents).
```

The starting files are `local-agents.mdx`, `tars.mdx` and `awo.mdx` (set to `status: active`; flip AWO to `archived` to hide it when you're ready). A bad file fails the build. All Amazon wording lives in `content/fauna.ts`, so you can review it in one place before merge.

### 3.5 Phased implementation checklist
Each phase is one small PR with screenshots or a Lighthouse report.

**Phase 0: Cleanup & upgrade**
- [ ] Resolve the uncommitted `page.tsx`/`globals.css` changes; branch `redesign`
- [ ] Next 16 / React / TS; ESLint 9; `lint` script
- [ ] Remove unused deps, workflows and media; clean `npm audit`
- [ ] Image script; replace the 7.4 MB headshot
- [ ] Lighthouse CI + bundle analyzer

**Phase 1: Tokens + layout shell**
- [ ] Tailwind v4 + `tokens.css` + fonts
- [ ] SiteHeader (visible skip link), SiteFooter, Section, Container
- [ ] Button, Card, Chip, focus styles; `/dev/kitchen-sink`
- [ ] `useMotionPref`, `MotionProvider`

**Phase 2: Hero + TARS**
- [ ] TARS SVG + poses + blink/eye-tracking/wave/hover + reduced-motion variants
- [ ] Hero + HeroParticles; verify LCP = H1 and CLS = 0

**Phase 3: Pillars + Fauna centerpiece**
- [ ] Pillars + AutomationSwarm
- [ ] FeaturedFauna (from `content/fauna.ts`) → **your NDA review checkpoint**
- [ ] TeleopScene → LearningPipeline (sticky on desktop, stepper on mobile)
- [ ] Performance profile at 4× throttle

**Phase 4: Projects**
- [ ] MDX + zod loader; Projects grid; AgentTerminal (local-agents/TARS)

**Phase 5: About, contact, secondary pages**
- [ ] About + timeline + stack; Contact
- [ ] Delete the links and cheat-sheet pages (and the cheat-sheet data); leave `/Landing/` and `/CheatSheet/` as redirects to home; remove both from the sitemap
- [ ] `not-found`

**Phase 6: Polish, perf, a11y**
- [ ] Keyboard and screen-reader passes, axe clean, reduced-motion review
- [ ] Lighthouse ≥ 90/95 on mobile for all routes; bundle within budget
- [ ] (Optional) dark "night lab"

**Phase 7: SEO + OG**
- [ ] New metadata and JSON-LD (`jobTitle: Robotics Data Collection Researcher III`, no agent/RAG claims about Amazon, `sameAs`: GitHub, LinkedIn, awo.so, tarsai.dev; trim keywords; no `seeks` field)
- [ ] `opengraph-image.tsx`; `sitemap.ts`/`robots.ts`

**Phase 8: Deploy**
- [ ] Update the Pages workflow (Node 22, LHCI gate); merge to `master`
- [ ] PageSpeed check on the live URL; LinkedIn Post Inspector; Search Console sitemap

### 3.6 Risks
| Risk | Mitigation |
|---|---|
| **NDA**: the Amazon section drifts into proprietary detail | Amazon copy isolated in `content/fauna.ts`, limited to the approved high-level wording; the debug terminal animation stays in Projects (personal agents), not Fauna; pipeline captioned as a general illustration; you review in Phase 3 |
| TARS name/likeness association with the film robot | Original round design (§2.1); no film references in copy |
| Light blue reading washed-out | Signal Sky is fill-only with navy text; Deep Sky carries text and links; apricot spark adds warmth |
| Animation scope creep | Scenes are independent islands; launch with static posters if needed |
| Performance regressions | Bundle budget + LHCI gate; Motion only |
| Breaking old `/Landing/` and `/CheatSheet/` links (e.g. in bios) | Both become redirect pages to home |

### 3.7 Open questions
None. Next step: Phase 0 (cleanup & upgrade), once you approve.
