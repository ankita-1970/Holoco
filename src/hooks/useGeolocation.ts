'use client'
import { useState, useCallback } from 'react'
import { reverseGeocode } from '@/lib/geocode/client'
import type { GeoLocation } from '@/types'

export function useGeolocation() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getMyLocation = useCallback(async (): Promise<GeoLocation | null> => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported.')
      return null
    }
    setIsLoading(true)
    setError(null)

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude: lat, longitude: lon } = position.coords
            const location = await reverseGeocode(lat, lon)
            resolve(location ?? {
              lat, lon,
              name: 'My Location',
              country: '',
              displayName: `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`,
            })
          } catch {
            setError('Could not determine your location.')
            resolve(null)
          } finally {
            setIsLoading(false)
          }
        },
        (err) => {
          const messages: Record<number, string> = {
            1: 'Location access denied.',
            2: 'Location unavailable.',
            3: 'Location request timed out.',
          }
          setError(messages[err.code] ?? 'Could not get location.')
          setIsLoading(false)
          resolve(null)
        },
        { timeout: 10000, maximumAge: 60000 }
      )
    })
  }, [])

  return { isLoading, error, getMyLocation }
}