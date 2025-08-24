import { getAllEpisodes } from '@/lib/content'

export const metadata = { title: 'Podcast — 3DEEPERCUTS' }

export default function PodcastIndex() {
  const episodes = getAllEpisodes()
  return (
    <div>
      <h1 className="font-display text-3xl">Podcast</h1>
      <ul className="mt-6 space-y-3">
        {episodes.map(ep => (
          <li key={ep.slug}>
            <a className="text-lg underline" href={`/podcast/${ep.slug}`}>
              {ep.number ? `#${ep.number} — ` : ''}{ep.title}
            </a>
            {ep.summary && <p className="text-ink-muted">{ep.summary}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}
