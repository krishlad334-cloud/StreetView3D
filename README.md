# StreetView — Cinematic 3D Drone-Based Interior Design Website

A luxury interior design showcase by **Devang Mistry**, featuring an interactive, scroll-controlled & Auto-Fly **3D Drone Architectural Tour** built with Next.js, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Framer Motion, Three.js, React Three Fiber, and Drei.

## Project Structure

```
DjStreet/
├── animations/        # GSAP & ScrollTrigger registration helpers
├── app/               # Next.js App Router pages (/, /contact, /portfolio/[slug], /admin)
├── components/        # Layout, editorial sections, UI & Three.js 3D scenes
├── hooks/             # Device performance & scroll progress hooks
├── public/            # Static brand assets
├── src/               # Local data store, curated projects/services & 3D engines
├── styles/            # Obsidian Slate & Burnished Copper Tailwind tokens
├── types/             # Shared TypeScript interfaces
├── package.json
└── tsconfig.json
```

## Getting Started

Run directly from the project root:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser, or `http://localhost:3000/contact` for the dedicated consultation inquiry page.

## Production Build

```bash
npm run typecheck
npm run build
npm run start
```
# StreetView3D
