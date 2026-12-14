# DESIGN.md — Youssef FATIMI Portfolio (`pfe-scout/portfolio`)

> **Clean-room Editorial Paper & Print Architecture**  
> Grounded in a live browser UI/UX & animation audit (`1440×900` & `390×844`, Light & Dark modes) and tailored 100% to Youssef FATIMI's INSEA Rabat, Orange Maroc, and Cloud/DevOps/Networking profile.

---

## 1. Architecture & Build Target

- **Framework:** Next.js (App Router, `output: 'export'` pure static build — zero cold starts, no custom `server.js`, deployable to Cloudflare Pages, Vercel, or GitHub Pages).
- **Styling:** Tailwind CSS v4 utilities + custom CSS design tokens in `src/app/globals.css` (no bloated component libraries).
- **Motion & Canvas:**
  - Custom lightweight **ScrollCraft** `requestAnimationFrame` hook publishing normalized section progress `--sc-p ∈ [0, 1]` and driving `[data-sc-cue]` reveals.
  - Dedicated **3D Portrait Flip** `requestAnimationFrame` + `ResizeObserver` controller with exponential damping.
  - **Hero WebGL Fragment Shader** background canvas (repeating text-matrix atlas with FBM cloud drift + pointer ripples).
  - **Dual-Layer 2D `<canvas>` Footer Scene** (with `{ willReadFrequently: true }` if pixel reads are ever used) wrapped in an interactive pause/resume `<button>`.
  - Native HTML `<dialog>` (top-layer modal navigation) and `<details>` (accessible collapsible project disclosures).
  - Full `prefers-reduced-motion: reduce` support across every animation loop and CSS transition.
- **Bilingual EN / FR System:**
  - Live `EN` / `FR` toggle stored in React state + `localStorage['portfolio-lang']`.
  - Translates all UI copy, headings, case studies, timeline entries, and accessibility labels.
  - One-click CV download dynamically resolves to:
    - **FR:** `/cv/CV_Youssef_FATIMI.pdf` (copied from `../cv/CV_Youssef_FATIMI.pdf`)
    - **EN:** `/cv/CV_Youssef-FATIMI_INSEA_eng.pdf` (copied from `../cv/CV_Youssef-FATIMI_INSEA_eng.pdf`)

---

## 2. Exact Design Tokens

### 2.1 Typography (`Space Grotesk`)
- **Primary Font Family:** `Space Grotesk` via `next/font/google` (`weights: ['300', '400', '500', '600', '700']`, `display: 'swap'`), fallback stack `Arial, sans-serif`.
- **Rendering Rules:**
  - `-webkit-font-smoothing: antialiased`
  - `text-rendering: optimizeLegibility`
  - `font-synthesis-weight: none`
  - `text-wrap: balance` on `h1, h2, h3`

| Role / Element | Selector | Font Size | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **Hero Display H1** | `.hero-display-title` | `min(13vw, 24svh, 184px)` | `900` | `0.9` | `-0.035em` |
| **Bio Display H2** | `.bio-introduction h2` | `clamp(64px, 6.6vw, 96px)` | `700` | `0.98` | `-0.04em` |
| **Section H2** | `h2` (`#skills`, `#projects`, `#experience`, `#contact`) | `clamp(44px, 5.3vw, 76px)` | `600` | `1.0` | `-0.02em` |
| **Skills Column H3** | `.skills-specimen h3` | `clamp(28px, 2.7vw, 38px)` | `600` | `1.12` | `-0.035em` |
| **Timeline Stop H3** | `.journey-stop h3` | `clamp(22px, 1.9vw, 28px)` | `600` | `1.12` | `-0.03em` |
| **Case Study Summary** | `.case-study-summary` | `clamp(18px, 1.7vw, 23px)` | `400` | `1.5` | `-0.02em` |
| **Case Study H4 / H5** | `.case-study-section h4` / `.case-study-delivery h5` | `23px` / `16px` | `600` | `1.2` / `1.4` | `-0.02em` / inherit |
| **Body Default** | `body` | `16px` | `400` | `1.6` | `-0.015em` |
| **Navbar Wordmark** | `a.wordmark` | `22px` | `650` | `1.6` | `-0.04em` |
| **Nav Modal Primary** | `.nav-menu-primary a` | `clamp(60px, 9svh, 88px)` | `500` | `1.15` | `-0.04em` |
| **Nav Modal Secondary** | `.nav-menu-secondary a` | `17px` | `400` | `1.6` | `-0.015em` |
| **Primary CTA** | `.bio-projects` | `16px` | `600` | `1.6` | `-0.025em` |
| **Form Submit** | `button.draft-button` | `15px` | `600` | `1.6` | `-0.015em` |
| **Form Inputs** | `.contact-form input, textarea` | `17px` | `400` | `1.5` | `-0.015em` |
| **Footer Finale Heading** | `.footer-finale-heading p` | `clamp(26px, 3vw, 42px)` | `500` | `1.15` | `-0.03em` |
| **Footer Watermark (`YOUSSEF.`)** | `.footer-crowd-name` | `clamp(72px, 18.5vw, 310px)` (mobile `21vw`) | `800` | `1.0` | `-0.04em` |
| **Footer Small / Top Link** | `.footer-scene-bottom small` / `>a` | `12px` (readable min >= `12px`) | `400` | — | — |

