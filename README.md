# Launchkit Lite: free Next.js 16 + Tailwind CSS v4 landing page template

A clean, accessible, dark-mode-ready landing page starter for SaaS products, apps and
side projects. Built with **Next.js 16 (App Router)**, **TypeScript** and
**Tailwind CSS v4**, exported as plain static files. MIT licensed, free for personal
and commercial use.

**Live demo of the full version:** https://kastratidev.github.io/launchkit/

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/kastratidev/launchkit-lite)

![Launchkit Lite screenshot](docs/screenshot.png)

## Why this exists

Most free landing page templates are either a single unstyled hero or a huge kit you
spend a day deleting from. Launchkit Lite is the small middle: three good sections,
one content file, no image assets to license, and nothing you have to rip out.

## What's inside

- Sticky navigation with an accessible mobile menu (Escape closes it, focus returns)
- Hero with serif accent type and a product mockup drawn in HTML, CSS and SVG
  (no image files, sharp on every screen, follows the theme)
- Six-card features grid with an icon set you can extend
- Footer with link columns
- Light and dark mode: follows the OS setting, remembers the visitor's choice,
  no flash on load
- All copy in one commented file: `src/content/site.ts`
- Colors as CSS variables; rebranding is usually one `--accent` value
- Responsive from 360 px to 1440 px+, skip link, visible focus states,
  reduced-motion support
- Static export (`output: "export"`): deploy to Vercel, Netlify, Cloudflare Pages,
  GitHub Pages or any static host

## Quick start

Node.js 20.9 or newer.

```bash
npx degit kastratidev/launchkit-lite my-landing-page
cd my-landing-page
npm install
npm run dev
```

Open http://localhost:3000.

| Command             | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Development server with hot reload                 |
| `npm run build`     | Production build, writes the static site to `out/` |
| `npm run preview`   | Serves the built `out/` folder locally             |
| `npm run lint`      | ESLint                                             |
| `npm run typecheck` | TypeScript check                                   |

## Customize

- **Text and links:** `src/content/site.ts`. Every block is commented.
- **Colors:** CSS variables at the top of `src/app/globals.css` (`:root` for light,
  `[data-theme="dark"]` for dark). Tailwind classes like `bg-accent` read from them.
- **Fonts:** `src/app/layout.tsx`, loaded with `next/font/google` and self-hosted at
  build time (Geist, Instrument Serif, Geist Mono; all SIL Open Font License).
- **Mockup:** `src/components/product-mockup.tsx`, or replace it with a screenshot.
- **Logo and favicon:** `src/components/logo.tsx` and `src/app/icon.svg`.
- **Section order:** `src/app/page.tsx`.
- **Pro note:** the small "Need the full landing page?" box can be switched off with
  `proCallout.show = false` in `site.ts`. You are free to remove it, and the footer
  credit too; the MIT license does not require either.

## Lite vs. Pro

Launchkit Lite is a complete, usable page. If you need more sections, there is a paid
edition: Launchkit Pro, 19 USD on Gumroad (live demo linked above).

| | Lite (free, MIT) | Launchkit Pro (19 USD) |
| --- | :---: | :---: |
| Navigation, mobile menu, theme toggle | ✓ | ✓ |
| Hero with CSS/SVG product mockup | ✓ | ✓ |
| Features grid | ✓ | ✓ |
| Footer | ✓ | ✓ |
| Logo strip (placeholder marks) | | ✓ |
| "How it works" three-step section | | ✓ |
| Pricing, 3 tiers, monthly/yearly switch | | ✓ |
| Testimonial cards (clearly marked placeholders) | | ✓ |
| Accessible FAQ accordion | | ✓ |
| Final call to action | | ✓ |
| Full README: colors, fonts, deploy guides | short | full |
| License | MIT | commercial, unlimited own and client projects |

**Get Launchkit Pro (19 USD):** https://florentkastrati.gumroad.com/l/jgobi  
**Live demo of Pro:** https://kastratidev.github.io/launchkit/

## Deploy

`npm run build` writes plain HTML, CSS and JS to `out/`.

- **Vercel:** import the repo at vercel.com/new; no settings needed.
- **Netlify:** build command `npm run build`, publish directory `out`.
- **GitHub Pages:** copy `docs/github-pages.yml` to `.github/workflows/pages.yml`.
  It builds and deploys on every push to `main`. In your repo go to Settings > Pages
  and set Source to "GitHub Actions"; that's all. It sets `NEXT_PUBLIC_BASE_PATH`
  to `/<repo-name>` for you. For a custom domain, remove that `env` block.
- **Cloudflare Pages / S3 / any static host:** upload the contents of `out/`. If the
  site lives under a sub-path, build with `NEXT_PUBLIC_BASE_PATH=/sub-path`.

Building on Windows? Next.js 16.5 writes some prefetch files as folders there
([vercel/next.js#85374](https://github.com/vercel/next.js/issues/85374)).
`scripts/fix-export-paths.mjs` runs after every build and flattens them; on macOS
and Linux it does nothing. In Git Bash, pass the sub-path with `MSYS_NO_PATHCONV=1`,
otherwise Git Bash turns `/sub-path` into a Windows path.

Need API routes, auth or server actions later? Remove `output: "export"` from
`next.config.ts` and deploy to a host that runs Next.js.

## Project structure

```
src/
  app/            globals.css, layout.tsx, page.tsx, icon.svg
  components/
    sections/     hero, features, pro-callout, footer
    navbar.tsx, theme-toggle.tsx, product-mockup.tsx, icons.tsx, logo.tsx, ui.tsx
  content/
    site.ts       all copy and links
```

## Contributing

Issues and pull requests are welcome: bugs, accessibility fixes, browser quirks.
New sections are out of scope for Lite to keep it small.

## License

MIT, see `LICENSE`. Made by Florent Kastrati (Vienna).
