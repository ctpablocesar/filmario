'use client'

import { Button } from '@/components/ui/button'
import { useGuardarRegistro } from '@/hooks/use-guardar-registro'
import { MediaItem } from '@/lib/api/movies'
import { preguntas } from '@/lib/data'
import { cn } from '@/lib/utils'
import { ArrowLeft, ArrowRight, Check, PartyPopper } from 'lucide-react'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { PreguntaItem } from './pregunta-item'

type Paso = 'nombre' | 'preguntas' | 'resumen' | 'listo'
const PASOS: Paso[] = ['nombre', 'preguntas', 'resumen']
const ETIQUETAS: Record<Paso, string> = {
  nombre: 'Tu nombre',
  preguntas: 'Cuestionario',
  resumen: 'Resumen',
  listo: 'Listo'
}

function calcularIniciales(nombre: string) {
  const partes = nombre.trim().split(/\s+/).filter(Boolean)
  if (partes.length === 0) return ''
  return partes.map((p) => p[0].toUpperCase() + '.').join(' ')
}

export function RegistrarFlow() {
  const [paso, setPaso] = useState<Paso>('nombre')
  const [nombre, setNombre] = useState('')
  const [respuestas, setRespuestas] = useState<
    Record<string, MediaItem | null>
  >({})
  const [publicarComo, setPublicarComo] = useState<'completo' | 'iniciales'>(
    'completo'
  )

  const iniciales = useMemo(() => calcularIniciales(nombre), [nombre])
  const pasoIndex = PASOS.indexOf(paso)

  const nombreOk = nombre.trim().length > 1
  const preguntasOk = preguntas.every((p) => respuestas[p.id])

  const { mutate: guardar, isPending, isError } = useGuardarRegistro()

  const handleGuardar = () => {
    guardar(
      {
        nombre,
        publicarComo,
        respuestas: preguntas.map((pregunta) => {
          const media = respuestas[pregunta.id]!
          return {
            preguntaId: pregunta.id,
            mediaId: media.id,
            mediaType: media.mediaType,
            title: media.title,
            year: media.year,
            posterUrl: media.posterUrl,
            vote_average: media.vote_average
          }
        })
      },
      {
        onSuccess: () => setPaso('listo')
      }
    )
  }

  // Pantalla de confirmación
  if (paso === 'listo') {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-6 py-20 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-primary/15 text-primary">
          <PartyPopper className="size-8" />
        </span>
        <div className="space-y-2">
          <h1 className="font-serif text-3xl font-semibold">
            ¡Registro guardado!
          </h1>
          <p className="text-pretty text-muted-foreground">
            Tus gustos ya forman parte del muro como{' '}
            <span className="font-medium text-foreground">
              {publicarComo === 'completo' ? nombre : iniciales}
            </span>
            . Gracias por compartir tu cine favorito.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/muro"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 font-medium text-primary-foreground transition-colors hover:bg-primary/85"
          >
            Ir al muro <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/"
            className="inline-flex h-11 items-center rounded-lg border border-border px-5 font-medium transition-colors hover:bg-muted"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Stepper */}
      <div className="mb-8">
        <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Paso {pasoIndex + 1} de {PASOS.length}
          </span>
          <span className="font-medium text-foreground">{ETIQUETAS[paso]}</span>
        </div>
        <div className="flex gap-1.5">
          {PASOS.map((p, i) => (
            <span
              key={p}
              className={cn(
                'h-1.5 flex-1 rounded-full transition-colors',
                i <= pasoIndex ? 'bg-primary' : 'bg-muted'
              )}
            />
          ))}
        </div>
      </div>

      {/* Paso: nombre */}
      {paso === 'nombre' && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="font-serif text-3xl font-semibold">
              ¿Cómo te llamas?
            </h1>
            <p className="text-muted-foreground">
              Empecemos por lo básico. Usaremos tu nombre para publicar tus
              gustos en el muro.
            </p>
          </div>
          <div className="space-y-2">
            <label htmlFor="nombre" className="text-sm font-medium">
              Nombre completo
            </label>
            <input
              id="nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Juan Perez"
              className="h-11 w-full rounded-lg border border-input bg-card px-3.5 text-sm outline-none transition-colors focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/25"
            />
            {nombre.trim() && (
              <p className="text-xs text-muted-foreground">
                Iniciales: <span className="text-primary">{iniciales}</span>
              </p>
            )}
          </div>
          <div className="flex justify-end">
            <Button
              size="lg"
              disabled={!nombreOk}
              onClick={() => setPaso('preguntas')}
            >
              Continuar <ArrowRight />
            </Button>
          </div>
        </div>
      )}

      {/* Paso: preguntas */}
      {paso === 'preguntas' && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="font-serif text-3xl font-semibold">
              Cuéntanos tus gustos
            </h1>
            <p className="text-muted-foreground">
              Responde cada pregunta seleccionando la opción que mejor te
              describa.
            </p>
          </div>
          <div className="space-y-5">
            {preguntas.map((pregunta, i) => (
              <PreguntaItem
                key={pregunta.id}
                id={pregunta.id}
                index={i}
                texto={pregunta.texto}
                respuesta={respuestas[pregunta.id]?.title}
                onSelect={(movie) =>
                  setRespuestas((prev) => ({ ...prev, [pregunta.id]: movie }))
                }
              />
            ))}
          </div>
          <div className="flex justify-between">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setPaso('nombre')}
            >
              <ArrowLeft /> Atrás
            </Button>
            <Button
              size="lg"
              disabled={!preguntasOk}
              onClick={() => setPaso('resumen')}
            >
              Continuar <ArrowRight />
            </Button>
          </div>
        </div>
      )}

      {/* Paso: resumen + privacidad */}
      {paso === 'resumen' && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="font-serif text-3xl font-semibold">
              Revisa tu registro
            </h1>
            <p className="text-muted-foreground">
              Confirma que todo está correcto antes de guardar.
            </p>
          </div>

          <div className="rounded-xl border border-border/60 bg-card">
            <div className="border-b border-border/60 p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Nombre
              </p>
              <p className="font-medium">{nombre}</p>
            </div>
            <dl className="divide-y divide-border/60">
              {preguntas.map((pregunta) => (
                <div
                  key={pregunta.id}
                  className="flex items-start justify-between gap-4 p-4"
                >
                  <dt className="text-sm text-muted-foreground">
                    {pregunta.texto}
                  </dt>
                  <dd className="shrink-0 text-sm font-medium text-primary">
                    {respuestas[pregunta.id]?.title || 'Sin respuesta'}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Privacidad */}
          <fieldset className="space-y-3">
            <legend className="mb-1 text-sm font-medium">
              ¿Cómo quieres publicar tu registro?
            </legend>
            {(
              [
                {
                  key: 'completo',
                  titulo: 'Con mi nombre completo',
                  ejemplo: nombre
                },
                {
                  key: 'iniciales',
                  titulo: 'Solo con mis iniciales',
                  ejemplo: iniciales
                }
              ] as const
            ).map((opt) => {
              const activa = publicarComo === opt.key
              return (
                <label
                  key={opt.key}
                  className={cn(
                    'flex cursor-pointer items-center justify-between gap-4 rounded-lg border p-4 transition-colors',
                    activa
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:bg-muted'
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={cn(
                        'flex size-5 items-center justify-center rounded-full border-2',
                        activa ? 'border-primary' : 'border-muted-foreground/50'
                      )}
                    >
                      {activa && (
                        <span className="size-2.5 rounded-full bg-primary" />
                      )}
                    </span>
                    <span>
                      <span className="block text-sm font-medium">
                        {opt.titulo}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        Se mostrará como “{opt.ejemplo}”
                      </span>
                    </span>
                  </span>
                  <input
                    type="radio"
                    name="privacidad"
                    className="sr-only"
                    checked={activa}
                    onChange={() => setPublicarComo(opt.key)}
                  />
                </label>
              )
            })}
          </fieldset>

          <div className="flex justify-between">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setPaso('preguntas')}
            >
              <ArrowLeft /> Atrás
            </Button>
            <Button size="lg" onClick={handleGuardar}>
              <Check /> Guardar registro
            </Button>
            {isError && (
              <p className="text-sm text-red-500">
                No se pudo guardar tu registro, intenta de nuevo
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
