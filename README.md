# sparxie-web

Official website and documentation for [Sparxie Launcher](https://github.com/sparxie-dev/Sparxie), deployed at **https://sparxie.dev**.

## Stack

- **Astro** + **Starlight** (integrated `/docs` with Pagefind search and i18n)
- **Tailwind CSS v4** (Fluent / Mica dark-first design system)
- **Preact** (interactive islands where needed)
- **Cloudflare Pages** (static hosting for `sparxie.dev`)

## Local Development

```bash
pnpm install
pnpm dev
```

## Production Build

```bash
pnpm build
pnpm preview
```

## Cloudflare Pages Setup

- **Framework preset**: `Astro`
- **Build command**: `pnpm build`
- **Build output directory**: `dist`
- **Custom domain**: `sparxie.dev` (optionally redirect `www.sparxie.dev` -> `sparxie.dev`)
