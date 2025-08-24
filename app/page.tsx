import SubscribeBar from "@/components/SubscribeBar"
import { getAllWritings, getAllEpisodes } from "@/lib/content"

export default async function Home() {
  const writings = (await getAllWritings().catch(() => [])) ?? []
  const episodes = (typeof getAllEpisodes === "function" ? getAllEpisodes() : []).slice(0, 2)

  return (
    <>
      {/* Intro white card: left column */}
      <section className="relative mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="w-full md:w-1/2 lg:w-2/5 max-w-[560px] rounded bg-white p-8 md:p-10 shadow-md text-black">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight leading-tight">
  3DEEPERCUTS
</h1>


          <div className="mt-6 space-y-4 text-[15px] leading-7">
            <p><em>“Running toward the sound of chaos.”</em></p>
            <p>The male feminist who supports male menstruation</p>
            <p>Stories from the trenches of non-binary nature</p>
            <p>Helping you WIN in the trenches of medicine.</p>
          </div>
        </div>
      </section>

      {/* Content cards */}
      <section className="relative mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-6 md:grid-cols-3">
          <section className="space-y-6 md:col-span-2">
            <div className="rounded-2xl border border-brand-100/60 bg-white/90 p-6 shadow text-black">
              <h2 className="font-display text-2xl">Latest Writings</h2>
              {writings.length === 0 ? (
                <p className="mt-3 text-ink-muted">No writings yet.</p>
              ) : (
                <ul className="mt-3 list-disc pl-5">
                  {writings.slice(0, 3).map((w) => (
                    <li key={w.slug}>
                      <a href={`/writings/${w.slug}`} className="underline">
                        {w.title}
                      </a>
                      {w.dek && <span className="text-ink-muted"> — {w.dek}</span>}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-2xl border border-brand-100/60 bg-white/90 p-6 shadow text-black">
              <h2 className="font-display text-2xl">Latest Podcast Episodes</h2>
              {episodes.length === 0 ? (
                <p className="mt-3 text-ink-muted">No episodes yet.</p>
              ) : (
                <ul className="mt-3 list-disc pl-5">
                  {episodes.map((ep) => (
                    <li key={ep.slug}>
                      <a href={`/podcast/${ep.slug}`} className="underline">
                        {ep.title}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <aside className="space-y-6">
            <SubscribeBar />
          </aside>
        </div>
      </section>
    </>
  )
}
