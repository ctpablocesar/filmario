'use client'
import { RegistroCard } from '@/components/registro-card'
import { SiteHeader } from '@/components/site-header'
import { useRegistros } from '@/hooks/use-regitros'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function MuroPage() {
  const { data: registros, isLoading, isError } = useRegistros()

  if (isLoading) return <p>Cargando registros...</p>
  if (isError) return <p>Error al cargar el muro</p>
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="font-serif text-4xl font-semibold">El muro</h1>
            <p className="text-muted-foreground">
              {registros?.length || 0} amigos han compartido sus gustos de cine.
              Toca una tarjeta para ver sus películas.
            </p>
          </div>
          <Link
            href="/registrar"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 font-medium text-primary-foreground transition-colors hover:bg-primary/85"
          >
            Añadir el mío <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {registros?.map((r) => (
            <RegistroCard key={r._id} registro={r as any} />
          ))}
        </div>
      </main>
    </div>
  )
}
