import { SiteHeader } from '@/components/site-header'
import { RegistrarFlow } from '@/components/registrar/registrar-flow'

export default function RegistrarPage() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="px-4 py-12 sm:px-6">
        <RegistrarFlow />
      </main>
    </div>
  )
}
