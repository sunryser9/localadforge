import { Button } from '@/components/ui/button'

const DELIVERABLES = [
  { label: 'A', title: '3 × 18s voiceover scripts', body: 'Beat-by-beat VO and captions with hooks written for your neighborhood.' },
  { label: 'B', title: '4 × 9:16 image prompts', body: 'Photoreal frames that match the scripts, ready for CapCut b-roll.' },
  { label: 'C', title: 'Spec outreach', body: 'A low-pressure DM and email to pitch the free spec video.' },
]

export function EmptyState({ onLoadExample }: { onLoadExample: () => void }) {
  return (
    <div className="flex flex-col gap-8 rounded-2xl border border-border bg-card p-6 md:p-10">
      <div className="flex max-w-xl flex-col gap-3">
        <h2 className="text-2xl font-semibold tracking-tight text-balance">Your ad kit will appear here.</h2>
        <p className="leading-relaxed text-pretty text-muted-foreground">
          Fill in the brief, add your key, and hit Forge. One request produces everything you need to shoot, edit, and
          pitch a spec ad.
        </p>
      </div>
      <ul className="grid gap-4 md:grid-cols-3">
        {DELIVERABLES.map((d) => (
          <li key={d.label} className="flex flex-col gap-2 rounded-xl bg-muted p-4">
            <span className="flex size-7 items-center justify-center rounded-md bg-card font-mono text-xs font-semibold text-primary">
              {d.label}
            </span>
            <h3 className="text-sm font-semibold">{d.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{d.body}</p>
          </li>
        ))}
      </ul>
      <div>
        <Button variant="outline" size="lg" onClick={onLoadExample}>
          See an example output
        </Button>
      </div>
    </div>
  )
}
