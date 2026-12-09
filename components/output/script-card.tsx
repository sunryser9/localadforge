import { CopyButton } from '@/components/copy-button'
import type { AdScript } from '@/lib/types'

function scriptToText(s: AdScript, index: number) {
  const beats = s.beats.map((b) => `[${b.time}] VO: ${b.voiceover}\n        TEXT: ${b.onScreenText}`).join('\n')
  return `SCRIPT ${index + 1} — ${s.title}\nAngle: ${s.angle}\n\n${beats}\n\nCTA: ${s.cta}`
}

export function ScriptCard({ script, index }: { script: AdScript; index: number }) {
  const wordCount = script.beats.reduce((n, b) => n + b.voiceover.split(/\s+/).filter(Boolean).length, 0)

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-ink text-ink-foreground shadow-lg ring-1 ring-ink/10">
      <header className="flex flex-col gap-3 border-b border-ink-foreground/10 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-ink-foreground/60">
            Script {index + 1} · 9:16 · 18s · {wordCount}w
          </span>
          <CopyButton tone="dark" text={scriptToText(script, index)} />
        </div>
        <h3 className="text-lg leading-snug font-semibold text-balance">{script.title}</h3>
        <p className="text-sm leading-relaxed text-ink-foreground/70">{script.angle}</p>
      </header>

      <ol className="flex flex-1 flex-col">
        {script.beats.map((beat, i) => (
          <li key={i} className="flex gap-4 border-b border-ink-foreground/10 px-5 py-4 last:border-b-0">
            <span
              className={
                i === 0
                  ? 'h-fit shrink-0 rounded bg-accent px-1.5 py-0.5 font-mono text-xs font-medium text-accent-foreground'
                  : 'h-fit shrink-0 rounded border border-ink-foreground/15 px-1.5 py-0.5 font-mono text-xs text-ink-foreground/60'
              }
            >
              {beat.time}
            </span>
            <div className="flex min-w-0 flex-col gap-2">
              <p className="text-sm leading-relaxed">{beat.voiceover}</p>
              {beat.onScreenText && (
                <p className="w-fit rounded-md bg-ink-foreground px-2 py-1 text-xs font-bold tracking-wide text-ink uppercase">
                  {beat.onScreenText}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>

      <footer className="bg-ink-foreground/5 px-5 py-4">
        <p className="font-mono text-xs text-accent uppercase">CTA</p>
        <p className="mt-1 text-sm leading-relaxed">{script.cta}</p>
      </footer>
    </article>
  )
}
