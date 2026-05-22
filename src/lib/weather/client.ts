import type { GeoLocation, WeatherData, HourlyForecast, DailyForecast } from '@/types'
import { parseWeatherCode, formatTime, formatHour, formatDay } from './parser'

const BASE = 'https://api.open-meteo.com/v1/forecast'

export async function fetchWeather(location: GeoLocation): Promise<WeatherData> {
  const url = new URL(BASE)
  url.searchParams.set('latitude', location.lat.toString())
  url.searchParams.set('longitude', location.lon.toString())
  url.searchParams.set('current', [
    'temperature_2m', 'apparent_temperature', 'relative_humidity_2m',
    'wind_speed_10m', 'wind_direction_10m', 'surface_pressure',
    'visibility', 'uv_index', 'precipitation', 'weather_code', 'is_day'
  ].join(','))
  url.searchParams.set('hourly', 'temperature_2m,weather_code,precipitation,wind_speed_10m,is_day')
  url.searchParams.set('daily', [
    'temperature_2m_max', 'temperature_2m_min', 'weather_code',
    'precipitation_sum', 'precipitation_probability_max',
    'sunrise', 'sunset', 'uv_index_max'
  ].join(','))
  url.searchParams.set('timezone', 'auto')
  url.searchParams.set('forecast_days', '7')
  url.searchParams.set('wind_speed_unit', 'kmh')

  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`Weather API error: ${res.status}`)
  const raw = await res.json()

  // Use the ACTUAL current weather code from the API
  const c = raw.current
  const isDay = c.is_day === 1
  const weatherCode = Number(c.weather_code)
  const codeInfo = parseWeatherCode(weatherCode, isDay)

  const current = {
    temperature: c.temperature_2m,
    feelsLike: c.apparent_temperature,
    humidity: c.relative_humidity_2m,
    windSpeed: c.wind_speed_10m,
    windDirection: c.wind_direction_10m,
    pressure: c.surface_pressure,
    visibility: c.visibility / 1000,
    uvIndex: c.uv_index,
    precipitation: c.precipitation,
    weatherCode,
    condition: codeInfo.condition,
    conditionLabel: codeInfo.label,
    isDay,
    sunrise: formatTime(raw.daily.sunrise[0]),
    sunset: formatTime(raw.daily.sunset[0]),
  }

  const now = new Date()
  const hourly: HourlyForecast[] = raw.hourly.time
    .map((time: string, i: number) => {
      const hourIsDay = raw.hourly.is_day[i] === 1
      const code = Number(raw.hourly.weather_code[i])
      const info = parseWeatherCode(code, hourIsDay)
      return {
        time: formatHour(time),
        temperature: raw.hourly.temperature_2m[i],
        weatherCode: code,
        condition: info.condition,
        conditionLabel: info.label,
        precipitation: raw.hourly.precipitation[i],
        windSpeed: raw.hourly.wind_speed_10m[i],
        isDay: hourIsDay,
      }
    })
    .filter((_: any, i: number) => new Date(raw.hourly.time[i]) >= now)
    .slice(0, 24)

  const daily: DailyForecast[] = raw.daily.time.map((date: string, i: number) => {
    const code = Number(raw.daily.weather_code[i])
    const info = parseWeatherCode(code, true)
    return {
      date,
      dayLabel: formatDay(date),
      tempMax: raw.daily.temperature_2m_max[i],
      tempMin: raw.daily.temperature_2m_min[i],
      weatherCode: code,
      condition: info.condition,
      conditionLabel: info.label,
      precipitation: raw.daily.precipitation_sum[i],
      precipitationProbability: raw.daily.precipitation_probability_max[i],
      sunrise: formatTime(raw.daily.sunrise[i]),
      sunset: formatTime(raw.daily.sunset[i]),
      uvIndex: raw.daily.uv_index_max[i],
    }
  })

  return { location, current, hourly, daily, fetchedAt: Date.now() }
}