### 2.2 Color Palette (`[data-theme="light"]` & `[data-theme="dark"]`)
Theme state is controlled via `document.documentElement.dataset.theme` (`"light"` | `"dark"`), persisted in `localStorage['portfolio-theme']`, with an inline `<script>` in `<head>` / top of `<body>` preventing FOUC.

| Token | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--sc-canvas` | `#f7f4f0` | `#171716` | Page background (warm off-white / warm charcoal) |
| `--sc-surface` | `#eeede9` | `#232321` | Cards, folder paper previews, diagram panels |
| `--surface-strong` | `#e3e2dd` | `#30302c` | Portrait placeholder surface, elevated panels |
| `--accent-wash` | `#e4e3de` | `#35352f` | Subtle hover/pill washes |
| `--line` | `#deddd8` | `#3b3b36` | Hairline borders, section dividers, icon button borders |
| `--sc-ink` | `#141414` | `#f5f4f0` | Primary headings, body text, solid CTAs, SVG wave |
| `--sc-ink-soft` | `#5b5a57` | `#bdbcb6` | Muted captions, labels, body paragraphs, input underlines |
| `--sc-accent` | `#141414` | `#f5f4f0` | `accent-color`, `caret-color`, active pills |
| `--sc-accent-ink` | `#f8f7f4` | `#171716` | Text on inverted solid buttons/badges |
| `--sc-hairline` | `color-mix(in oklab, var(--sc-ink) 12%, transparent)` | auto-adapts | Subtle hairline borders |
| `--sc-hairline-strong` | `color-mix(in oklab, var(--sc-ink) 22%, transparent)` | auto-adapts | Stronger hairline borders |
| `--image-shadow` | `0 16px 40px -22px #14141430` | inherited | Portrait / card elevation |

**Intentional Fixed-Contrast Chrome:**
- **Floating Navbar Pill:** `#141414` background, `#f8f7f4` text (subtle hairline border in dark mode); menu button `#f8f7f4` fill with `#141414` ellipsis ink.
- **Navigation Modal (`<dialog>`):** `#fafafa` background, `#111111` ink in both light & dark modes (editorial contrast sheet).
- **Footer:** `#000000` background, `#f8f7f4` ink, `#b5b5b5` muted text, `#282828` bottom rule; `#ffffff` interactive stage with `#ececec` giant watermark.

### 2.3 Spacing, Texture & Easing Tokens
- `--gutter: clamp(24px, 9vw, 130px)`
- `--section-space: clamp(80px, 8vw, 120px)`
- `--ease: cubic-bezier(.22, 1, .36, 1)`
- `--sc-ease-out: cubic-bezier(.23, 1, .32, 1)`
- `--sc-ease-in-out: cubic-bezier(.77, 0, .175, 1)`
- `--sc-ease-drawer: cubic-bezier(.32, .72, 0, 1)`
- **Paper Grain Overlay:** Procedural inline SVG fractalNoise (`feTurbulence`) repeating overlay at low opacity (`0.035` light / `0.045` dark, `pointer-events: none`, `z-index: 40`) — zero external copyrighted PNG assets.

