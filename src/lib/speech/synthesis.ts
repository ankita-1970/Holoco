import type { WeatherData } from '@/types'
import { getWindDirection } from '@/lib/weather/parser'

export function buildWeatherNarration(data: WeatherData): string {
  const { location, current } = data
  const parts: string[] = []

  parts.push(`Weather report for ${location.name}, ${location.country}.`)
  parts.push(`Currently ${current.conditionLabel}. Temperature is ${Math.round(current.temperature)} degrees Celsius, feels like ${Math.round(current.feelsLike)} degrees.`)
  parts.push(`Humidity is at ${current.humidity} percent. Wind is blowing from the ${getWindDirection(current.windDirection)} at ${Math.round(current.windSpeed)} kilometers per hour.`)

  if (current.visibility < 5) {
    parts.push(`Visibility is low at ${current.visibility.toFixed(1)} kilometers.`)
  } else {
    parts.push(`Visibility is good at ${current.visibility.toFixed(0)} kilometers.`)
  }

  parts.push(`Sunrise at ${current.sunrise}, sunset at ${current.sunset}.`)

  const today = data.daily[0]
  if (today) {
    parts.push(`Today's high will be ${Math.round(today.tempMax)} degrees with a low of ${Math.round(today.tempMin)} degrees.`)
    if (today.precipitationProbability > 30) {
      parts.push(`There is a ${today.precipitationProbability} percent chance of precipitation.`)
    }
  }

  return parts.join(' ')
}

export class WeatherSpeaker {
  private synth: SpeechSynthesis | null = null
  private isSpeaking = false

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis
    }
  }

  isSupported(): boolean {
    return this.synth !== null
  }

  speak(text: string, onEnd?: () => void, onError?: () => void): void {
    if (!this.synth) return
    this.stop()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.95
    utterance.pitch = 1.0
    utterance.volume = 1.0
    utterance.lang = 'en-US'

    // Pick a natural voice if available
    const voices = this.synth.getVoices()
    const preferred = voices.find(
      (v) => (v.lang === 'en-US' || v.lang === 'en-GB') &&
        (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha'))
    )
    if (preferred) utterance.voice = preferred

    utterance.onstart = () => { this.isSpeaking = true }
    utterance.onend = () => { this.isSpeaking = false; onEnd?.() }
    utterance.onerror = () => { this.isSpeaking = false; onError?.() }

    this.synth.speak(utterance)
  }

  stop(): void {
    if (this.synth) {
      this.synth.cancel()
      this.isSpeaking = false
    }
  }

  getIsSpeaking(): boolean {
    return this.isSpeaking
  }
}