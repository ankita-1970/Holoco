'use client'
import { useState, useCallback, useRef, useEffect } from 'react'
import type { GeoLocation } from '@/types'

export function useGeocode() {
  const [results, setResults] = useState<GeoLocation[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const search = useCallback((query: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    if (!query.trim() || query.trim().length < 2) {
      setResults([])
      return
    }
    debounceRef.current = setTimeout(async () => {
      setIsLoading(true)
      setError(null)
      try {
        const res = await fetch(
          `https://photon.komoot.io/api/?q=${encodeURIComponent(query.trim())}&limit=6&lang=en`
        )
        const data = await res.json()
        if (!data.features?.length) { setResults([]); return }

        const seen = new Set<string>()
        const locations: GeoLocation[] = data.features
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
              lat, lon, name,
              country: p.country,
              state: p.state,
              displayName: `${name}${state}, ${p.country}`,
            }
          })
        setResults(locations)
      } catch {
        setError('Search failed.')
      } finally {
        setIsLoading(false)
      }
    }, 300)
  }, [])

  const clear = useCallback(() => { setResults([]); setError(null) }, [])

  useEffect(() => {
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [])

  return { results, isLoading, error, search, clear }
}