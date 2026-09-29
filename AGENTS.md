<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# jual-rumah

Single-page Next.js landing site advertising one house for sale/rent. All copy is Indonesian and hardcoded.

## Commands

```bash
npm install       # deps are gitignored; run first
npm run dev       # next dev, http://localhost:3000
npm run build     # next build
npm run lint      # eslint (flat config, eslint-config-next)
npx tsc --noEmit  # typecheck; no npm script exists for it
```

No test framework. Do not invent test commands.

## Stack quirks

- Next 16 App Router, React 19, TypeScript strict, `@/*` aliases repo root.
- Tailwind v4: no `tailwind.config.js`. Theme tokens live in `app/globals.css` via `@import "tailwindcss"` + `@theme inline`.
- `app/layout.tsx` holds metadata, Geist fonts, and a hardcoded Google Tag Manager snippet (`GTM-TCC6DZTH`).
- `app/page.tsx` is the entire site. WhatsApp number/message and property details are inline constants there.

## Conventions

- Property photos: drop files in `public/images/`, reference with `next/image` as `/images/<name>.jpg` (existing: dapur, kamar, kamarmandi, carport, areadalam, teras).
- `CLAUDE.md` only imports `AGENTS.md`; keep this file as the single source.
