import { getSimilarMedia } from '@/lib/api/movies'
import { useQuery } from '@tanstack/react-query'

export function useSimilarMedia(
  mediaType: 'movie' | 'tv' | undefined,
  id: number | undefined
) {
  return useQuery({
    queryKey: ['similar-media', mediaType, id],
    queryFn: () => getSimilarMedia(mediaType!, id!),
    enabled: !!mediaType && !!id,
    staleTime: 1000 * 60 * 60
  })
}
