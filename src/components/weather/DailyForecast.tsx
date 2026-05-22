'use client'
import { motion } from 'framer-motion'
import type { DailyForecast as DailyType } from '@/types'
import { getWeatherEmoji } from '@/lib/weather/parser'

export default function DailyForecast({ daily }: { daily: DailyType[] }) {
  return (
    <div>
      <h3 className="text-white/40 text-xs uppercase tracking-widest mb-3">7-Day Forecast</h3>
      <div className="space-y-1.5">
        {daily.map((day, i) => (
          <motion.div key={day.date}
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl border ${i === 0 ? 'bg-sky-blue/10 border-sky-blue/20' : 'bg-white/5 border-white/10'}`}
          >
            <span className={`text-sm font-medium w-14 flex-shrink-0 ${i === 0 ? 'text-sky-blue' : 'text-white/70'}`}>
              {day.dayLabel}
            </span>
            <span className="text-lg">{getWeatherEmoji(day.condition)}</span>
            <span className="text-white/40 text-xs flex-1 truncate hidden sm:block">{day.conditionLabel}</span>
            {day.precipitationProbability > 0 && (
              <span className="text-sky-blue text-xs">{day.precipitationProbability}%</span>
            )}
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-white/40 text-sm">{Math.round(day.tempMin)}°</span>
              <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full rounded-full" style={{
                  marginLeft: `${((day.tempMin + 10) / 55) * 100}%`,
                  width: `${((day.tempMax - day.tempMin) / 55) * 100}%`,
                  background: 'linear-gradient(to right, #58C4F6, #FF8A3D)'
                }} />
              </div>
              <span className="text-white text-sm font-semibold">{Math.round(day.tempMax)}°</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}