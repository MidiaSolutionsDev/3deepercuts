import Image from 'next/image'
import { getSpecialStains } from '@/lib/content'

export const metadata = { title: 'Special Stains — 3DEEPERCUTS' }

export default function SpecialStainsPage() {
  const photos = getSpecialStains()
  return (
    <div>
      <h1 className="font-display text-3xl">Special Stains</h1>
      <div className="mt-6 columns-1 gap-4 sm:columns-2 md:columns-3">
        {photos.map((p, i) => (
          <figure key={i} className="mb-4 break-inside-avoid">
            <Image
              src={p.src}
              alt={p.alt ?? ''}
              width={1200}
              height={800}
              className="h-auto w-full rounded"
            />
            {p.caption && (
              <figcaption className="mt-2 text-sm text-ink-muted">
                {p.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  )
}
