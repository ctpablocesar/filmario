import { useQuery } from '@tanstack/react-query'

interface Movie {
  id: number
  title: string
  posterUrl: string
}

export function useLatestMovies() {
  return useQuery<Movie[]>({
    queryKey: ['latest-movies'],
    queryFn: async () => {
      const res = await fetch('/api/latest-movies')
      if (!res.ok) throw new Error('Error al cargar películas')
      return res.json()
    },
    staleTime: 1000 * 60 * 60
  })
}
