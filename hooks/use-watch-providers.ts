import { getWatchProviders } from '@/lib/api/movies'
import { useQuery } from '@tanstack/react-query'

export function useWatchProviders(
  mediaType: 'movie' | 'tv' | undefined,
  id: number | undefined
) {
  return useQuery({
    queryKey: ['watch-providers', mediaType, id],
    queryFn: () => getWatchProviders(mediaType!, id!),
    enabled: !!mediaType && !!id,
    staleTime: 1000 * 60 * 60
  })
}