---

## 3. Complete 14-Item Animation & Micro-Interaction Blueprint

| # | Animation / Interaction | Trigger | Target Element(s) | Animated Properties | Timing / Easing / Math | Reduced Motion & Mobile |
| :- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Hero WebGL Text-Matrix Clouds & Ripples** | Continuous rAF + pointer move/click | Hero `<canvas>` (WebGL2/WebGL1 shader) | Uniforms `time`, `drift`, 4-octave FBM `clouds()`, `waves[12]`, `trail[8]`, `hoverInk` | 60fps GLSL fragment shader over repeating name/role texture atlas | Single column on mobile; pointer ripples fine-pointer only; static frame when reduced motion |
| 2 | **Terminal Blinking Caret** | In-viewport (`IntersectionObserver`) + tab visibility | `.terminal-caret` | `opacity` step blink | CSS keyframes, `data-running="true\|false"` pauses offscreen/hidden | Disabled under `prefers-reduced-motion: reduce` |
| 3 | **3D Portrait Journey & B&W→Color Flip** | Scroll (`scrollY`) | `.portrait-card` (`.portrait-face-front` `grayscale(1)` / `.portrait-face-back` color) | `perspective(1200px) translate(dx*(1-h), dy*(1-h)) scale(sx, sy) rotateY(180*smooth)deg`, `border-radius: 9px → 16px` | `u = clamp((scrollY - startY)/travelDist, 0, 1)`; `h += (u - h) * (1 - Math.exp(-dt / tau))` (`tau = 65ms` desktop, `100ms` mobile); `smooth = h*h*(3-2*h)` | Active on mobile (`390px`); snaps cleanly to static images under reduced motion |
| 4 | **Navbar Wordmark Scroll Rotation** | Scroll (`scrollY`) | `.wordmark-text` | `transform: rotate(...)` | Continuous scroll-coupled angle (`0deg` at top → gentle tilt mid-page → inverted near footer) | Disabled under reduced motion |
| 5 | **Wave Icon & Text Hover Slide** | Hover / focus-visible | `.wave-target` (theme btn, menu btn, CTAs, copy email, links) | `.wave-icon-track` vertical `translateY(-50%)` revealing twin glyph | `transition: transform 0.24s var(--sc-ease-out)` | Fine-pointer hover; instant under reduced motion |
| 6 | **Blurred Nav Modal & Char-Split Reveal** | Click menu trigger / Close / `Escape` | `dialog#navigation-panel`, `::backdrop`, `.nav-menu-piece` | `--nav-backdrop-opacity`, `backdrop-filter: blur(16px)`, staggered character `translateY` + `opacity` | Native `<dialog>.showModal()` + staggered per-char CSS transition (`delay: i * 14ms`), focus moves to Close button & restores to trigger | Full-height `border-radius: 24px` sheet on mobile |
| 7 | **ScrollCraft Section Cue Reveals** | Scroll (`--sc-p` per section) | `[data-sc-cue]` inside `#biography`, `#skills`, `#projects`, `#experience`, `#contact` | `opacity`, `translateY` rise | ScrollCraft rAF loop publishing `--sc-p`; thresholds tuned earlier on mobile so content is crisp on entry | Translation collapsed under reduced motion; opacity preserved |
| 8 | **Project Folder 3D Flap & Paper Fan** | Hover / focus | `.project-folder` front pocket & 2–3 inner sheets | Front pocket `rotateX(-14deg)` 3D tilt; inner sheets `translateY` upward + `rotateZ` fan-out | CSS 3D transforms (`260ms var(--ease)`) | Hover-only on fine pointers; tap expands on touch |
| 9 | **Project Panel Inline Expand & Focus Scroll** | Click folder card / `X` close | `#project-details-panel` | Mount/unmount + `scrollIntoView({ behavior: 'smooth', block: 'start' })` (`scroll-margin-top: 120px`) + focus | React state (`aria-expanded`), smooth scroll + focus management | **Improved over ref:** On `<=700px` mobile, expands directly beneath the tapped card |
| 10 | **Interactive Architecture Diagram Toggle** | Click layer/flow buttons (`aria-pressed`) | Diagram buttons, SVG branch strokes, node borders, `aria-live="polite"` caption | Button active inversion, SVG connector highlight, node card border, live explanatory caption | CSS transitions + React state | Same 2-branch diagram fits cleanly inside `390px` |
| 11 | **Wavy SVG Timeline Scroll Drawing** | Scroll (`#experience` progress) | Timeline foreground SVG `<path>` | `stroke-dashoffset` solid `--sc-ink` path scrubbing over dashed rail | Continuously scrubbed by `--sc-p` | Desktop 5-col horizontal sine wave → Mobile left-gutter vertical S-curve |
| 12 | **Form Input Focus & CTA Hover** | Focus / hover | `.contact-form input, textarea`, `.draft-button`, `.bio-projects` | `border-color`, `background-color`, `color`, subtle `translateY` | `0.18s ease` | Full-width stacked form on mobile |
| 13 | **Copy Email Feedback** | Click `button.copy-email` | Copy button icon + `[role="status"][aria-live="polite"]` | `navigator.clipboard.writeText` + checkmark swap + live region status | Async clipboard + 2.2s reset timer | `44×44px` touch target |
| 14 | **Illustrated Interactive Footer Scene** | Continuous rAF; click `<button>` stage to pause/resume | `.footer-crowd-back` & `.footer-crowd-front` `<canvas>` | Original 2D depth-layered procedural network-nodes / silhouettes gliding behind & in front of central subject | Dual 2D `<canvas>` rAF loop; click toggles `aria-pressed` & accessible label | Scales to `min-height: clamp(320px, 48svh, 420px)`, `touch-action: pan-y pinch-zoom` |

