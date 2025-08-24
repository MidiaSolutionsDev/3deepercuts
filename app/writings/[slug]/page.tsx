import { getAllWritings, getWriting } from '@/lib/content'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  const writings = await getAllWritings()
  return writings.map(w => ({ slug: w.slug }))
}

export async function generateMetadata(
  { params }: { params: { slug: string } }
): Promise<Metadata> {
  const { frontmatter } = await getWriting(params.slug)
  return {
    title: `${frontmatter.title} — 3DEEPERCUTS`,
    description: frontmatter.dek,
  }
}

export default async function WritingPage({ params }: { params: { slug: string } }) {
  const { content, frontmatter } = await getWriting(params.slug)
  return (
    <article className="prose prose-neutral prose-headings:font-display">
      <h1>{frontmatter.title}</h1>
      {frontmatter.dek && <p className="lead">{frontmatter.dek}</p>}
      {content}
    </article>
  )
}
