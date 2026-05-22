'use client'
import { useState, useCallback } from 'react'
import { fetchWeather } from '@/lib/weather/client'
import type { WeatherData, GeoLocation } from '@/types'

export function useWeather() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadWeather = useCallback(async (location: GeoLocation) => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await fetchWeather(location)
      setWeather(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const clear = useCallback(() => {
    setWeather(null)
    setError(null)
  }, [])

  return { weather, isLoading, error, loadWeather, clear }
}