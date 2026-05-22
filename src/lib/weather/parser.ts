import type { WeatherCondition } from '@/types'

interface WeatherCodeInfo {
  condition: WeatherCondition
  label: string
}

export function parseWeatherCode(code: number, isDay: boolean): WeatherCodeInfo {
  if (code === 0) return { condition: isDay ? 'clear' : 'night-clear', label: isDay ? 'Clear Sky' : 'Clear Night' }
  if (code === 1) return { condition: isDay ? 'clear' : 'night-clear', label: 'Mainly Clear' }
  if (code === 2) return { condition: isDay ? 'partly-cloudy' : 'night-cloudy', label: 'Partly Cloudy' }
  if (code === 3) return { condition: 'overcast', label: 'Overcast' }
  if (code >= 45 && code <= 48) return { condition: 'fog', label: 'Foggy' }
  if (code >= 51 && code <= 55) return { condition: 'drizzle', label: code === 51 ? 'Light Drizzle' : code === 53 ? 'Moderate Drizzle' : 'Dense Drizzle' }
  if (code >= 61 && code <= 65) {
    if (code === 61) return { condition: 'rain', label: 'Slight Rain' }
    if (code === 63) return { condition: 'rain', label: 'Moderate Rain' }
    return { condition: 'heavy-rain', label: 'Heavy Rain' }
  }
  if (code >= 71 && code <= 75) {
    if (code === 71) return { condition: 'snow', label: 'Slight Snow' }
    if (code === 73) return { condition: 'snow', label: 'Moderate Snow' }
    return { condition: 'heavy-snow', label: 'Heavy Snow' }
  }
  if (code >= 80 && code <= 82) return { condition: code === 82 ? 'heavy-rain' : 'rain', label: code === 80 ? 'Slight Showers' : code === 81 ? 'Moderate Showers' : 'Violent Showers' }
  if (code >= 95 && code <= 99) return { condition: 'thunderstorm', label: 'Thunderstorm' }
  return { condition: 'cloudy', label: 'Cloudy' }
}

export function getWeatherEmoji(condition: WeatherCondition): string {
  const map: Record<WeatherCondition, string> = {
    'clear': '☀️', 'partly-cloudy': '⛅', 'cloudy': '☁️',
    'overcast': '☁️', 'fog': '🌫️', 'drizzle': '🌦️',
    'rain': '🌧️', 'heavy-rain': '⛈️', 'snow': '❄️',
    'heavy-snow': '🌨️', 'thunderstorm': '⛈️',
    'night-clear': '🌙', 'night-cloudy': '🌥️',
  }
  return map[condition] ?? '🌡️'
}

export function getWindDirection(degrees: number): string {
  const dirs = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW']
  return dirs[Math.round(degrees / 22.5) % 16]
}

export function formatTime(isoString: string): string {
  return new Date(isoString).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
}

export function formatHour(isoString: string): string {
  return new Date(isoString).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true })
}

export function formatDay(isoString: string): string {
  const date = new Date(isoString)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  if (date.toDateString() === today.toDateString()) return 'Today'
  if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow'
  return date.toLocaleDateString('en-US', { weekday: 'short' })
}