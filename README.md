# Namit Singh – Portfolio (Web 3.0 Edition)

A cinematic, motion-rich portfolio for Namit Kumar Singh. The experience showcases full-stack capabilities (React, Node.js, Web3) with a modular architecture so content, animations, and layout systems can evolve independently.

## ✨ Highlights

- **Motion-first UX** powered by Framer Motion helpers and custom animation patches.
- **Composable architecture**: services, middleware, plugins, stores, composables, models, and constants live in their own domains for easy scaling.
- **Content-driven**: all resume data resides in `src/constants/content.ts` + shared `types`, enabling rapid updates or CMS integrations.
- **Tooling upgrade**: Biome replaces ESLint/Prettier for linting, formatting, and import sorting in a single command.
- **Deployment ready**: Vite build outputs an optimized bundle ready for Vercel/Netlify/GitHub Pages.

## 🛠️ Tech Stack

- React 19 + TypeScript + Vite 7
- Tailwind CSS 3.4 with custom theme extensions
- Framer Motion 12
- Biome 2.3 for linting/formatting

## 📁 Project Structure

```
src
├── assets/              # Static media & SVGs
├── components/          # UI primitives + feature sections
├── composables/         # Reusable hooks (e.g., active section observer)
├── constants/           # Resume-driven content & navigation links
├── layouts/             # Page-level layout shells
├── middleware/          # Client-side guards & sanitizers
├── models/              # Domain helpers (projects, metrics, etc.)
├── patches/             # Animation/UX overrides
├── plugins/             # Lightweight browser plugins (scroll behavior, etc.)
├── services/            # Contact/email orchestration
├── stores/              # Local UI stores (nav elevation, etc.)
├── types/               # Shared TypeScript contracts
├── utils/               # Cross-cutting helpers (motion presets, etc.)
└── main.tsx / App.tsx   # Entry + composition
```

## 🔧 Environment

Duplicate `.env.example` into `.env` and adjust:

```
VITE_SITE_TITLE=NamitsWorld
VITE_ANALYTICS_ID=your-analytics-id
```

> Additional secrets (analytics, feature flags, etc.) can be added following the `VITE_` naming convention so Vite can expose them to the client.

## 🚀 Scripts

| Command          | Description                                   |
| ---------------- | --------------------------------------------- |
| `npm install`    | Install dependencies                          |
| `npm run dev`    | Start Vite dev server with HMR                |
| `npm run build`  | Type-check and produce a production build     |
| `npm run preview`| Preview the production bundle locally         |
| `npm run lint`   | Run Biome check (lint + import/order review)  |
| `npm run format` | Apply Biome safe fixes & formatting           |

## 🧭 Workflow Tips

1. **Content edits**: adjust `src/constants/content.ts`. Interfaces live in `src/types/content.ts`.
2. **Animations**: update `src/utils/motion.ts` or `src/patches/motionPatch.ts` to modify global easing/duration.
3. **New sections**: add a component under `src/components/sections`, export it from `App.tsx`, and wire any new data in `constants`.
4. **Services/Middleware**: keep outbound integrations (APIs, email bridges, analytics) inside `src/services` with sanitization helpers from `src/middleware`.

## 📦 Deployment

1. `npm run build`
2. Serve the `dist/` directory via your platform of choice (Vercel, Netlify, GitHub Pages).
3. Configure the platform to use `npm install && npm run build` as the build command and `dist` as the output directory.

## 🤝 Contributing

1. Create a feature branch.
2. Run `npm run format && npm run lint` before pushing.
3. Open a PR describing the change, screenshots/video of UI updates, and any rollout considerations.

---

Crafted with intent for recruiting conversations, capability demos, and production readiness. Feel free to extend it with blog posts, MDX case studies, or a headless CMS when needed. 🎯
