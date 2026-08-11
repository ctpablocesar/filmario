import SearchForm from '@/components/search-form'
import { SiteHeader } from '@/components/site-header'

export default function BuscarPage() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h1 className="mb-8 font-serif text-3xl font-semibold">
          Buscar película
        </h1>
        <SearchForm />
      </main>
    </div>
  )
}
