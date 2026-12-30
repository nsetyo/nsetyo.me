import { getCollection, getEntry } from 'astro:content'
import * as MainMd from '@/content/index.md'
import jsdom from 'jsdom'
import { twJoin, twMerge } from 'tailwind-merge'

export const clsx = twMerge
export const clss = twJoin

export function getSummary(content: string) {
	// Excerpts in the post lists are text-only: strip images (and any
	// paragraph left empty by removing them) so no article image shows up.
	const stripImages = (html: string) => {
		const dom = new jsdom.JSDOM(html)
		const doc = dom.window.document
		doc.querySelectorAll('img, figure, picture').forEach((el) => el.remove())
		doc.querySelectorAll('p').forEach((p) => {
			if (!p.textContent?.trim()) p.remove()
		})
		return doc.body.innerHTML
	}

	if (content.includes('<!--more-->')) return stripImages(content.split('<!--more-->')[0])

	const dom = new jsdom.JSDOM(content)

	for (const p of dom.window.document.body.querySelectorAll('p')) {
		p.querySelectorAll('img, figure, picture').forEach((el) => el.remove())
		if (p.textContent?.trim()) return p.innerHTML
	}

	return undefined
}

function stripMarkdown(text: string) {
	return text
		.replace(/```[\s\S]*?```/g, ' ') // fenced code
		.replace(/<!--[\s\S]*?-->/g, ' ') // html comments
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // images
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // links -> link text
		.replace(/<[^>]*>/g, ' ') // html tags
		.replace(/^\s{0,3}#{1,6}\s+/gm, '') // headings
		.replace(/^\s{0,3}[>*+-]\s+/gm, '') // blockquotes and list markers
		.replace(/[*_`]/g, '') // emphasis and code marks
		.replace(/\s+/g, ' ')
		.trim()
}

// Meta descriptions read the frontmatter description when there is one and
// otherwise fall back to the opening paragraph, so the tag never carries raw
// markdown and never grows past what search engines and social cards show.
export function metaDescription(description: string | undefined, body: string | undefined) {
	const source = description?.trim() || body?.split(/\n{2,}/).find((block) => block.trim()) || ''

	const plain = stripMarkdown(source)

	if (!plain) return ''

	const max = 155

	if (plain.length <= max) return plain

	const cut = plain.slice(0, max)
	const lastSpace = cut.lastIndexOf(' ')

	return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim().replace(/[,;:.\-–—]+$/, '')}...`
}

export function readingTimeMinutes(content: string) {
	const text = content
		.replace(/```[\s\S]*?```/g, ' ') // fenced code blocks
		.replace(/`[^`]*`/g, ' ') // inline code
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // images
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // links -> link text
		.replace(/<[^>]*>/g, ' ') // html tags
		.replace(/[#>*_\-~]/g, ' ') // markdown markers
	const words = text.split(/\s+/).filter(Boolean).length
	return Math.max(1, Math.ceil(words / 200))
}

export function readingTimeLabel(content: string | undefined) {
	if (!content) return ''
	return `${readingTimeMinutes(content)} min read`
}

export function dateFormat(date: string | Date) {
	const options: Intl.DateTimeFormatOptions = {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
	}

	return new Date(date).toLocaleDateString('id-ID', options)
}

export function toTitleCase(str: string) {
	return str.replace(
		/\w\S*/g,
		(txt) => txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase(),
	)
}

export async function getMenu() {
	const pages = await getCollection('pages')

	return pages
		.filter((p) => p.data.menu)
		.map((p) => {
			const data = { ...p.data, menu: p.data.menu ?? 0 }

			return { ...p, data }
		})
		.toSorted((a, b) => (b.data.menu > a.data.menu ? -1 : 1))
		.map((p) => {
			return { title: toTitleCase(p.id), href: `/${p.id}` }
		})
}

export async function getConfig() {
	const page = await getEntry('pages', MainMd.frontmatter.slug ?? 'index')

	if (!page) throw new Error("Couldn't find main markdownc page")

	return { ...page.data, page }
}