---

## 4. Section-by-Section Content Mapping (Youssef FATIMI — Bilingual EN/FR)

### 4.1 Floating Pill Header & Blurred `<dialog>` Navigation Modal
- **Floating Pill (`top: 30px`, centered, `width: min(360px, calc(100% - 32px))`, `height: 60px`, `border-radius: 9999px`):**
  - Left: `"Youssef"` scroll-rotating wordmark (`22px`, `650`).
  - Right controls:
    1. Compact `EN / FR` toggle button (high-contrast pill text inside navbar).
    2. Theme toggle (`32×40px`, Moon/Sun SVG with wave-icon hover slide).
    3. Menu trigger (`44×36px`, `#f8f7f4` fill, `#141414` ellipsis dots, `border-radius: 8px`).
- **Blurred `<dialog>` Nav Modal:**
  - Right-anchored white `#fafafa` card (`width: min(680px, 100vw - 48px)`, `height: min(900px, 100dvh - 48px)`, `border-radius: 24px`).
  - **Primary Links:** `Projects` / `Projets`, `About` / `À propos`, `Contact` (char-split animation).
  - **Secondary Links:** `Skills` / `Compétences`, `Experience` / `Parcours`, `Download CV (PDF)` / `Télécharger CV (PDF)`, `LinkedIn`, `GitHub`.
  - **Modal Footer:** `youssef.ftaymi@gmail.com` + circular `#111` GitHub & LinkedIn buttons.

### 4.2 Section 1 — Hero + 3D Portrait + Biography (`#about`)
- **WebGL Text-Matrix Background:** Repeating grid of `"Youssef Fatimi | Data & Software Engineering student"`.
- **Hero Display H1:** `< DEVOPS & CLOUD />` (EN) / `< DEVOPS & CLOUD />` (FR), overlapping top edge of bottom-centered B&W portrait (`aspect-ratio: 20/23`, `9px` radius).
- **Portrait Asset Strategy:** Uses `/portrait.jpg` when provided (`public/portrait.jpg`); ships with an editorial monochrome architectural fallback graphic/silhouette frame (`object-cover`) so layout and 3D flip work identically until Youssef drops his photo.
- **Hero Corner Anchors:** `©2026` (bottom-left) and blinking terminal `{{ /DEVOPS, CLOUD & NETWORKING| }}` (bottom-right).
- **Biography (`#biography`, 3-column desktop / 1-column mobile):**
  - *Left:* H2 `"Hi, I'm Youssef."` / `"Salut, moi c'est Youssef."`, subtitle `"Data & Software Engineering Student."` / `"Élève-Ingénieur Data & Logiciel."`, hairline rule, `"Studying at"` / `"Formation à"` → `INSEA / Software & Data Engineering (IDL) / Rabat, Morocco`.
  - *Center:* Full-color landing target (`figure.bio-portrait`, `16px` radius).
  - *Right:* Bio paragraph highlighting automated Linux observability, FastAPI + Kafka pipelines, Terraform/Ansible IaC, and two Orange Maroc internships; primary solid CTA `Explore projects ↗` + secondary bordered `Download CV (PDF) ↓` (serves `CV_Youssef-FATIMI_INSEA_eng.pdf` in EN or `CV_Youssef_FATIMI.pdf` in FR).

