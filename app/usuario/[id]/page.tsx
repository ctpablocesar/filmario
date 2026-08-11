'use client'
import { MovieCard } from '@/components/movie-card'
import { SiteHeader } from '@/components/site-header'
import { useRegistroDetalle } from '@/hooks/use-registro-detalle'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { use } from 'react'

export default function UsuarioPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const { data: registro, isLoading, isError } = useRegistroDetalle(id)

  if (isLoading) return <p className="p-10 text-center">Cargando...</p>
  if (isError || !registro) notFound()

  const peliculas = registro.respuestas
  const iniciales = registro.nombre
    .split(' ')
    .map((p) => p[0].toLocaleUpperCase())
    .slice(0, 2)
    .join('')

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Link
          href="/muro"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Volver al muro
        </Link>

        {/* Encabezado del perfil */}
        <div className="mb-10 flex items-center gap-4">
          <span className="flex size-16 items-center justify-center rounded-full bg-secondary font-serif text-xl font-semibold text-primary">
            {iniciales}
          </span>
          <div>
            <h1 className="font-serif text-3xl font-semibold">
              {registro.publicarComo === 'completo'
                ? registro.nombre
                : iniciales}
            </h1>
            <p className="text-sm text-muted-foreground">
              Registrado el{' '}
              {new Date(registro.createdAt).toLocaleDateString('es-MX')}
            </p>
          </div>
        </div>

        {/* Películas seleccionadas */}
        <section>
          <h2 className="mb-4 font-serif text-3xl font-semibold">
            Películas seleccionadas
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-6">
            {peliculas.map((p, i) => (
              <MovieCard key={`${p.mediaId}-${i}`} pelicula={p as any} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
