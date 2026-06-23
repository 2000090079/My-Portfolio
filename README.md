# Portfolio — Pendurthi Sri Teja

Personal portfolio site built with Next.js 14 App Router, TypeScript, Tailwind CSS, and Framer Motion. Themed as a CI/CD pipeline.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS with custom design tokens
- **Animation**: Framer Motion
- **Fonts**: JetBrains Mono + Inter (via `next/font`)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  layout.tsx       # Root layout, fonts, metadata
  page.tsx         # Main page (lazy-loads below-fold sections)
  globals.css      # Base styles, custom scrollbar, animations

components/
  PipelineProgress.tsx  # Fixed top bar — scroll-linked stage indicator
  Hero.tsx              # Terminal boot sequence
  About.tsx             # SOURCE stage — bio, timeline, certs
  Skills.tsx            # BUILD stage — package.json manifest view
  Projects.tsx          # ARTIFACTS stage — expandable project cards
  BugHuntGame.tsx       # TEST stage — interactive bug squash game
  Contact.tsx           # DEPLOY stage — links, copy email
```

## Deploy on Render (Node web service)

1. Push to GitHub
2. Create a new **Web Service** on Render
3. Set the following:

| Field | Value |
|---|---|
| Build command | `npm install && npm run build` |
| Start command | `npm run start` |
| Environment | `Node` |
| Node version | `20` |

No environment variables required for the base portfolio.

## Static export (alternative)

To deploy as static files (e.g. Netlify, GitHub Pages, Cloudflare Pages):

1. Add `output: 'export'` to `next.config.ts`
2. Run `npm run build` — outputs to `out/`
3. Serve the `out/` directory

Note: static export disables `next/image` optimization — replace with plain `<img>` tags if needed.

## Design tokens

Custom palette defined in `tailwind.config.ts`:

| Token | Hex | Use |
|---|---|---|
| `bg` | `#0B0F0E` | Page background |
| `panel` | `#11181E` | Card/panel backgrounds |
| `text` | `#E7ECE9` | Primary text |
| `green` | `#3DDC84` | Success, active states |
| `amber` | `#F4B740` | Warnings, in-progress |
| `red` | `#FF5C5C` | Errors (used sparingly) |
