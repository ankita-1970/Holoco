'use client'
import { motion } from 'framer-motion'
import type { MapStyle } from '@/types'

const styles: { id: MapStyle; label: string; icon: string }[] = [
  { id: 'streets', label: 'Dark', icon: '🌑' },
  { id: 'satellite', label: 'Light', icon: '🌕' },
  { id: 'terrain', label: 'Terrain', icon: '🏔️' },
]

export default function MapStyleSwitcher({
  current,
  onChange,
}: {
  current: MapStyle
  onChange: (style: MapStyle) => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col gap-2"
    >
      {styles.map(({ id, label, icon }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`
            flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium
            backdrop-blur-md border transition-all duration-200 cursor-pointer
            ${current === id
              ? 'bg-sky-blue/20 border-sky-blue/50 text-sky-blue shadow-lg'
              : 'bg-black/40 border-white/10 text-white/60 hover:text-white hover:bg-white/10'
            }
          `}
        >
          <span>{icon}</span>
          <span>{label}</span>
        </button>
      ))}
    </motion.div>
  )
}