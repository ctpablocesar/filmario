'use client'
import PosterFan from '@/components/poster-fan'
import { RegistroCard } from '@/components/registro-card'
import { SiteHeader } from '@/components/site-header'
import { useRegistros } from '@/hooks/use-regitros'
import { ArrowRight, Users } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  const { data: recientes } = useRegistros()

  return (
    <div className="min-h-dvh">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-24">
          <div className="flex flex-col gap-6">
            <h1 className="font-serif text-4xl leading-[1.05] font-semibold text-balance sm:text-5xl lg:text-6xl">
              Descubre qué películas aman
              <span className="text-primary"> tus amigos</span>
            </h1>
            <p className="max-w-md text-pretty text-muted-foreground">
              Responde un cuestionario rápido y súmate al muro donde todos
              comparten sus gustos de cine.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/registrar"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 font-medium text-primary-foreground transition-colors hover:bg-primary/85"
              >
                Registrar mis gustos
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/muro"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-border px-5 font-medium transition-colors hover:bg-muted"
              >
                <Users className="size-4" />
                Ver el muro
              </Link>
            </div>
          </div>

          {/* Poster fan */}
          <PosterFan />
        </div>
      </section>

      {/* Registros recientes */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold">
              Últimos registros
            </h2>
            <p className="text-sm text-muted-foreground">
              Lo más nuevo del muro.
            </p>
          </div>
          <Link
            href="/muro"
            className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
          >
            Ver todo <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recientes?.map((r) => (
            <RegistroCard key={r._id} registro={r as any} />
          ))}
        </div>
      </section>
    </div>
  )
}
