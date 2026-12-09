export function LoadingState() {
  return (
    <div role="status" aria-live="polite" className="flex flex-col gap-5">
      <span className="sr-only">Generating your ad kit…</span>
      <div className="h-11 w-80 max-w-full animate-pulse rounded-lg bg-muted" />
      <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col gap-4 rounded-3xl bg-ink p-5" style={{ animationDelay: `${i * 120}ms` }}>
            <div className="h-3 w-32 animate-pulse rounded bg-ink-foreground/15" />
            <div className="h-5 w-48 animate-pulse rounded bg-ink-foreground/20" />
            {[0, 1, 2, 3, 4].map((j) => (
              <div key={j} className="flex gap-3">
                <div className="h-5 w-12 shrink-0 animate-pulse rounded bg-ink-foreground/15" />
                <div className="h-10 flex-1 animate-pulse rounded bg-ink-foreground/10" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
