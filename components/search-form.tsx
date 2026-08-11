'use client'

import { useDebounce } from '@/hooks/use-debounce'
import { useMovieSearch } from '@/hooks/use-movie-search'
import { Loader } from 'lucide-react'
import { useState } from 'react'
import { MovieCard } from './movie-card'

const SearchForm = () => {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 400)

  const { data: results, isLoading } = useMovieSearch(debouncedQuery)

  return (
    <form className="flex flex-col gap-4">
      <label htmlFor="search" className="text-sm font-medium text-foreground">
        Ingresa el nombre de la película
      </label>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="h-11 w-full rounded-lg border border-input bg-card px-3.5 text-sm outline-none transition-colors focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/25 mt-2"
        id="buscar-input"
        name="buscar-input"
        type="text"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
        placeholder="Buscar película..."
      />
      {isLoading ? (
        <div className="flex justify-center item-center h-48">
          <Loader className="animate-spin m-auto" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {results?.map((movie) => (
            <MovieCard key={movie.id} pelicula={movie} />
          ))}
        </div>
      )}
    </form>
  )
}

export default SearchForm
