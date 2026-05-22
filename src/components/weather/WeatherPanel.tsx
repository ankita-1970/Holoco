'use client'
import { motion, AnimatePresence } from 'framer-motion'
import type { WeatherData } from '@/types'
import { getWeatherEmoji } from '@/lib/weather/parser'
import WeatherStats from './WeatherStats'
import HourlyForecast from './HourlyForecast'
import DailyForecast from './DailyForecast'

export default function WeatherPanel({
  weather, isLoading, onSpeak, isSpeaking, onClose
}: {
  weather: WeatherData | null
  isLoading: boolean
  onSpeak: () => void
  isSpeaking: boolean
  onClose: () => void
}) {
  return (
    <AnimatePresence>
      {(weather || isLoading) && (
        <motion.aside
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 28, stiffness: 260 }}
          className="absolute top-0 right-0 h-full w-full sm:w-[380px] lg:w-[420px] backdrop-blur-xl bg-deep-navy/85 border-l border-white/10 flex flex-col overflow-hidden z-20"
        >
          {/* Close button */}
          <button onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white transition-colors">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M1 1l12 12M13 1L1 13" />
            </svg>
          </button>

          {isLoading ? (
            <div className="p-5 space-y-4 animate-pulse">
              <div className="h-4 w-24 bg-white/10 rounded mt-8" />
              <div className="h-8 w-40 bg-white/10 rounded" />
              <div className="h-32 w-full bg-white/5 rounded-2xl" />
              <div className="h-32 w-full bg-white/5 rounded-2xl" />
              <div className="text-center text-sky-blue/60 text-sm mt-4">Fetching weather...</div>
            </div>
          ) : weather ? (
            <div className="flex-1 overflow-y-auto scrollbar-thin">
              {/* Header */}
              <div className="px-5 pt-10 pb-6 border-b border-white/7"
                style={{ background: 'linear-gradient(160deg, rgba(88,196,246,0.12) 0%, transparent 60%)' }}>
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div className="flex-1 min-w-0">
                    <div className="text-sky-blue/60 text-xs uppercase tracking-widest mb-1">
                      {weather.location.country}
                    </div>
                    <h2 className="text-white text-2xl font-bold truncate">{weather.location.name}</h2>
                    {weather.location.state && (
                      <p className="text-white/50 text-sm mt-0.5">{weather.location.state}</p>
                    )}
                  </div>
                  {/* Speak button */}
                  <motion.button onClick={onSpeak} whileTap={{ scale: 0.9 }}
                    className={`flex-shrink-0 p-3 rounded-2xl border transition-all ${isSpeaking ? 'bg-solar-orange/20 border-solar-orange/50 text-solar-orange' : 'bg-white/5 border-white/10 text-white/60 hover:text-white'}`}
                    title={isSpeaking ? 'Stop narration' : 'Hear forecast'}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill={isSpeaking ? 'currentColor' : 'none'} />
                      <path d="M15.54 8.46a5 5 0 010 7.07" />
                      <path d="M19.07 4.93a10 10 0 010 14.14" />
                    </svg>
                  </motion.button>
                </div>

                {/* Temp + condition */}
                <div className="flex items-end gap-4">
                  <div>
                    <div className="text-6xl font-bold text-white leading-none">
                      {Math.round(weather.current.temperature)}°
                    </div>
                    <div className="text-white/50 text-sm mt-1">
                      Feels like {Math.round(weather.current.feelsLike)}°C
                    </div>
                  </div>
                  <div className="flex-1 pb-1">
                    <div className="text-4xl mb-1">{getWeatherEmoji(weather.current.condition)}</div>
                    <div className="text-sky-blue text-sm font-medium">{weather.current.conditionLabel}</div>
                    <div className="text-white/40 text-xs mt-0.5">{weather.current.isDay ? '☀️ Day' : '🌙 Night'}</div>
                  </div>
                </div>

                <div className="flex gap-4 mt-4 text-xs text-white/50">
                  <span>🌅 {weather.current.sunrise}</span>
                  <span>🌇 {weather.current.sunset}</span>
                </div>
              </div>

              {/* Stats + forecasts */}
              <div className="px-5 pb-8 space-y-6 mt-6">
                <WeatherStats current={weather.current} />
                <HourlyForecast hourly={weather.hourly} />
                <DailyForecast daily={weather.daily} />
              </div>
            </div>
          ) : null}
        </motion.aside>
      )}
    </AnimatePresence>
  )
}