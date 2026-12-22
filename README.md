# Leknin Villa

The website for Leknin Villa in Tangalle, Sri Lanka. A static [Astro](https://astro.build) site hosted on Cloudflare Workers static assets.

## Run it locally

You need Node.js 22.23.4 or later in the 22 series, or a newer even-numbered release.

```sh
npm install
npm run dev
```

Open http://localhost:4321. VS Code will offer to install the official Astro extension; accept it.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with live reload |
| `npm run check` | Checks types in `.astro` and `.ts` files |
| `npm run build` | Checks types, then builds the site into `dist/` |
| `npm run preview` | Serves `dist/` through Cloudflare's local runtime, with the real response headers. Build first |
| `npm run deploy:check` | Builds, then validates the Cloudflare configuration without uploading anything |

Project rules are in [CLAUDE.md](CLAUDE.md). Background is in [docs/](docs/).
