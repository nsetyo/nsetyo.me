## Setup

The build needs the public base URL of the site. Copy the example env file and
fill it in before your first build:

```sh
cp .env.example .env
```

`SITE_BASE_URL` has no default on purpose: it drives Astro's `site` and the
generated sitemap and social cards, so a build without it fails rather than
producing wrong absolute URLs. On Cloudflare Pages the same variable is set in
the project's build environment.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Credit

This theme is based off of the
[spotlight](https://tailwindcss.com/plus/templates/spotlight/).
