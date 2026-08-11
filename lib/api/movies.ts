export interface MediaItem {
  id: number
  mediaType: 'movie' | 'tv'
  mediaId: string
  title: string
  year: string
  posterUrl: string | null
  overview: string
  vote_average: number
}

export interface MediaDetail {
  id: number
  mediaType: 'movie' | 'tv'
  title: string
  year: string
  posterUrl: string | null
  overview: string
  rating: number
  genres: string[]
  director: string | null
  reparto: string[]
  duracionMin: number | null
}

export interface WatchProvider {
  id: number
  name: string
  logoUrl: string
}

export interface WatchProviders {
  link: string | null
  flatrate: WatchProvider[]
  rent: WatchProvider[]
  buy: WatchProvider[]
}

interface MovieImage {
  aspect_ratio: number
  height: number
  iso_639_1: string
  file_path: string
  vote_average: number
  vote_count: number
  width: number
  imageUrl: string
}

interface MovieImages {
  id: number
  images: MovieImage[]
}

interface SimilarMediaResponse {
  page: number
  totalPages: number
  totalResults: number
  results: MediaItem[]
}

export async function searchMovies(query: string): Promise<MediaItem[]> {
  const res = await fetch(`/api/search-movie?q=${encodeURIComponent(query)}`)
  if (!res.ok) throw new Error('Error buscando películas')
  return res.json()
}

export async function getMovieDetail(
  mediaType: 'movie' | 'tv',
  id: number
): Promise<MediaDetail> {
  const res = await fetch(`/api/movie-detail/${mediaType}/${id}`)
  if (!res.ok) throw new Error('No se pudo cargar el detalle')
  return res.json()
}

export async function getWatchProviders(
  mediaType: 'movie' | 'tv',
  id: number
): Promise<WatchProviders> {
  const res = await fetch(`/api/watch-providers/${mediaType}/${id}`)
  if (!res.ok) throw new Error('No se pudieron cargar las plataformas')
  return res.json()
}

export async function getMovieImages(id: number): Promise<MovieImages> {
  const res = await fetch(`/api/movie-images/${id}`)
  if (!res.ok) throw new Error('No se pudieron cargar las imagenes')
  return res.json()
}

export async function getSimilarMedia(
  mediaType: 'movie' | 'tv',
  id: number
): Promise<SimilarMediaResponse> {
  const res = await fetch(`/api/similar-media/${mediaType}/${id}`)
  if (!res.ok) throw new Error('No se pudieron cargar los títulos similares')
  return res.json()
}
