import type { GeoLocation } from '@/types'

export function sanitizeQuery(input: string): string {
  return input
    .trim()
    .replace(/[<>{}[\]\\\/]/g, '')
    .slice(0, 200)
}

export async function geocodeSearch(query: string): Promise<GeoLocation[]> {
  const sanitized = sanitizeQuery(query)
  if (!sanitized || sanitized.length < 2) return []

  const url = new URL('https://photon.komoot.io/api')
  url.searchParams.set('q', sanitized)
  url.searchParams.set('limit', '6')
  url.searchParams.set('lang', 'en')

  const res = await fetch(url.toString(), {
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`Geocoding error: ${res.status}`)

  const data = await res.json()
  return transformResults(data)
}

export async function reverseGeocode(lat: number, lon: number): Promise<GeoLocation | null> {
  const url = new URL('https://photon.komoot.io/reverse')
  url.searchParams.set('lat', lat.toFixed(6))
  url.searchParams.set('lon', lon.toFixed(6))
  url.searchParams.set('lang', 'en')

  const res = await fetch(url.toString(), { signal: AbortSignal.timeout(8000) })
  if (!res.ok) return null

  const data = await res.json()
  const results = transformResults(data)
  return results[0] ?? null
}

function transformResults(data: any): GeoLocation[] {
  if (!data.features?.length) return []

  const seen = new Set<string>()

  return data.features
    .filter((f: any) => {
      const name = f.properties.name || f.properties.city
      const country = f.properties.country
      if (!name || !country) return false
      const key = `${name}-${country}`
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .map((f: any) => {
      const [lon, lat] = f.geometry.coordinates
      const p = f.properties
      const name = p.name || p.city || 'Unknown'
      const state = p.state ? `, ${p.state}` : ''
      return {
        lat,
        lon,
        name,
        country: p.country,
        state: p.state,
        displayName: `${name}${state}, ${p.country}`,
      }
    })
}