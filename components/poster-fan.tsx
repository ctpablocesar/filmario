'use client'
import { useLatestMovies } from '@/hooks/use-latest-movies'
import { Loader } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const PosterFan = () => {
  const { data: movies, isLoading, isError } = useLatestMovies()

  return (
    <>
      {isLoading || isError ? (
        <Loader className="animate-spin m-auto" />
      ) : (
        <div className="relative hidden h-80 lg:block">
          {movies?.map((p, i) => (
            <Link
              href={`/pelicula/movie-${p.id}`}
              key={p.id}
              className="absolute top-1/2 w-fill overflow-hidden rounded-xl border border-border/60 shadow-2xl shadow-black/40 hover:scale-105 hover:shadow-black/60"
              style={{
                left: `${i * 15}%`,
                transform: `translateY(-50%) rotate(${(i - 2) * 5}deg)`,
                zIndex: i
              }}
            >
              <Image
                src={p.posterUrl}
                alt={p.title}
                height={200}
                width={100}
                priority={i < 3}
                quality={75}
                className="object-cover"
              />
            </Link>
          ))}
        </div>
      )}{' '}
    </>
  )
}

export default PosterFan
