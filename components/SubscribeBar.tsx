export default function SubscribeBar() {
  return (
    <div className="rounded-2xl border border-brand-100/60 bg-white/60 p-6">
      <h3 className="font-display text-xl">Get new essays & episodes</h3>
      <p className="mt-2 text-sm text-ink-muted">Subscribe for updates (Substack embed).</p>
      {/* Replace this with his actual Substack embed code */}
      <iframe
        src="https://substack.com/embed"
        className="mt-3 h-24 w-full"
        style={{ background: 'transparent' }}
      />
    </div>
  )
}
