import { getAllWritings } from '@/lib/content'

export const metadata = { title: 'Writings — 3DEEPERCUTS' }

export default async function WritingsIndex() {
  const writings = await getAllWritings()
  return (
    <div>
      <h1 className="font-display text-3xl">Writings</h1>
      <ul className="mt-6 space-y-3">
        {writings.map(w => (
          <li key={w.slug}>
            <a className="text-lg underline" href={`/writings/${w.slug}`}>{w.title}</a>
            {w.dek && <p className="text-ink-muted">{w.dek}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}
