import { getMovieDetail } from '@/lib/api/movies'
import { useQuery } from '@tanstack/react-query'

export function useMovieDetail(
  mediaType: 'movie' | 'tv' | undefined,
  id: number | undefined
) {
  return useQuery({
    queryKey: ['movie-detail', mediaType, id],
    queryFn: () => getMovieDetail(mediaType!, id!),
    enabled: !!mediaType && !!id,
    staleTime: 1000 * 60 * 60
  })
}