### 4.3 Section 2 — Tech Stack (`#skills`, 3 Stepped Columns)
1. **Cloud, DevOps & Networking**
   - *Core inverted chips:* `Docker`, `Terraform`, `Kubernetes`, `Microsoft Azure`
   - *Secondary chips:* `Docker Compose`, `Ansible`, `GitHub Actions`, `Linux (Ubuntu/Debian)`, `Bash`, `TCP/IP`, `VNet & NSG`, `Nginx`, `Virtualization`
2. **Observability & Data**
   - *Core inverted chips:* `Prometheus`, `Grafana`, `Apache Kafka`, `PostgreSQL`
   - *Secondary chips:* `HTTP Service Discovery`, `Alertmanager`, `Node Exporter`, `Blackbox Exporter`, `ETL Pipelines`, `Star Schema`, `Data Warehousing`
3. **Software Engineering**
   - *Core inverted chips:* `Python`, `FastAPI`, `Java`, `React`
   - *Secondary chips:* `Asyncio`, `Spring Boot`, `SQL`, `REST APIs`, `Tailwind CSS`, `Vite`, `Angular`, `Git`

### 4.4 Section 3 — Featured Projects (`#projects`, 4 Tactile Folder Cards)
1. **`monitoring-platform-v2`** — *Hybrid Multi-VM Observability Platform* (Orange Maroc PFA)
   - Full sticky-left / narrative-right editorial case study (`Discovery`, `Ingestion`, `Alerting`, `Delivery`) + interactive 2-branch SVG architecture toggle (`Target Discovery & Kafka` vs `Alerting & CI/CD`).
   - Stack: `FastAPI · Prometheus HTTP SD · Kafka · PostgreSQL · Ansible · GitHub Actions`
2. **`Azure Cloud-Native IaC`** — *Terraform Multi-VM & VNet Security Stack*
   - Original custom SVG cover + `<details>` (`Inside the infrastructure`) + interactive 2-branch architecture toggle (`Terraform VNet & NSG` vs `Docker & Observability Stack`).
   - Stack: `Terraform · Microsoft Azure · VNet / NSG · Docker · Linux`
3. **`Telecom Sentiment Data Warehouse`** — *Customer Review ETL & Star-Schema Analytics*
   - Original custom SVG cover + `<details>` (`Project details`) + interactive 2-branch toggle (`Python ETL Ingestion` vs `Star Schema & SQL Marts`).
   - Stack: `Python · PostgreSQL · ETL · Star Schema · SQL`
4. **`Collaborative Web Platform`** — *Decoupled Item-Sharing Academic Capstone*
   - Original dark-mode SVG cover + `<details>` (`Project details`) covering REST architecture & layered Spring Boot + React/Angular decoupling.
   - Stack: `Java · Spring Boot · React · Angular · REST API`

### 4.5 Section 4 — Experience & Education (`#experience`, 5-Stop Wavy SVG Timeline)
1. **INSEA Rabat** *(Inverted pill: `Current degree · 2024–2027`)* — State Engineering Degree in Software & Data Engineering (IDL, Bac+5), Rabat.
2. **Orange Maroc** *(Inverted pill: `Jul – Sep 2026`)* — Engineering Internship (PFA): Multi-VM Infrastructure Monitoring Platform v2 (Operations Dept., Casablanca).
3. **Orange Maroc** *(`Aug 2025`)* — Discovery Internship: Containerized VM System Monitoring Stack v1 (Prometheus, Grafana, Node Exporter, Casablanca).
4. **Faculté des Sciences Ibn Zohr** *(`2023 – 2024`)* — 3rd-Year Studies in Mathematics & Computer Science (SMI), Agadir.
5. **CPGE Reda Slaoui** *(`2021 – 2023`)* — Preparatory Classes for Engineering Schools (MP Track), Agadir.

