export const NICHES = [
  'MedSpa',
  'Dental Clinic',
  'Gym/Fitness',
  'Real Estate',
  'Roofers/Home Services',
  'Custom',
] as const

export type Niche = (typeof NICHES)[number]

export const GOALS = ['Stop Ad Fatigue', 'Lower CPL'] as const
export type Goal = (typeof GOALS)[number]

export type Provider = 'openrouter' | 'openai'

export interface BusinessInput {
  businessName: string
  location: string
  niche: Niche
  customNiche: string
  offer: string
  goal: Goal
}

export interface ScriptBeat {
  time: string
  voiceover: string
  onScreenText: string
}

export interface AdScript {
  title: string
  angle: string
  hook: string
  beats: ScriptBeat[]
  cta: string
}

export interface ImagePrompt {
  frame: string
  purpose: string
  prompt: string
}

export interface Outreach {
  dm: string
  emailSubject: string
  email: string
}

export interface ForgeOutput {
  scripts: AdScript[]
  imagePrompts: ImagePrompt[]
  outreach: Outreach
}
