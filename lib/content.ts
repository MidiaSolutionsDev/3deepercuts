import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { compileMDX } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'

const ROOT = process.cwd()

// --- Writings ---
export type WritingMeta = { slug: string; title: string; date?: string; dek?: string; tags?: string[] }

export async function getAllWritings(): Promise<WritingMeta[]> {
  const dir = path.join(ROOT, 'content', 'writings')
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.mdx'))
    .map(filename => {
      const raw = fs.readFileSync(path.join(dir, filename), 'utf8')
      const { data } = matter(raw)
      return {
        slug: filename.replace(/\.mdx$/, ''),
        // @ts-ignore
        title: data.title ?? filename,
        // @ts-ignore
        date: data.date,
        // @ts-ignore
        dek: data.dek,
        // @ts-ignore
        tags: data.tags ?? [],
      }
    })
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
}

export async function getWriting(slug: string) {
  const file = path.join(ROOT, 'content', 'writings', `${slug}.mdx`)
  const source = fs.readFileSync(file, 'utf8')
  const { content, frontmatter } = await compileMDX<{ title:string; date?:string; dek?:string }>({
    source,
    options: { mdxOptions: { remarkPlugins: [remarkGfm] } }
  })
  return { content, frontmatter }
}

// --- Podcast ---
export type EpisodeMeta = { slug: string; title: string; number?: string; date?: string; audioUrl?: string; summary?: string }

export function getAllEpisodes(): EpisodeMeta[] {
  const dir = path.join(ROOT, 'content', 'podcast')
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.mdx'))
    .map(filename => {
      const raw = fs.readFileSync(path.join(dir, filename), 'utf8')
      const { data } = matter(raw)
      return {
        slug: filename.replace(/\.mdx$/, ''),
        // @ts-ignore
        title: data.title ?? filename,
        // @ts-ignore
        number: data.number,
        // @ts-ignore
        date: data.date,
        // @ts-ignore
        audioUrl: data.audioUrl,
        // @ts-ignore
        summary: data.summary,
      }
    })
    .sort((a, b) => (b.number ?? '').localeCompare(a.number ?? ''))
}

export function getEpisodeSource(slug: string) {
  const file = path.join(ROOT, 'content', 'podcast', `${slug}.mdx`)
  const raw = fs.readFileSync(file, 'utf8')
  return matter(raw) // { data, content }
}

// --- Special Stains (photos grid) ---
export type Photo = { src: string; alt?: string; caption?: string }
export function getSpecialStains(): Photo[] {
  const file = path.join(ROOT, 'content', 'special-stains', 'photos.json')
  if (!fs.existsSync(file)) return []
  return JSON.parse(fs.readFileSync(file, 'utf8'))
}
