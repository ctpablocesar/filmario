import { NextRequest, NextResponse } from 'next/server'

interface TMDBProvider {
  provider_id: number
  provider_name: string
  logo_path: string
}

interface TMDBCountryProviders {
  link: string
  flatrate?: TMDBProvider[]
  rent?: TMDBProvider[]
  buy?: TMDBProvider[]
}

interface TMDBWatchProvidersResponse {
  id: number
  results: Record<string, TMDBCountryProviders>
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
    `https://api.themoviedb.org/3/${mediaType}/${id}/watch/providers`,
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

  const data: TMDBWatchProvidersResponse = await res.json()

  const mx = data.results?.MX

  if (!mx) {
    return NextResponse.json({ link: null, flatrate: [], rent: [], buy: [] })
  }

  const mapProviders = (providers?: TMDBProvider[]) =>
    (providers ?? []).map((p) => ({
      id: p.provider_id,
      name: p.provider_name,
      logoUrl: `https://image.tmdb.org/t/p/w92${p.logo_path}`
    }))

  return NextResponse.json({
    link: mx.link,
    flatrate: mapProviders(mx.flatrate),
    rent: mapProviders(mx.rent),
    buy: mapProviders(mx.buy)
  })
}
