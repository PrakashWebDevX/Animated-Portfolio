<!-- Animated Wave Header -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:050608,45:102B50,100:1D4ED8&height=220&section=header&text=PRAKASH%20%E2%80%94%20DIGITAL%20DIMENSION&fontSize=42&fontColor=FFFFFF&fontAlignY=38&desc=Engineering%20Intelligent%20Agents.%20Building%20Digital%20Experiences.&descAlignY=58&descSize=16&animation=fadeIn" alt="Prakash Digital Dimension Header" width="100%" />
</p>

<!-- Animated Typing SVG -->
<p align="center">
  <a href="https://prtech.netlify.app/">
    <img src="https://readme-typing-svg.demolab.com?font=Space+Grotesk&weight=600&size=22&duration=3200&pause=1000&color=22D3EE&center=true&vCenter=true&multiline=true&repeat=true&width=780&height=70&lines=Independent+AI+Agent+Developer+%E2%80%A2+Full-Stack+Engineer;Founder+of+PRTECH.AI+%E2%80%A2+Interactive+WebGL+%26+GSAP+Experiences" alt="Typing SVG" />
  </a>
</p>

<!-- Tech & Status Badges -->
<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-050608?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-050608?style=for-the-badge&logo=typescript&logoColor=3178C6" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Three.js-r169-050608?style=for-the-badge&logo=threedotjs&logoColor=FFFFFF" alt="Three.js" />
  <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-050608?style=for-the-badge&logo=greensock&logoColor=88CE02" alt="GSAP" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-050608?style=for-the-badge&logo=tailwindcss&logoColor=06B6D4" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-Build-050608?style=for-the-badge&logo=vite&logoColor=646CFF" alt="Vite" />
</p>

---

## Overview

**PRAKASH — DIGITAL DIMENSION** is an interactive 3D personal portfolio built for **Prakash Annadurai** — Independent AI Agent Developer, Full-Stack Web Developer, and Founder of **PRTECH.AI**.

Designed with a deep dark aesthetic (`#050608`), pure white editorial typography (`#FFFFFF`), muted midnight-blue/navy fluid physics, and electric-blue 3D geometry, the portfolio blends **Three.js WebGL**, **custom GLSL Navier-Stokes fluid shaders**, **GSAP ScrollTrigger**, **Lenis smooth scroll**, and **Framer Motion** into a cohesive interactive experience.

---

## Key Features & Visual Architecture

### 1. Cinematic Rocket Launch Intro (`RocketLaunchIntro.tsx`)
- Plays automatically on initial website load and full browser refresh (skipped during internal route navigation).
- **4-Stage GSAP Sequence**:
  1. **Loading Stage**: Ambient blue glow + 3D-shaded spacecraft silhouette.
  2. **Ignition**: Core thruster glow, expanding volumetric smoke plumes, sparks, and subtle camera shake.
  3. **Launch**: Upward spacecraft acceleration with plasma exhaust trail.
  4. **Split-Screen Reveal**: Left/right dark curtain panels slide apart with a center blue light flash, then cleanly unmount.
- Includes `prefers-reduced-motion` support and a safety timeout so the site never stalls.

### 2. GPU Navier-Stokes Liquid Water Background (`LiquidWaterBackground.tsx`)
- Full-screen (`z-0`, `pointer-events-none`) custom WebGL fluid simulation using ping-pong `HalfFloatType` framebuffers (`WebGLRenderTarget`).
- **Simulation Passes**: Pointer/scroll velocity splat → Curl & Vorticity confinement → Divergence → Jacobi Pressure solver → Gradient subtraction → Velocity & Dye advection → Glossy Water Display shader.
- **Refined Dark Water Palette**:
  - Deep black void (`#050608`)
  - Muted midnight blue (`#102B50`) & deep navy (`#163D68`)
  - Subtle steel blue (`#477CA8`) Fresnel rim & restrained cool blue-white specular highlights
- **Interactive Physics**: Mouse movement displaces fluid and creates soft ripples proportional to cursor speed; page scroll injects subtle directional currents; ripples settle smoothly when idle.

### 3. Scroll-Synchronized 3D Blue Pipe Universe (`BluePipeUniverse3D.tsx`)
- Single persistent Three.js / React Three Fiber canvas (`z-[1]`) featuring a continuous `CatmullRomCurve3` + `TubeGeometry` spline spanning from Hero through Contact.
- Includes an inner cyan core filament, outer atmospheric glow, traveling scroll-linked energy pulse, and floating 3D geometric accents.

