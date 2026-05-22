// ── Location ──────────────────────────────────────────
export interface GeoLocation {
  lat: number
  lon: number
  name: string
  country: string
  state?: string
  displayName: string
}

// ── Weather ───────────────────────────────────────────
export type WeatherCondition =
  | 'clear'
  | 'partly-cloudy'
  | 'cloudy'
  | 'overcast'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'heavy-rain'
  | 'snow'
  | 'heavy-snow'
  | 'thunderstorm'
  | 'night-clear'
  | 'night-cloudy'

export interface CurrentWeather {
  temperature: number
  feelsLike: number
  humidity: number
  windSpeed: number
  windDirection: number
  pressure: number
  visibility: number
  uvIndex: number
  precipitation: number
  weatherCode: number
  condition: WeatherCondition
  conditionLabel: string
  isDay: boolean
  sunrise: string
  sunset: string
}

export interface HourlyForecast {
  time: string
  temperature: number
  weatherCode: number
  condition: WeatherCondition
  conditionLabel: string
  precipitation: number
  windSpeed: number
  isDay: boolean
}

export interface DailyForecast {
  date: string
  dayLabel: string
  tempMax: number
  tempMin: number
  weatherCode: number
  condition: WeatherCondition
  conditionLabel: string
  precipitation: number
  precipitationProbability: number
  sunrise: string
  sunset: string
  uvIndex: number
}

export interface WeatherData {
  location: GeoLocation
  current: CurrentWeather
  hourly: HourlyForecast[]
  daily: DailyForecast[]
  fetchedAt: number
}

// ── Map ───────────────────────────────────────────────
export type MapStyle = 'streets' | 'satellite' | 'terrain'