import { getEpisodeSource } from '@/lib/content'
import { compileMDX } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'

export async function generateStaticParams() {
  const fs = await import('node:fs')
  const path = await import('node:path')
  const dirPath = path.join(process.cwd(), 'content', 'podcast')
  if (!fs.existsSync(dirPath)) return []
  const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.mdx'))
  return files.map(f => ({ slug: f.replace(/\.mdx$/, '') }))
}

export default async function EpisodePage({ params }: { params: { slug: string } }) {
  const { data, content: body } = getEpisodeSource(params.slug)
  const { content } = await compileMDX({
    source: body,
    options: { mdxOptions: { remarkPlugins: [remarkGfm] } },
  })

  return (
    <article className="prose prose-neutral prose-headings:font-display">
      <h1>{data.title}</h1>
      {data.audioUrl && (
        <div className="not-prose my-4">
          <iframe
            src={data.audioUrl}
            width="100%"
            height="166"
            allow="autoplay"
            className="h-40 w-full rounded"
          />
        </div>
      )}
      {content}
    </article>
  )
}
