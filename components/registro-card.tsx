import { RegistroDetalle } from '@/lib/api/registros'
import { Film } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export function RegistroCard({ registro }: { registro: RegistroDetalle }) {
  const peliculas = registro.respuestas

  const iniciales = registro.nombre
    .split(' ')
    .map((p) => p[0].toLocaleUpperCase())
    .slice(0, 2)
    .join('')

  return (
    <Link
      href={`/usuario/${registro._id}`}
      className="group flex flex-col gap-4 rounded-xl border border-border/60 bg-card p-5 transition-colors hover:border-primary/50"
    >
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-full bg-secondary font-serif text-lg font-semibold text-primary">
          {iniciales}
        </span>
        <div className="min-w-0">
          <p className="truncate font-medium">
            {registro.publicarComo === 'completo' ? registro.nombre : iniciales}
          </p>
          <p className="text-xs text-muted-foreground">
            {new Date(registro.createdAt).toLocaleDateString('es-MX')}
          </p>
        </div>
      </div>

      <div className="mt-auto flex items-end justify-between gap-3">
        <div className="flex -space-x-3">
          {peliculas.slice(0, 4).map((p) => (
            <span
              key={p.mediaId}
              className="relative size-12 overflow-hidden rounded-md border-2 border-card"
            >
              <Image
                src={p.posterUrl || '/placeholder.svg'}
                alt=""
                fill
                sizes="48px"
                className="object-cover"
              />
            </span>
          ))}
        </div>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Film className="size-3.5" />
          {peliculas.length} pelicula{peliculas.length > 1 ? 's' : ''}
        </span>
      </div>
    </Link>
  )
}
