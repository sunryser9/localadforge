'use client'

import { ChevronDown } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { GOALS, NICHES, type BusinessInput, type Goal, type Niche } from '@/lib/types'

export function BriefForm({
  value,
  onChange,
}: {
  value: BusinessInput
  onChange: (next: BusinessInput) => void
}) {
  function set<K extends keyof BusinessInput>(key: K, v: BusinessInput[K]) {
    onChange({ ...value, [key]: v })
  }

  return (
    <fieldset className="flex flex-col gap-5">
      <legend className="sr-only">Business brief</legend>

      <div className="flex flex-col gap-2">
        <Label htmlFor="businessName">Business name</Label>
        <Input
          id="businessName"
          required
          maxLength={80}
          placeholder="Glow Lab Aesthetics"
          value={value.businessName}
          onChange={(e) => set('businessName', e.target.value)}
          className="h-10 bg-card"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="location">City / Neighborhood</Label>
        <Input
          id="location"
          required
          maxLength={80}
          placeholder="South Austin, TX"
          value={value.location}
          onChange={(e) => set('location', e.target.value)}
          className="h-10 bg-card"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="niche">Target niche</Label>
        <div className="relative">
          <select
            id="niche"
            value={value.niche}
            onChange={(e) => set('niche', e.target.value as Niche)}
            className="h-10 w-full appearance-none rounded-lg border border-input bg-card px-2.5 pr-9 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"
          >
            {NICHES.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>
        {value.niche === 'Custom' && (
          <Input
            aria-label="Custom niche"
            required
            maxLength={60}
            placeholder="e.g. Dog Groomer, HVAC, Chiropractor"
            value={value.customNiche}
            onChange={(e) => set('customNiche', e.target.value)}
            className="h-10 bg-card"
          />
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="offer">Current ad offer</Label>
        <Input
          id="offer"
          required
          maxLength={120}
          placeholder="$500 Gift Voucher"
          value={value.offer}
          onChange={(e) => set('offer', e.target.value)}
          className="h-10 bg-card"
        />
      </div>

      <div role="radiogroup" aria-labelledby="goal-label" className="flex flex-col gap-2">
        <span id="goal-label" className="text-sm leading-none font-medium">
          Goal
        </span>
        <div className="grid grid-cols-2 gap-1 rounded-lg border border-input bg-muted p-1">
          {GOALS.map((g: Goal) => {
            const active = value.goal === g
            return (
              <button
                key={g}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => set('goal', g)}
                className={cn(
                  'h-8 rounded-md text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                  active ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {g}
              </button>
            )
          })}
        </div>
      </div>
    </fieldset>
  )
}
