import { ArrowRight, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SITE } from '@/lib/site'

export function TopBanner() {
  return (
    <div className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-3 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between md:px-6">
        <p className="text-sm text-pretty text-ink-foreground/80">
          <span className="font-mono text-xs tracking-wide text-accent uppercase">Open source</span>
          <span className="mx-2 text-ink-foreground/30" aria-hidden="true">
            /
          </span>
          Free forever. Bring your own key — nothing leaves your browser except the API call.
        </p>
        <div className="flex items-center gap-2">
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex h-8 items-center gap-1.5 rounded-lg border border-ink-foreground/20 px-3 text-sm font-medium text-ink-foreground transition-colors hover:bg-ink-foreground/10 focus-visible:ring-3 focus-visible:ring-accent/60 focus-visible:outline-none',
            )}
          >
            <Star className="size-4 text-accent" aria-hidden="true" />
            Star on GitHub
          </a>
          <a
            href={SITE.proTrialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-accent px-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 focus-visible:ring-3 focus-visible:ring-accent/60 focus-visible:outline-none"
          >
            Try Cloud Hosted Pro
            <span className="hidden font-normal sm:inline">(7-Day Free Trial)</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}
