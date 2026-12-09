import { Hammer } from 'lucide-react'

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 md:flex-row md:items-end md:justify-between md:px-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Hammer className="size-4" aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold tracking-tight">LocalAdForge</span>
            <span className="rounded-md border border-border px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
              v0.1 · MIT
            </span>
          </div>
          <h1 className="max-w-2xl text-2xl font-semibold tracking-tight text-balance md:text-3xl">
            Meta ad scripts, visual prompts &amp; spec outreach for local businesses.
          </h1>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-pretty text-muted-foreground">
          Turn one brief into a ready-to-shoot Reels kit with hooks written for the neighborhood, not the nation.
        </p>
      </div>
    </header>
  )
}
