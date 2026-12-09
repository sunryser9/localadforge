'use client'

import { useRef, useState } from 'react'
import { AlertCircle, Loader2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BriefForm } from '@/components/brief-form'
import { ApiKeyPanel } from '@/components/api-key-panel'
import { OutputPanel } from '@/components/output/output-panel'
import { EmptyState } from '@/components/output/empty-state'
import { LoadingState } from '@/components/output/loading-state'
import { useLocalStorage } from '@/hooks/use-local-storage'
import { generateForge } from '@/lib/generate'
import { SAMPLE_INPUT, SAMPLE_OUTPUT } from '@/lib/sample'
import type { BusinessInput, ForgeOutput, Provider } from '@/lib/types'

const EMPTY_INPUT: BusinessInput = {
  businessName: '',
  location: '',
  niche: 'MedSpa',
  customNiche: '',
  offer: '',
  goal: 'Stop Ad Fatigue',
}

export function ForgeApp() {
  const [input, setInput] = useState<BusinessInput>(EMPTY_INPUT)
  const [output, setOutput] = useState<ForgeOutput | null>(null)
  const [outputFor, setOutputFor] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const [storedProvider, setProvider] = useLocalStorage('laf:provider', 'openrouter')
  const provider: Provider = storedProvider === 'openai' ? 'openai' : 'openrouter'
  const [apiKey, setApiKey] = useLocalStorage(`laf:key:${provider}`)
  const [model, setModel] = useLocalStorage(`laf:model:${provider}`)

  function handleApiKeyChange(key: string) {
    if (provider === 'openai' && key.startsWith('sk-or-')) {
      setProvider('openrouter')
      window.localStorage.setItem('laf:key:openrouter', key)
      window.dispatchEvent(new Event('localadforge-storage'))
      return
    }
    setApiKey(key)
  }

  const missing: string[] = []
  if (!input.businessName.trim()) missing.push('business name')
  if (!input.location.trim()) missing.push('city/neighborhood')
  if (!input.offer.trim()) missing.push('offer')
  if (input.niche === 'Custom' && !input.customNiche.trim()) missing.push('custom niche')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (missing.length) {
      setError(`Please add: ${missing.join(', ')}.`)
      return
    }
    if (!apiKey) {
      setError('Add your OpenRouter or OpenAI API key to generate. Or load the example output to preview.')
      document.getElementById('apiKey')?.focus()
      return
    }

    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    setLoading(true)
    setError(null)
    try {
      const result = await generateForge({ provider, apiKey, model, input, signal: controller.signal })
      setOutput(result)
      setOutputFor(input.businessName)
    } catch (err) {
      if ((err as Error).name === 'AbortError') return
      setError((err as Error).message || 'Something went wrong. Please try again.')
    } finally {
      if (abortRef.current === controller) setLoading(false)
    }
  }

  function loadExample() {
    setInput(SAMPLE_INPUT)
    setOutput(SAMPLE_OUTPUT)
    setOutputFor(SAMPLE_INPUT.businessName)
    setError(null)
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 md:px-6 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:py-10">
      <aside className="flex flex-col gap-6 lg:sticky lg:top-6 lg:self-start">
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Business brief</h2>
            <button
              type="button"
              onClick={loadExample}
              className="text-xs text-primary underline-offset-4 hover:underline"
            >
              Fill example
            </button>
          </div>

          <BriefForm value={input} onChange={setInput} />

          <ApiKeyPanel
            provider={provider}
            onProviderChange={setProvider}
            apiKey={apiKey}
            onApiKeyChange={handleApiKeyChange}
            model={model}
            onModelChange={setModel}
          />

          {error && (
            <p role="alert" className="flex gap-2 rounded-lg bg-destructive/10 p-3 text-sm leading-relaxed text-destructive">
              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {error}
            </p>
          )}

          <Button type="submit" size="lg" disabled={loading} className="h-11 text-sm">
            {loading ? (
              <>
                <Loader2 className="animate-spin" aria-hidden="true" />
                Forging your ad kit…
              </>
            ) : (
              <>
                <Sparkles aria-hidden="true" />
                Forge ad kit
              </>
            )}
          </Button>
        </form>
      </aside>

      <section aria-label="Generated output" className="min-w-0">
        {loading ? (
          <LoadingState />
        ) : output ? (
          <OutputPanel output={output} businessName={outputFor} />
        ) : (
          <EmptyState onLoadExample={loadExample} />
        )}
      </section>
    </div>
  )
}
