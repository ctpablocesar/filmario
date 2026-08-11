import { NextRequest, NextResponse } from 'next/server'

interface Backdrop {
  aspect_ratio: number
  height: number
  iso_639_1: string
  file_path: string
  vote_average: number
  vote_count: number
  width: number
}

interface ImagesResponse {
  id: number
  backdrops: Backdrop[]
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ mediaType: string; id: string }> }
) {
  const { id } = await params

  const res = await fetch(`https://api.themoviedb.org/3/movie/${id}/images`, {
    headers: { Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}` },
    next: { revalidate: 3600 }
  })

  if (!res.ok) {
    return NextResponse.json(
      { error: 'No se encontró' },
      { status: res.status }
    )
  }

  const data: ImagesResponse = await res.json()

  const mapBackdrops = data.backdrops.map((p) => ({
    ...p,
    imageUrl: `https://image.tmdb.org/t/p/w500${p.file_path}`
  }))

  return NextResponse.json({
    id: data.id,
    images: mapBackdrops
  })
}
