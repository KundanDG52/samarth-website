# Samarth Silver Jewellery — Website

Premium heritage jewellery website. Next.js 14 + TypeScript + React Three Fiber + GSAP + Lenis.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Production Build

```bash
npm run build
npm start
```

## Tech Stack

| Library | Version | Purpose |
|---|---|---|
| Next.js | 14.x | Framework, App Router |
| TypeScript | 5.x | Type safety |
| @react-three/fiber | 8.17.10 | WebGL / 3D canvas |
| @react-three/drei | 9.115.0 | R3F helpers (Environment) |
| three | 0.169.0 | 3D engine |
| gsap | 3.12.5 | Scroll animations |
| lenis | 1.1.14 | Smooth scroll |
| Tailwind CSS | 3.x | Layout utilities |

## Sections

1. **Hero** — Rotating silver torus knot (R3F) + shimmer wordmark (GSAP)
2. **Heritage Strip** — GSAP horizontal pin scroll with stats
3. **About** — Word-by-word quote reveal + portrait placeholder + parallax
4. **Showcase** — Pinned card sequence (Rings, Necklaces, Earrings) with slide transitions
5. **Contact** — Mouse-reactive particle field (R3F) + all business details

## Business Details

- **Store**: Samarth Silver Jewellery
- **Founded**: 1987
- **Owner**: Dilip Gahalot
- **Address**: Vile Parle East, Mumbai — 400 057
- **Phone**: +91 99300 71726
- **GST**: 27AABPG2689J1ZI

## Deployment (Vercel)

```bash
npx vercel
```
No environment variables required — fully static.
