import { NextRequest, NextResponse } from 'next/server'

interface TMDBResultItem {
  id: number
  title?: string
  name?: string
  release_date?: string
  first_air_date?: string
  poster_path: string | null
  backdrop_path: string | null
  overview: string
  vote_average: number
  genre_ids: number[]
}

interface TMDBSimilarResponse {
  page: number
  results: TMDBResultItem[]
  total_pages: number
  total_results: number
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ mediaType: string; id: string }> }
) {
  const { mediaType, id } = await params

  if (mediaType !== 'movie' && mediaType !== 'tv') {
    return NextResponse.json({ error: 'mediaType inválido' }, { status: 400 })
  }

  const res = await fetch(
    `https://api.themoviedb.org/3/${mediaType}/${id}/similar?page=1`,
    {
      headers: { Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}` },
      next: { revalidate: 3600 }
    }
  )

  if (!res.ok) {
    return NextResponse.json(
      { error: 'Error al obtener títulos similares' },
      { status: res.status }
    )
  }

  const data: TMDBSimilarResponse = await res.json()

  const similarItems = data.results.slice(0, 10).map((item) => ({
    id: item.id,
    mediaType,
    title: mediaType === 'movie' ? item.title : item.name,
    year:
      (mediaType === 'movie' ? item.release_date : item.first_air_date)?.slice(
        0,
        4
      ) ?? 'N/A',
    posterUrl: item.poster_path
      ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
      : null,
    backdropUrl: item.backdrop_path
      ? `https://image.tmdb.org/t/p/w780${item.backdrop_path}`
      : null,
    overview: item.overview,
    vote_average: item.vote_average
  }))

  return NextResponse.json({
    page: data.page,
    totalPages: data.total_pages,
    totalResults: data.total_results,
    results: similarItems
  })
}
