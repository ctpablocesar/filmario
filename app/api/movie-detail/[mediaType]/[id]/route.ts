import { NextRequest, NextResponse } from 'next/server'

interface TMDBCastMember {
  name: string
  order: number
}

interface TMDBCrewMember {
  name: string
  job: string
}

interface TMDBDetail {
  id: number
  title?: string
  name?: string
  release_date?: string
  first_air_date?: string
  poster_path: string | null
  overview: string
  vote_average: number
  genres: { id: number; name: string }[]
  runtime?: number
  episode_run_time?: number[]
  credits?: {
    cast: TMDBCastMember[]
    crew: TMDBCrewMember[]
  }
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
    `https://api.themoviedb.org/3/${mediaType}/${id}?language=es-MX&append_to_response=credits`,
    {
      headers: { Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}` },
      next: { revalidate: 3600 }
    }
  )

  if (!res.ok) {
    return NextResponse.json(
      { error: 'No se encontró' },
      { status: res.status }
    )
  }

  const data: TMDBDetail = await res.json()

  const director =
    data.credits?.crew.find((c) => c.job === 'Director')?.name ?? null
  const reparto =
    data.credits?.cast
      .sort((a, b) => a.order - b.order)
      .slice(0, 5)
      .map((c) => c.name) ?? []

  const duracionMin =
    mediaType === 'movie' ? data.runtime : data.episode_run_time?.[0]

  return NextResponse.json({
    id: data.id,
    mediaType,
    title: mediaType === 'movie' ? data.title : data.name,
    year:
      (mediaType === 'movie' ? data.release_date : data.first_air_date)?.slice(
        0,
        4
      ) ?? 'N/A',
    posterUrl: data.poster_path
      ? `https://image.tmdb.org/t/p/w500${data.poster_path}`
      : null,
    overview: data.overview,
    rating: data.vote_average,
    genres: data.genres.map((g) => g.name),
    director,
    reparto,
    duracionMin
  })
}
