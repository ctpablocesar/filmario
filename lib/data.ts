export type Pregunta = {
  id: string
  texto: string
}

export interface GuardarRegistroPayload {
  nombre: string
  publicarComo: 'completo' | 'iniciales'
  respuestas: {
    preguntaId: string
    mediaId: number
    mediaType: 'movie' | 'tv'
    title: string
    year: string
    posterUrl: string | null
  }[]
}

export const preguntas: Pregunta[] = [
  {
    id: 'pelicula-favorita',
    texto: 'Tu película favorita de todos los tiempos'
  },
  {
    id: 'serie-favorita',
    texto: 'Tu serie favorita de todos los tiempos'
  },
  {
    id: 'pelicula-llora',
    texto: 'La película que te hace llorar sin falta'
  },
  {
    id: 'infancia',
    texto: 'Una serie o película que veías en familia'
  },
  {
    id: 'serie-animada-infancia',
    texto: 'Tu serie animada favorita de la infancia'
  },
  {
    id: 'mas-vista',
    texto: 'La película que has visto más veces'
  },
  {
    id: 'guilty-pleasure',
    texto: 'Tu gusto culposo de película o serie'
  },
  // {
  //   id: 'me-describe',
  //   texto: 'La película o serie que sientes que te describe'
  // },
  {
    id: 'sorpresa',
    texto: 'Una película que nadie esperaría que te gusta'
  },
  {
    id: 'no-me-gusto',
    texto: 'Una película o serie que todos aman y a ti no te gustó'
  },
  {
    id: 'enganchado',
    texto: 'Una serie que te enganchó y no pudiste dejar de ver'
  },
  {
    id: 'proxima-al-cine',
    texto: 'La próxima película que quieres ir a ver al cine'
  },
  {
    id: 'me-recuerda-a-ti',
    texto: 'Película o serie que te recuerda a mí'
  }
]

export function getPreguntaTexto(id: string) {
  return preguntas.find((p) => p.id === id)?.texto ?? id
}
