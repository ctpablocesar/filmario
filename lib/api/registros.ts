export type PublicarComo = 'completo' | 'iniciales'

export interface RespuestaPayload {
  preguntaId: string
  mediaId: number
  mediaType: 'movie' | 'tv'
  title: string
  year: string
  posterUrl: string | null
  vote_average: number
}

export interface GuardarRegistroPayload {
  nombre: string
  publicarComo: PublicarComo
  respuestas: RespuestaPayload[]
}

export interface RegistroResumen {
  _id: string
  nombre: string
  publicarComo: PublicarComo
  createdAt: string
}

export interface RegistroDetalle extends RegistroResumen {
  respuestas: RespuestaPayload[]
}

export async function guardarRegistro(
  payload: GuardarRegistroPayload
): Promise<RegistroDetalle> {
  const res = await fetch('/api/registros', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('No se pudo guardar el registro')
  return res.json()
}

export async function getRegistros(): Promise<RegistroResumen[]> {
  const res = await fetch('/api/registros')
  if (!res.ok) throw new Error('No se pudieron cargar los registros')
  return res.json()
}

export async function getRegistroDetalle(id: string): Promise<RegistroDetalle> {
  const res = await fetch(`/api/registros/${id}`)
  if (!res.ok) throw new Error('No se pudo cargar el registro')
  return res.json()
}
