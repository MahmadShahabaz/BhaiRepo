# Mahamad Riyaz Portfolio

<div align="center">
  
  [![Three.js](https://img.shields.io/badge/Three.js-r128-black?style=for-the-badge&logo=three.js)](https://threejs.org/)
  [![GSAP](https://img.shields.io/badge/GSAP-3.12.2-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://greensock.com/gsap/)
  [![Schema.org](https://img.shields.io/badge/Schema.org-JSON--LD-blue?style=for-the-badge&logo=schema.org&logoColor=white)](https://schema.org/)
  [![LLMs.txt](https://img.shields.io/badge/GEO-LLMs.txt_Standard-purple?style=for-the-badge)](https://llmstxt.org/)
  [![Vercel](https://img.shields.io/badge/Vercel-Serverless-black?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
  [![Resend](https://img.shields.io/badge/Resend-Email_API-white?style=for-the-badge&logo=minutemailer&logoColor=black)](https://resend.com/)

  <p><strong>A high-performance personal portfolio featuring a 3D WebGL starfield, 60/120fps LERP momentum scroll animations, serverless contact pipeline, and a triple-layer SEO/GEO/AEO knowledge architecture.</strong></p>

</div>

---

## 📑 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [System Architecture](#system-architecture)
  - [1. 3D WebGL Starfield Engine](#1-3d-webgl-starfield-engine)
  - [2. 60/120fps LERP Momentum Scroll Engine](#2-60120fps-lerp-momentum-scroll-engine)
  - [3. Triple-Layer Optimization (SEO, GEO & AEO)](#3-triple-layer-optimization-seo-geo--aeo)
  - [4. Secure Serverless Backend](#4-secure-serverless-backend)
- [Featured Projects](#featured-projects)
- [Tech Stack](#tech-stack)
- [Performance & Optimization](#performance--optimization)
- [Project Structure](#project-structure)
- [Local Development](#local-development)
- [Author](#author)

---

## Overview

**Mahamad Riyaz** is a Civil Engineering diploma student in Karnataka. This portfolio showcases academic projects in architectural drafting, residential planning, and BIM modeling.

Built from the ground up with vanilla web technologies, the platform combines modern WebGL graphics, fluid physics-damped animation loops, accessible glassmorphism, and a secure serverless email pipeline. In addition to human visitors, the portfolio is optimized for machine intelligence—incorporating Schema.org multi-entity graphs, Google AI Overview FAQ schemas, and the modern `/llms.txt` standard for AI citation fidelity across ChatGPT, Perplexity, and Claude.

---

## Key Features

- **Interactive 3D WebGL Starfield:** 3,200 procedurally generated star particles with dynamic mouse parallax and depth perspective.
- **Physics-Damped LERP Timeline:** Liquid 60/120fps linear interpolation (`delta * 0.12`) on the education timeline, eliminating layout thrashing and scroll stutter.
- **Triple-Engine Search Architecture:** Full-spectrum optimization spanning traditional **SEO**, Generative Engine Optimization (**GEO** via `/llms.txt`), and Answer Engine Optimization (**AEO** via structured `FAQPage` JSON-LD).
- **Cinematic Boot Sequence:** Sleek preloader sequence with progress telemetry and cycling design taglines.
- **Interactive Project Mockups:** Custom browser mockup windows with hover overlays and technology chips.
- **Synchronous Typewriter Contact Form:** Intelligent multi-field placeholder typing synchronized across Purpose, Name, Email, and Message, coupled with honeypot spam protection.
- **Glassmorphic Resume Modal:** Accessible, keyboard-trapped (`Escape` key support) PDF reader with circular frosted controls and download triggers.
- **About Section:** Civil engineering profile and a direct résumé link.
- **Hardware-Accelerated Compositing:** Optimized with `will-change`, sub-pixel clipping masks (`background-clip: padding-box`), and CSS custom properties.

---

## System Architecture

### 1. 3D WebGL Starfield Engine
Implemented via Three.js (`3d_background.js`):
- **Particle System:** 3,200 geometry vertices styled with custom radial gradient alpha masks for authentic stellar glow.
- **Parallax Math:** Mouse tracking across X and Y axes creates subtle inertia and organic 3D depth.
- **Device Adaptation:** Viewport resizing hooks and device pixel ratio capping (`Math.min(window.devicePixelRatio, 2)`) prevent GPU overload on mobile screens.

### 2. 60/120fps LERP Momentum Scroll Engine
Eliminates browser transition conflicts on the Education section vertical progress bar (`script.js` & `style.css`):
- Replaced clashing CSS height transitions with an active `requestAnimationFrame` animation loop.
- **Momentum Damping:** Uses linear interpolation:
  $$\text{currentProgress} \mathrel{+}= (\text{targetProgress} - \text{currentProgress}) \times 0.12$$
- **Reflow Elimination:** Milestone dots activate via cached offset math rather than continuous `getBoundingClientRect()` reads during scroll passes.

### 3. Triple-Layer Optimization (SEO, GEO & AEO)
Engineered for both human search and machine intelligence:
- **SEO (Traditional):** Open Graph (`og:type="profile"`), Twitter Summary Cards, semantic headings with `<span class="sr-only">`, and Google image sitemaps ([sitemap.xml](sitemap.xml)).
- **GEO (Generative Engine Optimization):** Adopts the emerging [llmstxt.org](https://llmstxt.org) standard via root [llms.txt](llms.txt) for accurate LLM indexing (ChatGPT Search, Perplexity, Claude), alongside permissive AI crawler directives in [robots.txt](robots.txt).
- **AEO (Answer Engine Optimization):** Complete Schema.org `@graph` located at the base of `<body>` including `Person`, `WebSite`, `ItemList` (Academic Projects), and `FAQPage` structured data to power Google AI Overviews and featured snippets.

### 4. Secure Serverless Backend
Located in `api/submit.js`:
- **Zero Client Key Exposure:** Form submissions dispatch a POST payload to the serverless endpoint `/api/submit`.
- **Node.js Native:** Communicates over native Node.js HTTPS with the [Resend API](https://resend.com/), dispatching clean, responsive HTML email notifications.
- **Honeypot & Rate Defense:** Silently traps automated spam bots through concealed validation triggers without degrading human UX.

---

## Featured Projects

| Project | Technology |
| :--- | :--- |
| **Planning, Elevation & 3D Visualization of a G+2 Residential Building** | AutoCAD |
| **25' × 50' Modern 2BHK Residential Building** | AutoCAD, Autodesk Revit |
| **G+2 Residential Building - Complete 2D Architectural & Structural Drafting Set** | AutoCAD |
| **Multi-Storey Office Building - Structural BIM Framing & Elevation Drawings** | Autodesk Revit, BIM |
| **BIM-Based Design & Visualization of a Modern G+2 Residential Building** | Autodesk Revit, BIM |
| **G+2 Building - 3D Architectural & Structural BIM Model** | Autodesk Revit, BIM |
| **Smart Residential Township Modeling** | Autodesk Revit |


---

## Tech Stack

### Frontend & Graphics
- **Core:** Semantic HTML5, Modern CSS3 (Grid, Flexbox, Custom Properties), Vanilla JavaScript (ES6+)
- **3D & Motion:** Three.js (r128), GSAP (3.12.2), GSAP ScrollTrigger
- **Typography & Icons:** Font Awesome 6.4.0, Devicon, Google Inter, VALORANT Display Font

### Backend & Cloud Infrastructure
- **Serverless Compute:** Vercel Serverless Functions (Node.js runtime)
- **Email Delivery:** Resend API
- **Analytics & Telemetry:** Vercel Web Analytics & Speed Insights

### Standards & Schema Protocols
- **Structured Data:** Schema.org JSON-LD (`Person`, `WebSite`, `ItemList`, `FAQPage`)
- **LLM Context:** `llms.txt` (llmstxt.org standard)
- **Robots Directives:** Custom crawler policies supporting `GPTBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`

---

## Performance & Optimization

- **Lighthouse Score:** 95+ across Performance, Accessibility, Best Practices, and SEO.
- **Steady 60/120fps Rendering:** GPU-accelerated canvas animations with pixel ratio bounds.
- **Minimal Asset Footprint:** Lightweight vanilla implementation without heavy frontend framework overhead.
- **Accessibility:** Screen-reader heading contexts, semantic ARIA attributes, and keyboard navigation support.

---

## Project Structure

```text
Portfolio_Website/
├── api/
│   └── submit.js              # Vercel Serverless Function (Resend Email Handler)
├── portfolio_assets/
│   └── Mahamad_Riyaz_Resume.pdf
├── 3d_background.js           # Three.js starfield particle engine
├── index.html                 # Clean semantic markup + Schema.org graph
├── llms.txt                   # Machine-readable LLM context standard (GEO)
├── package.json               # Vercel analytics & scripts
├── robots.txt                 # Search & AI crawler permissions
├── script.js                  # LERP timeline, typewriter form, modal & navigation
├── sitemap.xml                # Sitemap awaiting the deployment URL
└── style.css                  # Modern glassmorphism, responsive styles & animations
```

---

## Local Development

### Prerequisites
- Node.js (v18 or higher recommended)
- Optional: [Vercel CLI](https://vercel.com/cli) (`npm i -g vercel`)

### Setup Instructions

1. **Open the portfolio source directory.**

2. **Configure environment variables (for contact form):**
   Create a `.env` file in the root directory:
   ```env
   RESEND_API_KEY=your_resend_api_key_here
   RECEIVER_EMAIL=mahamadriyaz7@gmail.com
   ```

3. **Run locally:**
   Using any static server:
   ```bash
   npm run serve
   ```
   Or using the Vercel CLI (to test the serverless function locally):
   ```bash
   vercel dev
   ```

4. **Access the application:**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

The production build uses `npm run build` to stage the public site in `dist/`. It includes the project galleries, certificate JPEGs and thumbnails, résumé, and profile photo. Keep the original combined certificate PDF in the local asset folder.

---

## Author

**Mahamad Riyaz**  
*Civil Engineering Diploma Student*

- **Email:** [mahamadriyaz@gmail.com](mailto:mahamadriyaz@gmail.com)

© 2026 Mahamad Riyaz. All rights reserved.
