import type { BusinessInput, ForgeOutput } from './types'

export const SAMPLE_INPUT: BusinessInput = {
  businessName: 'Glow Lab Aesthetics',
  location: 'South Austin, TX',
  niche: 'MedSpa',
  customNiche: '',
  offer: '$500 Gift Voucher',
  goal: 'Stop Ad Fatigue',
}

export const SAMPLE_OUTPUT: ForgeOutput = {
  scripts: [
    {
      title: 'The Lady Bird Lake Walk',
      angle: 'Relatable local routine → small confidence win',
      hook: 'If you walk the Lady Bird Lake trail and avoid every reflection in the water… this is for you.',
      beats: [
        {
          time: '0-3s',
          voiceover: 'If you walk the Lady Bird Lake trail and avoid every reflection in the water…',
          onScreenText: 'South Austin, this is you?',
        },
        {
          time: '3-7s',
          voiceover: 'Texas sun is brutal on skin. Most of us just layer on more concealer and hope.',
          onScreenText: 'Texas sun ≠ your skin’s friend',
        },
        {
          time: '7-11s',
          voiceover: 'At Glow Lab on South Lamar, we build a plan around your skin — not a package.',
          onScreenText: 'A plan, not a package',
        },
        {
          time: '11-15s',
          voiceover: 'Right now, new clients get a five hundred dollar gift voucher toward any treatment.',
          onScreenText: '$500 voucher for new clients',
        },
        {
          time: '15-18s',
          voiceover: 'Tap below and claim yours before the month is out.',
          onScreenText: 'Tap to claim →',
        },
      ],
      cta: 'Tap below to claim your $500 Glow Lab gift voucher.',
    },
    {
      title: 'Brunch Line Confession',
      angle: 'Social-proof overheard-conversation format',
      hook: 'I overheard this in the brunch line on South Congress and had to share it.',
      beats: [
        {
          time: '0-3s',
          voiceover: 'I overheard this in the brunch line on South Congress and had to share it.',
          onScreenText: 'Overheard on SoCo',
        },
        {
          time: '3-7s',
          voiceover: '“I stopped wearing foundation to brunch. Glow Lab fixed my texture in three visits.”',
          onScreenText: '“3 visits. No foundation.”',
        },
        {
          time: '7-11s',
          voiceover: 'Glow Lab Aesthetics is a small South Austin medspa with real nurse injectors.',
          onScreenText: 'Real nurse injectors',
        },
        {
          time: '11-15s',
          voiceover: 'And this month they’re handing new clients a five hundred dollar voucher.',
          onScreenText: '$500 off your first plan',
        },
        {
          time: '15-18s',
          voiceover: 'Grab yours — the link’s right below.',
          onScreenText: 'Link below ↓',
        },
      ],
      cta: 'Grab your $500 voucher at the link below.',
    },
    {
      title: 'The Honest Price Talk',
      angle: 'Objection-first transparency, myth-busting cost',
      hook: 'Austin medspas don’t want you to know what this actually costs. So here it is.',
      beats: [
        {
          time: '0-3s',
          voiceover: 'Austin medspas don’t want you to know what this actually costs. So here it is.',
          onScreenText: 'What it ACTUALLY costs',
        },
        {
          time: '3-7s',
          voiceover: 'Most first visits run four to seven hundred dollars before you even see results.',
          onScreenText: '$400–$700 first visit',
        },
        {
          time: '7-11s',
          voiceover: 'At Glow Lab, your consult is free and you leave with a written plan and price.',
          onScreenText: 'Free consult + written price',
        },
        {
          time: '11-15s',
          voiceover: 'Plus a five hundred dollar voucher that covers most of that first treatment.',
          onScreenText: '$500 voucher included',
        },
        {
          time: '15-18s',
          voiceover: 'South Austin locals only — tap to book.',
          onScreenText: 'Locals only · Tap to book',
        },
      ],
      cta: 'Tap to book your free consult and lock in the $500 voucher.',
    },
  ],
  imagePrompts: [
    {
      frame: 'Frame 1 — Hook',
      purpose: 'Pattern interrupt: local scene the viewer instantly recognizes',
      prompt:
        'A woman in her early 30s walking the Lady Bird Lake hike-and-bike trail at golden hour, glancing away from her reflection in the calm water, Austin skyline softly blurred behind her, warm low sun, 35mm lens, shallow depth of field, candid documentary mood, vertical 9:16 aspect ratio, photorealistic, no text',
    },
    {
      frame: 'Frame 2 — Problem',
      purpose: 'Visualize the pain: harsh Texas sun on skin',
      prompt:
        'Close-up portrait of a woman squinting under harsh midday Texas sun on a South Congress sidewalk, visible natural skin texture and slight redness, high-contrast hard light, 85mm lens, honest and relatable mood, vertical 9:16 aspect ratio, photorealistic, no text',
    },
    {
      frame: 'Frame 3 — Solution',
      purpose: 'Build trust: calm, clinical but warm treatment room',
      prompt:
        'Bright minimalist medspa treatment room in South Austin, nurse injector in navy scrubs consulting a smiling client seated on a treatment chair, soft window light, plants and light oak details, 28mm lens, calm reassuring mood, vertical 9:16 aspect ratio, photorealistic, no text',
    },
    {
      frame: 'Frame 4 — Offer / CTA',
      purpose: 'Deliver the offer: tangible gift voucher moment',
      prompt:
        'Hands holding a sleek matte gift card envelope on a reception counter with a small vase of wildflowers, softly lit modern medspa lobby blurred behind, warm afternoon light, 50mm lens, celebratory but understated mood, vertical 9:16 aspect ratio, photorealistic, no text',
    },
  ],
  outreach: {
    dm: 'Hey! Huge fan of what you’re doing at Glow Lab. I make short Reels ads for South Austin businesses and got a little carried away — I already put together an 18-sec spec video around your $500 voucher. Totally free, no strings. Want me to send it over?',
    emailSubject: 'made something for glow lab',
    email:
      'Hi there,\n\nI was scrolling local ads and noticed Glow Lab’s $500 gift voucher — honestly a great offer, but the current creative leads with the price, so it’s easy to scroll past before the value lands.\n\nI make short vertical ads for South Austin businesses, so I put together an 18-second spec video that opens with a local hook (Lady Bird Lake) and saves the voucher for the payoff.\n\nIt’s yours to keep and run if you like it — no cost, no strings, no call required.\n\nWould it be okay if I sent the file over this week?\n\nThanks,\n[Your Name]',
  },
}
