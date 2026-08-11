# Filmario

Aplicación web para explorar películas y series usando la API de TMDB, con un formulario para registrar tus gustos junto a tus amigos y conocidos, y un muro público para ver las respuestas de todos.

**Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS, TanStack Query, Mongoose, pnpm

## Características principales

- Buscar películas y series, y ver resultados con posters
- Listado de últimas películas en cartelera
- Ficha detallada por título (reparto, dirección, imágenes, sinopsis)
- Títulos similares
- Proveedores de reproducción por país (streaming, renta, compra)
- Formulario de registro de gustos, persistido en MongoDB
- Muro público con todos los registros, y detalle individual por persona

## Requisitos

- Node.js 18+ (recomendado)
- pnpm
- Una cuenta de [TMDB](https://www.themoviedb.org/) (gratis)
- Una base de datos MongoDB (por ejemplo en [MongoDB Atlas](https://www.mongodb.com/atlas))

## Instalación local

```bash
pnpm install
cp .env.template .env.local
# Edita .env.local y añade las variables necesarias (ver abajo)
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Variables de entorno

El repositorio incluye un archivo de plantilla: [.env.template](.env.template)

- `TMDB_ACCESS_TOKEN`: Token de acceso (v4) de The Movie Database (TMDB).
- `MONGODB_URI`: Cadena de conexión a MongoDB. El código de conexión está en [lib/mongodb.ts](lib/mongodb.ts).

### Cómo obtener tu TMDB_ACCESS_TOKEN

1. Crea una cuenta en [themoviedb.org](https://www.themoviedb.org/) y confirma tu correo.
2. Ve a **Settings → API** (o directo a `https://www.themoviedb.org/settings/api`).
3. Click en **Request an API Key**, elige el plan **Developer** (gratis para siempre).
4. Llena el formulario corto (nombre y URL de la app pueden ser provisionales, TMDB acepta un repo de GitHub o `http://localhost:3000`).
5. Una vez aprobado, copia el **API Read Access Token** (v4 auth) — no el "API Key" corto de v3.

### Cómo obtener tu MONGODB_URI

1. Crea un cluster gratuito en [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Crea un usuario de base de datos y agrega tu IP (o `0.0.0.0/0` para desarrollo) a la whitelist.
3. Click en **Connect → Drivers**, copia la connection string y reemplaza `<password>` con tu contraseña real.

### Ejemplo de `.env.local`

TMDB_ACCESS_TOKEN=tu_token_v4_aqui
MONGODB_URI=mongodb+srv://usuario:pass@cluster.mongodb.net/filmario

## Scripts útiles

- `pnpm dev` — Ejecuta la app en modo desarrollo
- `pnpm build` — Construye para producción
- `pnpm start` — Inicia la build en modo producción

## Rutas de la aplicación

| Ruta               | Descripción                                                     |
| ------------------ | --------------------------------------------------------------- |
| `/`                | Inicio, con últimas películas en cartelera                      |
| `/buscar`          | Búsqueda de películas y series                                  |
| `/registrar`       | Formulario para registrar tus gustos                            |
| `/muro`            | Lista de todas las personas que ya respondieron                 |
| `/usuario/[id]`    | Detalle del registro de una persona                             |
| `/pelicula/[slug]` | Ficha de una película/serie (`slug` = `movie-{id}` o `tv-{id}`) |

## Rutas de API (`app/api/`)

Endpoints internos (Route Handlers de Next.js) que consumen TMDB y MongoDB, y exponen datos ya formateados al frontend:

- `search-movie` — búsqueda de títulos
- `latest-movies` — últimas películas en cartelera
- `movie-detail/[mediaType]/[id]` — ficha detallada (incluye créditos)
- `movie-images/[id]` — galería de imágenes
- `similar-media/[mediaType]/[id]` — títulos similares
- `watch-providers/[mediaType]/[id]` — dónde ver (streaming/renta/compra)
- `registros` y `registros/[id]` — guardar y consultar registros de usuarios

## Modelo de datos

Los registros se guardan en MongoDB con este shape (ver [models/Registro.ts](models/Registro.ts)):

```ts
{
  nombre: string
  publicarComo: 'completo' | 'iniciales'
  respuestas: {
    preguntaId: string
    mediaId: number
    mediaType: 'movie' | 'tv'
    title: string
    year: string
    posterUrl: string | null
  }
  ;[]
  createdAt: Date
}
```

## Personalizar las preguntas

Las preguntas del formulario de registro están en [lib/data.ts](lib/data.ts), en el arreglo `preguntas`. Cada una tiene un `id` único y un `texto`. Para agregar, quitar o editar preguntas, modifica ese arreglo — el resto del flujo (progreso, resumen, validación) se ajusta automáticamente a la cantidad de preguntas.

## Notas técnicas

- Los proveedores de streaming (`watch-providers`) están filtrados para **México (`MX`)**. Si tu audiencia es de otro país, edita el código de región en `app/api/watch-providers/[mediaType]/[id]/route.ts`.
- Los endpoints de detalle, similares y últimas películas cachean resultados por 1 hora (`revalidate: 3600`) para no exceder límites de la API de TMDB.
- El `slug` de `/pelicula/[slug]` combina tipo de medio e id (`movie-1084244`, `tv-1396`), ya que un mismo id numérico puede existir tanto en `movie` como en `tv` sin relación entre sí.
- Uso de imágenes remotas: configuración en `next.config.mjs` para `image.tmdb.org`.

## Atribución

Este producto usa la API de TMDB pero no está respaldado ni certificado por TMDB.

Los datos de disponibilidad en plataformas de streaming son proporcionados por [JustWatch](https://www.justwatch.com).

## Notas de despliegue

- Plataformas recomendadas: Vercel (Next.js), Railway, Render o similar.
- Añade las variables de entorno `TMDB_ACCESS_TOKEN` y `MONGODB_URI` en la configuración del proyecto de la plataforma.
- Comando de build: `pnpm build`
