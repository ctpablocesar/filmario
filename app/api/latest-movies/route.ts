import { NextResponse } from 'next/server'

interface TMDBMovie {
  id: number
  title: string
  poster_path: string | null
  release_date: string
}

export async function GET() {
  const res = await fetch(
    'https://api.themoviedb.org/3/movie/now_playing?language=es-MX&page=1',
    {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`
      },
      next: { revalidate: 3600 }
    }
  )

  if (!res.ok) {
    return NextResponse.json(
      { error: 'Error al obtener películas' },
      { status: 502 }
    )
  }

  const data = await res.json()
  const movies = (data.results as TMDBMovie[]).slice(0, 5).map((m) => ({
    id: m.id,
    title: m.title,
    posterUrl: m.poster_path
      ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
      : null
  }))

  return NextResponse.json(movies)
}