### 4. Editorial Typography & Motion System (`SplitText.tsx`, `SectionTransitionOverlay.tsx`)
- **Fonts**: `Inter Tight`, `Sora`, `Manrope`, `Plus Jakarta Sans`, and `JetBrains Mono`.
- **Custom GSAP `SplitText`**: Character-by-character, word-by-word, and line-by-line masked reveals with blur-to-sharp transitions.
- **Lenis + GSAP Ticker Sync**: Smooth wheel scrolling synchronized with `ScrollTrigger.update` and `gsap.ticker`.
- **Desktop Custom Cursor & Magnetic Buttons**: Circular cursor follower with spotlight and glassmorphism ripple buttons (`MagneticButton.tsx`), automatically disabled on touch devices and reduced-motion preferences.

---

## Layered Rendering Architecture

```mermaid
flowchart TB
    L4["z-200: RocketLaunchIntro (GSAP 4-Stage Split-Screen Reveal)"]
    L3["z-120: SectionTransitionOverlay (Portal Clip-Path Transition)"]
    L2["z-50+: Floating Glass Navbar & Full-Screen Modals"]
    L1["z-10: Portfolio Sections (Pure White Typography + Glass Cards)"]
    L0B["z-1: BluePipeUniverse3D (Scroll-Linked 3D Spline & Accents)"]
    L0A["z-0: LiquidWaterBackground (GPU Navier-Stokes FBO Shaders)"]

    L4 --> L3 --> L2 --> L1 --> L0B --> L0A
```

---

## Portfolio Sections

| # | Section | Component | Highlights |
|---|---|---|---|
| **00** | **Hero** | `HeroSection.tsx` | Character-split `PRAKASH.` headline, floating interactive portrait (`Click to open full-screen profile`), glassmorphism CTAs |
| **01** | **About** | `AboutSection.tsx` | Clickable `0PHASE // ABOUT ME` rectangle expanding into full-screen editorial story modal, portrait parallax, focus areas, verified stats |
| **02** | **Journey** | `JourneySection.tsx` | Scroll-animated vertical timeline covering B.Tech AI & Data Science (RVS Institute of Technology, 2024–2028), SparkOut Tech Solutions (3 Months), and RineX (3 Months) |
| **03** | **Skills** | `SkillsSection.tsx` | Category-filtered orbital ecosystem & grid with official `simple-icons` brand SVGs and Lucide icons |
| **04** | **Projects** | `ProjectsSection.tsx` | 5 featured projects with live links, badges, and dedicated `/projects/:slug` case study pages (`ProjectDetailPage.tsx`) |
| **05** | **Agency** | `AgencySection.tsx` | **PRTECH.AI** showcase with official logo, services, and interactive 8-stage pipeline (`PLANNER → RESEARCH → ARCHITECT → DATABASE → CODER → QA → REVIEWER → MEMORY`) |
| **06** | **Learning** | `LearningSection.tsx` | Concentric orbital visualization of 9 active R&D and learning areas |
| **07** | **Resume** | `ResumeSection.tsx` | Verified document summary card (`PRAKASH A`) + direct PDF download & view actions (`/assets/Prakash_A_Resume.pdf`) |
| **08** | **Contact** | `ContactSection.tsx` | Copy-email interaction, verified social links, and validated `react-hook-form` mailto prototype |

---

## Featured Projects

