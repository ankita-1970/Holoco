'use client'
import { motion } from 'framer-motion'
import type { HourlyForecast as HourlyType } from '@/types'
import { getWeatherEmoji } from '@/lib/weather/parser'

export default function HourlyForecast({ hourly }: { hourly: HourlyType[] }) {
  return (
    <div>
      <h3 className="text-white/40 text-xs uppercase tracking-widest mb-3">Hourly Forecast</h3>
      <div className="overflow-x-auto pb-2">
        <div className="flex gap-2 w-max">
          {hourly.slice(0, 24).map((h, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.02 }}
              className={`flex flex-col items-center gap-1.5 px-3 py-3 rounded-2xl border min-w-[64px] ${i === 0 ? 'bg-sky-blue/15 border-sky-blue/30' : 'bg-white/5 border-white/10'}`}
            >
              <span className="text-white/50 text-xs">{h.time}</span>
              <span className="text-xl">{getWeatherEmoji(h.condition)}</span>
              <span className="text-white font-semibold text-sm">{Math.round(h.temperature)}°</span>
              {h.precipitation > 0 && (
                <span className="text-sky-blue text-xs">{h.precipitation.toFixed(1)}mm</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}