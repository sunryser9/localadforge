'use client'

import { Clapperboard, ImageIcon, Send } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { ForgeOutput } from '@/lib/types'
import { ScriptCard } from './script-card'
import { ImagePromptCard } from './image-prompt-card'
import { OutreachPanel } from './outreach-panel'

export function OutputPanel({ output, businessName }: { output: ForgeOutput; businessName: string }) {
  return (
    <Tabs defaultValue="scripts" className="gap-5">
      <TabsList className="h-11 w-full justify-start overflow-x-auto bg-muted p-1 sm:w-fit">
        <TabsTrigger value="scripts" className="h-9 flex-none px-3">
          <Clapperboard aria-hidden="true" />
          Video Scripts
          <span className="font-mono text-xs text-muted-foreground">{output.scripts.length}</span>
        </TabsTrigger>
        <TabsTrigger value="prompts" className="h-9 flex-none px-3">
          <ImageIcon aria-hidden="true" />
          Image Prompts
          <span className="font-mono text-xs text-muted-foreground">{output.imagePrompts.length}</span>
        </TabsTrigger>
        <TabsTrigger value="outreach" className="h-9 flex-none px-3">
          <Send aria-hidden="true" />
          Spec Outreach
        </TabsTrigger>
      </TabsList>

      <TabsContent value="scripts">
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {output.scripts.map((s, i) => (
            <ScriptCard key={i} script={s} index={i} />
          ))}
        </div>
      </TabsContent>

      <TabsContent value="prompts">
        <div className="grid gap-4 xl:grid-cols-2">
          {output.imagePrompts.map((p, i) => (
            <ImagePromptCard key={i} item={p} index={i} />
          ))}
        </div>
      </TabsContent>

      <TabsContent value="outreach">
        <OutreachPanel outreach={output.outreach} businessName={businessName} />
      </TabsContent>
    </Tabs>
  )
}