### 4.6 Section 5 — Contact (`#contact`)
- Left: `"Let's talk."` / `"Discutons."`, PFE availability (`4–6 months starting Feb/Mar 2027 · INSEA convention ready`), `youssef.ftaymi@gmail.com ↗` + `44×44px` wave-icon Copy Email button (`aria-live="polite"`), `LinkedIn ↗`, `GitHub ↗`.
- Right: Underline-only form (`Your name`, `Email address`, `What do you have in mind?`) + `Create email draft ↗` button composing a safe JS `mailto:` URI (never `action="mailto:..."`).

### 4.7 Section 6 — Interactive Footer (`YOUSSEF.`)
- Top `#000` grid: Brand (`Youssef.` + role), `Explore` nav links, `Get in touch` (`youssef.ftaymi@gmail.com`, `© 2026 Youssef FATIMI`).
- Finale heading (`See you around.` / `À bientôt.` + `Back to top ↑`).
- `#ffffff` full-bleed interactive `<button>` canvas stage with `#ececec` giant `"YOUSSEF."` watermark, original procedural 2D back/front canvas depth layers (monochrome minimalist silhouettes/packets passing behind & in front of a centered editorial figure), clickable to pause/resume (`aria-pressed`).

---

## 5. Explicit Fixes Over Reference Site Pitfalls

1. **Zero Cold Starts:** Pure static Next.js export (`output: 'export'`) — never deploy behind a custom Node `server.js` on Render's free tier.
2. **No Fixed Navbar Clipping Footer:** Add generous top padding on `.site-footer` (`padding-top: clamp(96px, 10vw, 130px)`) and softly tuck/hide the floating pill when `footer` enters the top `96px` viewport zone.
3. **No Squished Folder Arrow Badges:** Enforce `shrink-0` (`flex-shrink: 0`) on the folder card diagonal arrow badge so multi-line titles never compress it horizontally.
4. **Mobile Inline Folder Expansion:** On `<=700px` viewports, render the expanded case study directly below the tapped folder card instead of below the entire 4-card stack.
5. **Crisp Mobile ScrollCraft Thresholds:** Trigger `[data-sc-cue]` opacity completion earlier on mobile (`390×844`) so lower sections never look washed-out while scrolling slowly.
6. **Clean Contact Drafts & Links:** Compose `mailto:` drafts in JavaScript (avoiding `<form action="mailto:...">` HTTPS warnings), add `scroll-margin-top: 120px` on all anchor targets, and include valid repo links on every project.
7. **Anti-Slop Constraints:** Zero purple/indigo gradients, zero glowing SaaS cards, zero pill spam above every heading; `Cmd+K` palette intentionally deferred to a follow-up iteration after the faithful replication is complete.

---

## 6. Section-by-Section Build Phases

- **Phase 2:** Scaffold Next.js (`output: 'export'`, TypeScript, Tailwind v4) in `pfe-scout/portfolio/`, configure `Space Grotesk`, `globals.css` design tokens, FOUC theme script, EN/FR i18n context, and copy both PDFs from `../cv/` to `public/cv/`.
- **Phase 3:** Build Floating Pill Navbar, Blurred `<dialog>` Nav Modal (with per-character split reveal & focus management), and ScrollCraft runtime.
- **Phase 4:** Build Hero (WebGL text-matrix shader, H1, blinking terminal caret), 3D B&W→Color Portrait Journey, and 3-column Biography with CV download.
- **Phase 5:** Build Stepped Tech Stack + 4 Tactile 3D Folder Cards + Expandable Editorial Case Studies & Interactive Architecture Diagrams.
- **Phase 6:** Build 5-Stop Wavy SVG Timeline (Desktop horizontal → Mobile vertical S-curve) + Contact + Copy Email + Dual-Canvas Interactive Footer.
- **Phase 7:** Run `npm run build` static export check and verify the rendered app in a real browser across Light/Dark, EN/FR, Desktop (`1440×900`), and Mobile (`390×844`).