1. **PRTECH.AI** — *AI & Software Development Agency* (`Next.js`, `React`, `AI`) — [Visit PRTECH.AI](https://prtech.netlify.app/)
2. **RP VISION AI** — *AI Creative Platform* (`React`, `Node.js`) — [Vercel Demo](https://rp-vision-ai.vercel.app/) · [Netlify Mirror](https://rpvisionai.netlify.app/)
3. **CODEX CAMPUS AI** — *AI Knowledge Assistant* (`FastAPI`, `Supabase`, `RAG`) — Case Study
4. **AI BUSINESS RESEARCH AGENT** — *Agentic AI* (`Python`, `LangGraph`, `RAG`) — Private Project
5. **PULSECHAT** — *Communication Platform* (`React`, `Tailwind CSS`, `TypeScript`) — Case Study

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Core** | React 18, TypeScript, Vite, React Router DOM 6, React Helmet Async |
| **Styling** | Tailwind CSS 3.4, Custom Glassmorphism & Keyframes |
| **3D & Shaders** | Three.js `r169`, React Three Fiber, Drei, Custom GLSL FBO Fluid Shaders |
| **Animation** | GSAP + ScrollTrigger, Lenis, Framer Motion |
| **Icons & Forms** | Simple Icons, Lucide React, React Hook Form |

---

## Project Structure

```text
prakash-portfolio/
├── public/
│   ├── favicon.svg
│   └── assets/
│       ├── prakash-portrait.jpg
│       ├── prakash-hero-floating.jpg
│       ├── prtech-logo.png
│       └── Prakash_A_Resume.pdf
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── AgencySection.tsx
│   │   ├── BluePipeUniverse3D.tsx
│   │   ├── ContactSection.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── JourneySection.tsx
│   │   ├── LearningSection.tsx
│   │   ├── LiquidWaterBackground.tsx
│   │   ├── MagneticButton.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectPreview.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ResumeSection.tsx
│   │   ├── RocketLaunchIntro.tsx
│   │   ├── SectionTransitionOverlay.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── SplitText.tsx
│   │   └── TechIcon.tsx
│   ├── data/
│   │   └── portfolioData.ts
│   ├── hooks/
│   │   ├── useIsTouchDevice.ts
│   │   └── usePrefersReducedMotion.ts
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   └── ProjectDetailPage.tsx
│   ├── types/
│   │   └── portfolio.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites
- **Node.js** `v18+` (tested on `v26.15.0`)
- **npm**

### Installation & Development

```bash
# 1. Navigate to the project directory
cd prakash-portfolio

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

### Production Build & Preview

```bash
# Type-check with TypeScript and build optimized chunks
npm run build

# Preview the production build locally
npm run preview
```

---

## Customization Guide

- **Content, Links & Projects**: Edit `src/data/portfolioData.ts`.
- **Liquid Water Colors & Physics**: Tune `LIQUID_DISPLAY_FRAGMENT`, `paletteColor`, `curl`, and `dissipation` inside `src/components/LiquidWaterBackground.tsx`.
- **3D Pipe Path & Lighting**: Adjust control points and materials inside `src/components/BluePipeUniverse3D.tsx`.
- **Assets**: Replace files in `public/assets/` (`prakash-portrait.jpg`, `prakash-hero-floating.jpg`, `prtech-logo.png`, `Prakash_A_Resume.pdf`).

---

## Connect

<p align="center">
  <a href="https://github.com/PrakashWebDevX">
    <img src="https://img.shields.io/badge/GitHub-PrakashWebDevX-050608?style=for-the-badge&logo=github&logoColor=FFFFFF" alt="GitHub" />
  </a>
  <a href="https://linkedin.com/in/prakashrue">
    <img src="https://img.shields.io/badge/LinkedIn-prakashrue-050608?style=for-the-badge&logo=linkedin&logoColor=0A66C2" alt="LinkedIn" />
  </a>
  <a href="https://prtech.netlify.app/">
    <img src="https://img.shields.io/badge/Agency-PRTECH.AI-050608?style=for-the-badge&logo=vercel&logoColor=22D3EE" alt="PRTECH.AI" />
  </a>
  <a href="https://www.instagram.com/prtech.ai">
    <img src="https://img.shields.io/badge/Instagram-@prtech.ai-050608?style=for-the-badge&logo=instagram&logoColor=E4405F" alt="Instagram" />
  </a>
  <a href="https://x.com/PRAKASH92816074">
    <img src="https://img.shields.io/badge/X-@PRAKASH92816074-050608?style=for-the-badge&logo=x&logoColor=FFFFFF" alt="X" />
  </a>
  <a href="mailto:prakashclever43@gmail.com">
    <img src="https://img.shields.io/badge/Email-prakashclever43@gmail.com-050608?style=for-the-badge&logo=gmail&logoColor=EA4335" alt="Email" />
  </a>
</p>

<!-- Animated Wave Footer -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:1D4ED8,55:102B50,100:050608&height=120&section=footer" alt="Footer Wave" width="100%" />
</p>
