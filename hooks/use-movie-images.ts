import { getMovieImages } from '@/lib/api/movies'
import { useQuery } from '@tanstack/react-query'

export function useMovieImages(id: number | undefined) {
  return useQuery({
    queryKey: ['movie-detail', id],
    queryFn: () => getMovieImages(id!),
    enabled: !!id,
    staleTime: 1000 * 60 * 60
  })
}
