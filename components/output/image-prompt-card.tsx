import { CopyButton } from '@/components/copy-button'
import type { ImagePrompt } from '@/lib/types'

export function ImagePromptCard({ item, index }: { item: ImagePrompt; index: number }) {
  return (
    <article className="flex gap-4 rounded-2xl border border-border bg-card p-4">
      <div
        className="flex aspect-[9/16] w-20 shrink-0 flex-col items-center justify-between rounded-lg border-2 border-dashed border-primary/30 bg-secondary p-2 sm:w-24"
        aria-hidden="true"
      >
        <span className="font-mono text-xs text-secondary-foreground">9:16</span>
        <span className="text-3xl font-semibold text-secondary-foreground">{index + 1}</span>
        <span className="font-mono text-xs text-secondary-foreground/70">CapCut</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="text-sm font-semibold">{item.frame}</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">{item.purpose}</p>
          </div>
          <CopyButton text={item.prompt} />
        </div>
        <p className="rounded-lg bg-muted p-3 font-mono text-xs leading-relaxed text-foreground/85">{item.prompt}</p>
      </div>
    </article>
  )
}
