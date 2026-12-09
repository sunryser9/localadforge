import { SYSTEM_PROMPT, buildUserPrompt } from './prompt'
import type { BusinessInput, ForgeOutput, Provider } from './types'

export const PROVIDERS: Record<
  Provider,
  { label: string; endpoint: string; defaultModel: string; keyHint: string; keyUrl: string }
> = {
  openrouter: {
    label: 'OpenRouter',
    endpoint: 'https://openrouter.ai/api/v1/chat/completions',
    defaultModel: 'openrouter/free',
    keyHint: 'sk-or-v1-...',
    keyUrl: 'https://openrouter.ai/keys',
  },
  openai: {
    label: 'OpenAI',
    endpoint: 'https://api.openai.com/v1/chat/completions',
    defaultModel: 'gpt-4.1-mini',
    keyHint: 'sk-...',
    keyUrl: 'https://platform.openai.com/api-keys',
  },
}

function extractJson(text: string): unknown {
  const cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '').trim()
  try {
    return JSON.parse(cleaned)
  } catch {
    const start = cleaned.indexOf('{')
    const end = cleaned.lastIndexOf('}')
    if (start !== -1 && end > start) return JSON.parse(cleaned.slice(start, end + 1))
    throw new Error('The model did not return valid JSON. Try again or switch models.')
  }
}

function asString(v: unknown) {
  return typeof v === 'string' ? v : ''
}

function normalize(raw: unknown): ForgeOutput {
  const data = (raw ?? {}) as Record<string, unknown>
  const scripts = Array.isArray(data.scripts) ? data.scripts : []
  const prompts = Array.isArray(data.imagePrompts) ? data.imagePrompts : []
  const outreach = (data.outreach ?? {}) as Record<string, unknown>

  const result: ForgeOutput = {
    scripts: scripts.slice(0, 3).map((s: Record<string, unknown>) => ({
      title: asString(s.title),
      angle: asString(s.angle),
      hook: asString(s.hook),
      cta: asString(s.cta),
      beats: (Array.isArray(s.beats) ? s.beats : []).map((b: Record<string, unknown>) => ({
        time: asString(b.time),
        voiceover: asString(b.voiceover),
        onScreenText: asString(b.onScreenText),
      })),
    })),
    imagePrompts: prompts.slice(0, 4).map((p: Record<string, unknown>) => ({
      frame: asString(p.frame),
      purpose: asString(p.purpose),
      prompt: asString(p.prompt),
    })),
    outreach: {
      dm: asString(outreach.dm),
      emailSubject: asString(outreach.emailSubject),
      email: asString(outreach.email),
    },
  }

  if (result.scripts.length === 0 && result.imagePrompts.length === 0) {
    throw new Error('The model response was missing scripts and prompts. Try again.')
  }
  return result
}

export async function generateForge({
  provider,
  apiKey,
  model,
  input,
  signal,
}: {
  provider: Provider
  apiKey: string
  model: string
  input: BusinessInput
  signal?: AbortSignal
}): Promise<ForgeOutput> {
  const config = PROVIDERS[provider]
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
  }
  if (provider === 'openrouter') {
    headers['HTTP-Referer'] = window.location.origin
    headers['X-Title'] = 'LocalAdForge'
  }

  const resolvedModel = model.trim() || config.defaultModel
  // The free router can land on models without JSON mode; extractJson handles plain text.
  const supportsJsonMode = resolvedModel !== 'openrouter/free'

  const res = await fetch(config.endpoint, {
    method: 'POST',
    headers,
    signal,
    body: JSON.stringify({
      model: resolvedModel,
      temperature: 0.85,
      ...(supportsJsonMode && { response_format: { type: 'json_object' } }),
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: buildUserPrompt(input) },
      ],
    }),
  })

  if (!res.ok) {
    let message = `${config.label} returned ${res.status}.`
    try {
      const err = await res.json()
      const detail = err?.error?.message
      if (detail) message = `${config.label}: ${detail}`
    } catch {}
    if (res.status === 401) message = `${config.label} rejected the API key. Double-check it and try again.`
    throw new Error(message)
  }

  const json = await res.json()
  const content = json?.choices?.[0]?.message?.content
  if (typeof content !== 'string') throw new Error('Empty response from the model.')
  return normalize(extractJson(content))
}
