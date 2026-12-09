import type { BusinessInput } from './types'

export function resolveNiche(input: BusinessInput) {
  return input.niche === 'Custom' ? input.customNiche.trim() || 'local business' : input.niche
}

export const SYSTEM_PROMPT = `You are a senior direct-response creative strategist who writes Meta (Facebook/Instagram Reels) ads for local businesses.
You write in plain, spoken, conversational English. No hype words like "revolutionary", "game-changer", "unlock", "elevate".
You always respond with a single valid JSON object and nothing else.`

export function buildUserPrompt(input: BusinessInput) {
  const niche = resolveNiche(input)
  const goalNote =
    input.goal === 'Stop Ad Fatigue'
      ? 'The current ads are fatigued (rising frequency, falling CTR). Each script must use a clearly DIFFERENT creative angle and pattern-interrupt hook so they can be rotated.'
      : 'The goal is lowering cost per lead. Scripts should pre-qualify viewers, remove friction, and make the next step (claim / book / message) feel tiny and specific.'

  return `Business: ${input.businessName}
Location: ${input.location}
Niche: ${niche}
Current offer: ${input.offer}
Goal: ${input.goal}

${goalNote}

Produce:
1. "scripts": exactly 3 vertical video voiceover scripts, each 18 seconds total when read aloud (~45-50 spoken words).
   - Each hook must be LOCAL: reference ${input.location} specifically (neighborhoods, landmarks, local habits, weather, commute, etc.).
   - Each script has 5 beats with these exact time ranges: "0-3s", "3-7s", "7-11s", "11-15s", "15-18s".
   - Each beat has "voiceover" (what is said) and "onScreenText" (max 6 words of bold caption text).
   - Include "title" (short internal name), "angle" (one-line description of the creative angle), "hook" (the first spoken line), and "cta" (final call to action mentioning the offer).
2. "imagePrompts": exactly 4 AI image prompts for 9:16 vertical frames to be used as CapCut b-roll that match the scripts.
   - Each has "frame" (e.g. "Frame 1 — Hook"), "purpose" (one line), and "prompt" (detailed, photographic, includes subject, setting in ${input.location}, lighting, lens, mood, and ends with "vertical 9:16 aspect ratio, photorealistic, no text").
3. "outreach": a non-salesy cold pitch to ${input.businessName}'s owner offering a FREE spec video already made for them.
   - "dm": a short Instagram/Facebook DM (under 70 words), friendly, curious, no pressure, mentions the spec video is already made.
   - "emailSubject": lowercase, casual, under 7 words.
   - "email": under 140 words, includes one specific observation about their current offer "${input.offer}", offers the spec video for free with no strings, ends with a low-friction question. Sign off as "[Your Name]".

Return JSON with exactly this shape:
{"scripts":[{"title":"","angle":"","hook":"","beats":[{"time":"0-3s","voiceover":"","onScreenText":""}],"cta":""}],"imagePrompts":[{"frame":"","purpose":"","prompt":""}],"outreach":{"dm":"","emailSubject":"","email":""}}`
}
