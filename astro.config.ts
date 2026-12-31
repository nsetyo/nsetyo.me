import { defineConfig, envField } from 'astro/config'
import { loadEnv } from 'vite'

import { unified } from '@astrojs/markdown-remark'
import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import rehypeClassNames from 'rehype-class-names'
import emoji from 'remark-emoji'

const { SITE_BASE_URL } = loadEnv(process.env.NODE_ENV ?? 'prod', process.cwd(), '')

export default defineConfig({
	site: SITE_BASE_URL,
	// Astro 7 defaults to JSX whitespace stripping; keep the previous
	// HTML-aware compression so rendered spacing does not change.
	compressHTML: true,
	env: {
		schema: {
			SITE_TITLE: envField.string({
				access: 'public',
				context: 'server',
				default: SITE_BASE_URL.replace('/https://', ''),
				optional: true,
			}),
			SITE_LOCALE: envField.string({
				access: 'public',
				context: 'server',
				default: 'en',
				optional: true,
			}),
		},
	},
	image: {
		service: {
			entrypoint: 'src/images.ts',
		},
	},
	integrations: [mdx(), sitemap(), react()],
	markdown: {
		// Astro 7 renders Markdown with Sätteri by default; this site uses
		// remark/rehype plugins, so stay on the unified pipeline.
		processor: unified({
			remarkPlugins: [
				[
					emoji,
					{
						accessible: true,
					},
				],
			],
			rehypePlugins: [
				[
					rehypeClassNames,
					{
						'section.footnotes': 'text-sm mt-24',
					},
				],
			],
		}),
		shikiConfig: {
			theme: 'material-theme',
		},
	},
	vite: { plugins: [tailwindcss()] },
})
