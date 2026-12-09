'use client'

import { useState } from 'react'
import { Eye, EyeOff, KeyRound, Trash2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PROVIDERS } from '@/lib/generate'
import type { Provider } from '@/lib/types'
import { cn } from '@/lib/utils'

export function ApiKeyPanel({
  provider,
  onProviderChange,
  apiKey,
  onApiKeyChange,
  model,
  onModelChange,
}: {
  provider: Provider
  onProviderChange: (p: Provider) => void
  apiKey: string
  onApiKeyChange: (k: string) => void
  model: string
  onModelChange: (m: string) => void
}) {
  const [visible, setVisible] = useState(false)
  const config = PROVIDERS[provider]

  return (
    <section aria-labelledby="byok-heading" className="flex flex-col gap-4 rounded-xl border border-dashed border-input bg-muted/60 p-4">
      <div className="flex items-start gap-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
          <KeyRound className="size-4" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-1">
          <h2 id="byok-heading" className="text-sm font-semibold">
            Bring your own API key
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Stored only in this browser&apos;s localStorage and sent directly to {config.label}. No server, no
            markup — $0 to host.
          </p>
        </div>
      </div>

      <div role="radiogroup" aria-label="AI provider" className="grid grid-cols-2 gap-1 rounded-lg border border-input bg-card p-1">
        {(Object.keys(PROVIDERS) as Provider[]).map((p) => {
          const active = provider === p
          return (
            <button
              key={p}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onProviderChange(p)}
              className={cn(
                'h-7 rounded-md text-xs font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {PROVIDERS[p].label}
            </button>
          )
        })}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="apiKey">{config.label} API key</Label>
          <a
            href={config.keyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-primary underline-offset-4 hover:underline"
          >
            Get a key
          </a>
        </div>
        <div className="relative">
          <Input
            id="apiKey"
            type={visible ? 'text' : 'password'}
            autoComplete="off"
            spellCheck={false}
            placeholder={config.keyHint}
            value={apiKey}
            onChange={(e) => onApiKeyChange(e.target.value.trim())}
            className="h-10 bg-card pr-18 font-mono text-xs md:text-xs"
          />
          <div className="absolute top-1/2 right-1.5 flex -translate-y-1/2 items-center">
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              className="flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label={visible ? 'Hide API key' : 'Show API key'}
            >
              {visible ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
            </button>
            {apiKey && (
              <button
                type="button"
                onClick={() => onApiKeyChange('')}
                className="flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-destructive"
                aria-label="Remove saved API key"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="model">Model</Label>
        <Input
          id="model"
          spellCheck={false}
          placeholder={config.defaultModel}
          value={model}
          onChange={(e) => onModelChange(e.target.value)}
          className="h-9 bg-card font-mono text-xs md:text-xs"
        />
        <p className="text-xs text-muted-foreground">
          Leave blank for <span className="font-mono">{config.defaultModel}</span>.
        </p>
      </div>
    </section>
  )
}
