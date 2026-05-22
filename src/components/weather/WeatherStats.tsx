'use client'
import { motion } from 'framer-motion'
import type { CurrentWeather } from '@/types'
import { getWindDirection } from '@/lib/weather/parser'

export default function WeatherStats({ current }: { current: CurrentWeather }) {
  const stats = [
    { label: 'Humidity', value: `${current.humidity}%`, icon: '💧' },
    { label: 'Wind', value: `${Math.round(current.windSpeed)} km/h`, icon: '💨', sub: getWindDirection(current.windDirection) },
    { label: 'Pressure', value: `${Math.round(current.pressure)}`, icon: '🔽', sub: 'hPa' },
    { label: 'Visibility', value: `${current.visibility.toFixed(1)} km`, icon: '👁️' },
    { label: 'UV Index', value: `${current.uvIndex}`, icon: '☀️', sub: current.uvIndex <= 2 ? 'Low' : current.uvIndex <= 5 ? 'Moderate' : current.uvIndex <= 7 ? 'High' : 'Very High' },
    { label: 'Precip.', value: `${current.precipitation} mm`, icon: '🌧️' },
  ]

  return (
    <div>
      <h3 className="text-white/40 text-xs uppercase tracking-widest mb-3">Conditions</h3>
      <div className="grid grid-cols-3 gap-2">
        {stats.map((stat, i) => (
          <motion.div key={stat.label}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-3 flex flex-col gap-1"
          >
            <span className="text-lg">{stat.icon}</span>
            <div className="text-white font-semibold text-sm">{stat.value}</div>
            {stat.sub && <div className="text-white/40 text-xs">{stat.sub}</div>}
            <div className="text-white/40 text-xs">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}