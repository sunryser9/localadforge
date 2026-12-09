'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'

export function CopyButton({
  text,
  label = 'Copy',
  className,
  tone = 'light',
}: {
  text: string
  label?: string
  className?: string
  tone?: 'light' | 'dark'
}) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        'inline-flex h-7 items-center gap-1.5 rounded-md px-2 font-mono text-xs transition-colors focus-visible:ring-3 focus-visible:outline-none',
        tone === 'light'
          ? 'border border-border bg-card text-muted-foreground hover:text-foreground focus-visible:ring-ring/50'
          : 'border border-ink-foreground/15 text-ink-foreground/70 hover:bg-ink-foreground/10 hover:text-ink-foreground focus-visible:ring-accent/60',
        className,
      )}
    >
      {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied' : label}</span>
    </button>
  )
}
