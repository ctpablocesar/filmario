import { getRegistroDetalle } from '@/lib/api/registros'
import { useQuery } from '@tanstack/react-query'

export function useRegistroDetalle(id: string | null) {
  return useQuery({
    queryKey: ['registro', id],
    queryFn: () => getRegistroDetalle(id!),
    enabled: !!id
  })
}
