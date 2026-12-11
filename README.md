# Web Motion Kit

![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?style=flat&logo=greensock&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite&logoColor=white)
![License: MIT](https://img.shields.io/badge/license-MIT-green?style=flat)
![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat)

> An AI Pod by **DMAI** — the AI studio at DM WebSoft LLP.

**A premium, open-source web-animation showcase & starter.** Scroll-driven storytelling, magnetic buttons, 3D tilt, count-ups, kinetic type and a pinned horizontal section — all in clean **TypeScript + Tailwind CSS + GSAP**, building to a static site in one command.

### 🔗 [**Live demo →**](https://dm-websoft-llp.github.io/web-motion-kit/)

Fork the animations for your own project — or [let us build yours](#built-by-dm-websoft).

---

## What's in the kit

Each effect is a small, typed, reusable module — read one, copy it, ship it.

| Effect | Where | Technique |
|---|---|---|
| **Kinetic headline** | hero | per-character split + staggered `yPercent` reveal |
| **Magnetic buttons** | CTAs / nav | `gsap.quickTo` easing toward the cursor |
| **3D tilt cards** | craft grid | pointer-driven `rotationX/Y` with spring-back |
| **Scroll reveals** | throughout | `ScrollTrigger.batch` staggered fade-up |
| **Count-ups** | impact stats | tweened proxy value on first view |
| **Pinned horizontal scroll** | capabilities | `ScrollTrigger` pin + scrubbed `x` translate |
| **Scrubbed progress bar** | top | scroll-linked `scaleX` |
| **Infinite marquee** | band | looped `xPercent` |
| **Line clip reveal** | statement | `overflow:hidden` + inner `yPercent` |

Respects `prefers-reduced-motion` — when a visitor opts out, content is shown without animation.

## Tech

- **TypeScript** — typed, modular animation helpers in [`src/animations/`](src/animations)
- **Tailwind CSS** — design tokens in [`tailwind.config.js`](tailwind.config.js); utility-first markup
- **GSAP + ScrollTrigger** — the motion engine
- **Vite** — dev server + optimized static build
- Zero UI framework — just the DOM, so you can drop these techniques into any stack

## Run it

```bash
git clone https://github.com/DM-WebSoft-LLP/web-motion-kit.git
cd web-motion-kit
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # -> dist/  (type-checked, then bundled)
npm run preview    # serve the production build
```

Deployed automatically to GitHub Pages on every push to `main` via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

## Structure

```
src/
  main.ts                # wires every section together
  style.css              # Tailwind + component styles
  animations/
    splitText.ts         # character splitter
    magnetic.ts          # magnetic hover
    tilt.ts              # 3D card tilt
index.html               # the page markup
```

## Built by DM WebSoft

This page is also a sample of how we work. **DM WebSoft** designs and builds motion-led websites and web apps — 10+ years, 500+ projects, front to back.

📧 **bhargav@dmwebsoft.com** · 💬 **WhatsApp [+91 97128 00450](https://wa.me/919712800450)** · 🌐 [dmwebsoft.com](https://www.dmwebsoft.com)

## License

MIT © DM WebSoft LLP. Use it, fork it, ship with it.
