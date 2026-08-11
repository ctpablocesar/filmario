'use client'
import { MovieCard } from '@/components/movie-card'
import { RatingStars } from '@/components/rating-stars'
import { SiteHeader } from '@/components/site-header'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from '@/components/ui/carousel'
import { useMovieDetail } from '@/hooks/use-movie-detail'
import { useMovieImages } from '@/hooks/use-movie-images'
import { useSimilarMedia } from '@/hooks/use-movie-similar'
import { useWatchProviders } from '@/hooks/use-watch-providers'
import { ArrowLeft, Calendar, Clock, Film } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { use } from 'react'

export default function PeliculaPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)

  const [mediaTypeRaw, idRaw] = slug.split('-')
  const mediaType =
    mediaTypeRaw === 'movie' || mediaTypeRaw === 'tv' ? mediaTypeRaw : undefined
  const id = idRaw ? Number(idRaw) : undefined

  const { data: pelicula, isLoading, isError } = useMovieDetail(mediaType, id)
  const { data: providers } = useWatchProviders(mediaType, id)
  const { data: movieImages } = useMovieImages(id)
  const { data: similarMedia } = useSimilarMedia(mediaType, id)

  if (isLoading) return <p className="p-10 text-center">Cargando...</p>
  if (isError || !pelicula) notFound()

  const meta = [
    { icon: Calendar, label: pelicula.year },
    ...(pelicula.duracionMin
      ? [{ icon: Clock, label: `${pelicula.duracionMin} min` }]
      : []),
    ...(pelicula.genres.length
      ? [{ icon: Film, label: pelicula.genres.join(', ') }]
      : [])
  ]

  return (
    <div className="min-h-dvh">
      <SiteHeader />

      <div className="relative h-64 overflow-hidden z-0 sm:h-80">
        <Image
          src={pelicula.posterUrl || '/placeholder.svg'}
          alt=""
          fill
          sizes="100vw"
          className="scale-110 object-cover object-center opacity-40 blur-sm"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/70 to-background/30" />
      </div>

      <main className="relative z-10 mx-auto -mt-40 max-w-5xl px-4 pb-16 sm:px-6">
        <Link
          href="/muro"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
        >
          <ArrowLeft className="size-4" /> Volver
        </Link>
        <div className="grid gap-8 sm:grid-cols-[220px_1fr]">
          <div className="relative aspect-2/3 w-40 overflow-hidden rounded-xl border border-border/60 shadow-2xl shadow-black/50 sm:w-full">
            <Image
              src={pelicula.posterUrl || '/placeholder.svg'}
              alt={`Póster de ${pelicula.title}`}
              fill
              sizes="220px"
              className="object-cover"
            />
          </div>

          <div className="flex min-w-0 flex-col gap-5">
            <div className="space-y-3">
              <h1 className="font-serif text-4xl leading-tight font-semibold text-balance sm:text-5xl">
                {pelicula.title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                {meta.map((m) => (
                  <span
                    key={m.label}
                    className="inline-flex items-center gap-1.5"
                  >
                    <m.icon className="size-4" />
                    {m.label}
                  </span>
                ))}
              </div>
              <RatingStars score={pelicula.rating} />
            </div>

            <div className="space-y-2">
              <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                Sinopsis
              </h2>
              <p className="max-w-prose text-pretty leading-relaxed text-foreground/90">
                {pelicula.overview || 'Sin sinopsis disponible.'}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {pelicula.director && (
                <div>
                  <h2 className="mb-1 text-sm font-medium uppercase tracking-wide text-muted-foreground">
                    Dirección
                  </h2>
                  <p>{pelicula.director}</p>
                </div>
              )}
              {pelicula.reparto.length > 0 && (
                <div>
                  <h2 className="mb-1 text-sm font-medium uppercase tracking-wide text-muted-foreground">
                    Reparto
                  </h2>
                  <p>{pelicula.reparto.join(', ')}</p>
                </div>
              )}
            </div>

            {providers &&
              (providers.flatrate.length > 0 ||
                providers.rent.length > 0 ||
                providers.buy.length > 0) && (
                <div className="space-y-6">
                  <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                    Dónde verla
                  </h2>

                  {/* Streaming */}
                  {providers.flatrate.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-base font-semibold">Streaming</h3>

                      <div className="flex flex-wrap gap-2">
                        {providers.flatrate.map((p) => (
                          <div
                            key={p.id}
                            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm"
                          >
                            <Image
                              src={p.logoUrl}
                              alt={p.name}
                              width={28}
                              height={28}
                              className="rounded"
                            />

                            <span className="font-medium">{p.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Renta */}
                  {providers.rent.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-base font-semibold">Renta</h3>

                      <div className="flex flex-wrap gap-2">
                        {providers.rent.map((p) => (
                          <div
                            key={p.id}
                            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm"
                          >
                            <Image
                              src={p.logoUrl}
                              alt={p.name}
                              width={28}
                              height={28}
                              className="rounded"
                            />

                            <span className="font-medium">{p.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Compra */}
                  {providers.buy.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-base font-semibold">Compra</h3>

                      <div className="flex flex-wrap gap-2">
                        {providers.buy.map((p) => (
                          <div
                            key={p.id}
                            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm"
                          >
                            <Image
                              src={p.logoUrl}
                              alt={p.name}
                              width={28}
                              height={28}
                              className="rounded"
                            />

                            <span className="font-medium">{p.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="flex justify-end">
                    <p className="text-xs text-muted-foreground">
                      Datos de streaming proporcionados por{' '}
                      <a
                        href="https://www.justwatch.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        JustWatch
                      </a>
                    </p>
                  </div>
                </div>
              )}
            <div className="mt-2">
              <Carousel
                opts={{ align: 'start' }}
                className="mx-auto w-full max-w-xs sm:max-w-xs md:max-w-xl"
              >
                <CarouselContent>
                  {movieImages?.images.map((image, index) => (
                    <CarouselItem key={index}>
                      <Image
                        src={image.imageUrl}
                        height={200}
                        width={200}
                        alt={`${pelicula.id}-${index}`}
                        className="w-full rounded-lg object-cover"
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
            <div className="min-w-0 space-y-3">
              <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                Títulos similares
              </h2>

              {similarMedia && similarMedia.results.length > 0 ? (
                <div className="scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent flex w-full snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-2">
                  {similarMedia.results.map((item) => (
                    <div
                      key={item.id}
                      className="w-36 flex-none snap-start sm:w-44 md:w-48"
                    >
                      <MovieCard pelicula={item} />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No se encontraron títulos similares.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
