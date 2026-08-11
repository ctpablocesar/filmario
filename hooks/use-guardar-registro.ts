import { guardarRegistro } from '@/lib/api/registros'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export function useGuardarRegistro() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: guardarRegistro,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['registros'] })
    }
  })
}
