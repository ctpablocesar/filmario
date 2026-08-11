import { MediaItem } from '@/lib/api/movies'
import Image from 'next/image'
import Link from 'next/link'
import { RatingStars } from './rating-stars'

export function MovieCard({ pelicula }: { pelicula: MediaItem }) {
  return (
    <Link
      href={`/pelicula/${pelicula.mediaType}-${pelicula.mediaId ?? pelicula.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border/60 bg-card transition-colors hover:border-primary/50"
    >
      <div className="relative aspect-2/3 overflow-hidden">
        <Image
          src={pelicula.posterUrl || '/placeholder.svg'}
          alt={`Póster de ${pelicula.title}`}
          fill
          sizes="(max-width: 640px) 50vw, 200px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute right-2 top-2 rounded-full bg-background/85 px-2 py-0.5 text-xs font-semibold text-primary backdrop-blur">
          {pelicula.vote_average.toFixed(1)}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <h3 className="font-serif text-base leading-tight font-semibold text-balance">
          {pelicula.title}
        </h3>
        <p className="text-xs text-muted-foreground">{pelicula.year}</p>
        <div className="mt-auto pt-1.5">
          <RatingStars score={pelicula.vote_average} showValue={false} />
        </div>
      </div>
    </Link>
  )
}
