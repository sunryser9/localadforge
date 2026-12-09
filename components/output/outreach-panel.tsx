import { Mail, MessageCircle } from 'lucide-react'
import { CopyButton } from '@/components/copy-button'
import type { Outreach } from '@/lib/types'

export function OutreachPanel({ outreach, businessName }: { outreach: Outreach; businessName: string }) {
  return (
    <div className="grid gap-4 lg:grid-cols-5">
      <article className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 lg:col-span-2">
        <header className="flex items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <MessageCircle className="size-4 text-primary" aria-hidden="true" />
            Cold DM
          </h3>
          <CopyButton text={outreach.dm} />
        </header>
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs text-muted-foreground">To: {businessName || 'Business'} · Instagram</span>
          <p className="w-fit max-w-[95%] rounded-2xl rounded-bl-sm bg-primary px-4 py-3 text-sm leading-relaxed whitespace-pre-line text-primary-foreground">
            {outreach.dm}
          </p>
        </div>
      </article>

      <article className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 lg:col-span-3">
        <header className="flex items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <Mail className="size-4 text-primary" aria-hidden="true" />
            Email
          </h3>
          <CopyButton text={`Subject: ${outreach.emailSubject}\n\n${outreach.email}`} />
        </header>
        <dl className="flex flex-col divide-y divide-border rounded-lg border border-border">
          <div className="flex gap-3 px-3 py-2 text-sm">
            <dt className="w-16 shrink-0 font-mono text-xs leading-5 text-muted-foreground">Subject</dt>
            <dd className="font-medium">{outreach.emailSubject}</dd>
          </div>
          <div className="flex flex-col gap-2 p-3">
            <dt className="sr-only">Body</dt>
            <dd className="text-sm leading-relaxed whitespace-pre-line text-foreground/90">{outreach.email}</dd>
          </div>
        </dl>
      </article>
    </div>
  )
}
