'use client'

import { useDebounce } from '@/hooks/use-debounce'
import { useMovieSearch } from '@/hooks/use-movie-search'
import { MediaItem } from '@/lib/api/movies'
import Image from 'next/image'
import { useState } from 'react'

interface PreguntaItemProps {
  id: string
  index: number
  texto: string
  respuesta: string | undefined
  onSelect: (title: MediaItem | null) => void
}

export function PreguntaItem({
  id,
  index,
  texto,
  respuesta,
  onSelect
}: PreguntaItemProps) {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 400)

  const { data: results, isLoading, isError } = useMovieSearch(debouncedQuery)

  const handleSelect = (movie: MediaItem) => {
    onSelect(movie)
    setQuery('')
  }

  return (
    <div className="relative space-y-4">
      <label htmlFor={id} className="text-sm font-medium">
        <span className="mr-1.5 text-primary">{index + 1}.</span>
        {texto}
      </label>

      {respuesta ? (
        <div className="flex items-center justify-between rounded-lg border border-input bg-card px-3.5 py-2.5">
          <span className="text-sm font-medium text-primary">{respuesta}</span>
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Cambiar
          </button>
        </div>
      ) : (
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-11 w-full rounded-lg border border-input bg-card px-3.5 text-sm outline-none transition-colors focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/25 mt-2"
          id={id}
          name={id}
          type="text"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          placeholder="Buscar película..."
        />
      )}

      {!respuesta && debouncedQuery.trim().length > 1 && (
        <div className="absolute z-10 mt-1 max-h-64 w-full overflow-y-auto rounded-md border bg-background shadow-lg dark:bg-gray-800">
          {isLoading && (
            <p className="p-3 text-sm text-gray-500">Buscando...</p>
          )}
          {isError && (
            <p className="p-3 text-sm text-red-500">Error al buscar</p>
          )}
          {results?.length === 0 && !isLoading && (
            <p className="p-3 text-sm text-gray-500">Sin resultados</p>
          )}
          {results?.map((movie) => (
            <button
              key={movie.id}
              type="button"
              onClick={() => handleSelect(movie)}
              className="flex w-full items-center gap-3 p-2 text-left hover:bg-input dark:hover:bg-gray-700"
            >
              {movie.posterUrl ? (
                <Image
                  src={movie.posterUrl}
                  alt={movie.title}
                  width={36}
                  height={54}
                  className="rounded"
                />
              ) : (
                <div className="h-13.5 w-9 rounded bg-gray-200 dark:bg-gray-700" />
              )}
              <div>
                <p className="text-sm font-medium">{movie.title}</p>
                <p className="text-xs text-gray-500">{movie.year}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
