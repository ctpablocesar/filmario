import { NextRequest, NextResponse } from 'next/server'

interface TMDBResult {
  id: number
  media_type: 'movie' | 'tv' | 'person'
  title?: string // solo en movies
  name?: string // solo en tv
  release_date?: string // solo en movies
  first_air_date?: string // solo en tv
  poster_path: string | null
  overview: string
  vote_average: number
}

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get('q')?.trim()

  if (!query || query.length < 2) {
    return NextResponse.json([])
  }

  const res = await fetch(
    `https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(query)}&language=es-MX&page=1`,
    {
      headers: { Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}` }
    }
  )

  if (!res.ok) {
    return NextResponse.json(
      { error: 'Error al buscar en TMDB' },
      { status: 502 }
    )
  }

  const data = await res.json()
  const items: TMDBResult[] = data.results ?? []

  const results = items
    .filter((item) => item.media_type === 'movie' || item.media_type === 'tv')
    .slice(0, 10)
    .map((item) => ({
      id: item.id,
      mediaType: item.media_type,
      title: item.media_type === 'movie' ? item.title : item.name,
      year:
        (item.media_type === 'movie'
          ? item.release_date
          : item.first_air_date
        )?.slice(0, 4) ?? 'N/A',
      posterUrl: item.poster_path
        ? `https://image.tmdb.org/t/p/w200${item.poster_path}`
        : null,
      overview: item.overview,
      vote_average: item.vote_average
    }))

  return NextResponse.json(results)
}
