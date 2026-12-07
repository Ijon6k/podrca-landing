# PodRCA Landing

Landing page and technical documentation for **PodRCA**, an open-source incident triage daemon for Rootless Podman.

**Live site:** [https://podrca.seise.my.id](https://podrca.seise.my.id)  
**Source daemon:** [https://github.com/Ijon6k/podrca](https://github.com/Ijon6k/podrca)

## Stack

- Astro (static output with `@astrojs/cloudflare`)
- Tailwind CSS v4
- `@phosphor-icons/core` (statically inlined SVGs)
- Cloudflare Workers Static Assets (`wrangler.jsonc`)

## Development

```bash
bun install
bun run dev
```

## Build & Deploy

```bash
bun run build
bun run deploy
```
