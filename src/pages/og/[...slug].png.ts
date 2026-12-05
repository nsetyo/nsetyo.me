import type { APIRoute, GetStaticPaths } from 'astro'

import { getCollection } from 'astro:content'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import satori from 'satori'
import sharp from 'sharp'

// Self-hosted Newsreader (variable, latin subset) — the same serif the
// article body uses. One file covers weights 200-800.
const newsreader = readFileSync(
	join(process.cwd(), 'node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2'),
)

// Resolve a post's hero image from its frontmatter `image:` line.
// Returns the absolute source path, or null when the post has no hero.
function heroFileFor(slug: string): string | null {
	const base = join(process.cwd(), 'src/content/posts')
	const indexPath = join(base, slug, 'index.md')
	const singlePath = join(base, `${slug}.md`)
	const mdFile = existsSync(indexPath) ? indexPath : existsSync(singlePath) ? singlePath : null
	if (!mdFile) return null

	const frontmatter = readFileSync(mdFile, 'utf8').split('---')[1] ?? ''
	const match = frontmatter.match(/^image:\s*(\S+)\s*$/m)
	if (!match || !match[1].startsWith('./')) return null

	const resolved = join(dirname(mdFile), match[1])
	return existsSync(resolved) ? resolved : null
}

export const getStaticPaths: GetStaticPaths = async () => {
	const posts = await getCollection('posts')

	return [
		...posts.map((post) => ({
			params: { slug: post.id },
			props: {
				title: post.data.title,
				date: post.data.date ? post.data.date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }) : null,
			},
		})),
		{
			params: { slug: 'default' },
			props: {
				title: 'Software developer, code breaker, and lifelong learner.',
				date: null,
			},
		},
	]
}

type Props = {
	title: string
	date: string | null
}

export const GET: APIRoute<Props> = async ({ params, props }) => {
	const { title, date } = props

	// Shorter titles get a bigger size so the card stays balanced.
	const fontSize = title.length > 60 ? 48 : title.length > 40 ? 56 : 64

	// The post's hero, if it has one, as a faint full-bleed watermark
	// behind the text. Converted to PNG first: resvg cannot decode webp
	// data URIs. Any failure falls back to the plain text-only card.
	let heroBackground: string | null = null
	try {
		const heroFile = params.slug ? heroFileFor(params.slug) : null
		if (heroFile) {
			const png = await sharp(heroFile).resize(1200).png().toBuffer()
			heroBackground = `data:image/png;base64,${png.toString('base64')}`
		}
	} catch {
		heroBackground = null
	}

	const svg = await satori(
		{
			type: 'div',
			props: {
				// Absolute positioning: satori's column flex + space-between
				// misplaces the bottom block, so the two blocks are pinned
				// to the top and bottom explicitly instead.
				style: {
					width: 1200,
					height: 630,
					display: 'flex',
					background: '#f2f5f7',
					position: 'relative',
				},
				children: [
					heroBackground
						? {
								type: 'div',
								props: {
									style: {
										position: 'absolute',
										top: 0,
										left: 0,
										right: 0,
										bottom: 0,
										backgroundImage: `url(${heroBackground})`,
										backgroundSize: 'cover',
										backgroundPosition: 'center',
										opacity: 0.15,
									},
								},
							}
						: null,
					{
						type: 'div',
						props: {
							style: {
								display: 'flex',
								flexDirection: 'column',
								position: 'absolute',
								top: 72,
								left: 80,
							},
							children: [
								{
									type: 'div',
									props: {
										style: {
											width: 72,
											height: 8,
											background: '#5b7285',
											borderRadius: 4,
										},
									},
								},
								{
									type: 'div',
									props: {
										style: {
											fontSize: 28,
											color: '#5b7285',
											fontFamily: 'Newsreader',
											marginTop: 20,
										},
										children: 'nsetyo.me',
									},
								},
							],
						},
					},
					{
						type: 'div',
						props: {
							style: {
								display: 'flex',
								flexDirection: 'column',
								position: 'absolute',
								left: 80,
								right: 80,
								bottom: 72,
							},
							children: [
								{
									type: 'div',
									props: {
										style: {
											fontSize,
											lineHeight: 1.15,
											color: '#18181b',
											fontFamily: 'Newsreader',
											fontWeight: 700,
										},
										children: title,
									},
								},
								date
									? {
											type: 'div',
											props: {
												style: {
													fontSize: 26,
													color: '#71717a',
													fontFamily: 'Newsreader',
													marginTop: 24,
												},
												children: date,
											},
										}
									: null,
							],
						},
					},
				],
			},
		},
		{
			width: 1200,
			height: 630,
			fonts: [
				{ name: 'Newsreader', data: newsreader, weight: 400, style: 'normal' },
				{ name: 'Newsreader', data: newsreader, weight: 700, style: 'normal' },
			],
		},
	)

	const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } })
		.render()
		.asPng()

	return new Response(new Uint8Array(png), {
		headers: {
			'Content-Type': 'image/png',
			'Cache-Control': 'public, max-age=31536000, immutable',
		},
	})
}
