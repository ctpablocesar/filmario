import { Document, Schema, model, models } from 'mongoose'

export type MediaType = 'movie' | 'tv'
export type PublicarComo = 'completo' | 'iniciales'

export interface IRespuesta {
  preguntaId: string
  mediaId: number
  mediaType: MediaType
  title: string
  year: string
  posterUrl: string | null
  vote_average: number
}

export interface IRegistro extends Document {
  nombre: string
  publicarComo: PublicarComo
  respuestas: IRespuesta[]
  createdAt: Date
  updatedAt: Date
}

const RespuestaSchema = new Schema<IRespuesta>(
  {
    preguntaId: { type: String, required: true },
    mediaId: { type: Number, required: true },
    mediaType: { type: String, enum: ['movie', 'tv'], required: true },
    title: { type: String, required: true },
    year: { type: String, required: true },
    posterUrl: { type: String, default: null },
    vote_average: { type: Number, required: true }
  },
  { _id: false }
)

const RegistroSchema = new Schema<IRegistro>(
  {
    nombre: { type: String, required: true, trim: true },
    publicarComo: {
      type: String,
      enum: ['completo', 'iniciales'],
      default: 'completo'
    },
    respuestas: {
      type: [RespuestaSchema],
      validate: {
        validator: (arr: IRespuesta[]) => arr.length > 0,
        message: 'Debe haber al menos una respuesta'
      }
    }
  },
  { timestamps: true }
)

export const RegistroModel =
  models.Registro || model<IRegistro>('Registro', RegistroSchema)
