import { getRegistros } from '@/lib/api/registros'
import { useQuery } from '@tanstack/react-query'

export function useRegistros() {
  return useQuery({
    queryKey: ['registros'],
    queryFn: getRegistros,
    staleTime: 1000 * 30
  })
}
