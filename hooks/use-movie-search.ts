import { searchMovies } from '@/lib/api/movies'
import { useQuery } from '@tanstack/react-query'

export function useMovieSearch(query: string) {
  return useQuery({
    queryKey: ['movie-search', query],
    queryFn: () => searchMovies(query),
    enabled: query.trim().length > 1,
    staleTime: 1000 * 60
  })
}
