import { TopBanner } from '@/components/top-banner'
import { SiteHeader } from '@/components/site-header'
import { ForgeApp } from '@/components/forge-app'

export default function Page() {
  return (
    <>
      <TopBanner />
      <SiteHeader />
      <main>
        <ForgeApp />
      </main>
    </>
  )
}
