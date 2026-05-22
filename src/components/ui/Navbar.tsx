'use client'
import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-5 py-4 pointer-events-none"
    >
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #58C4F6 0%, #0B1F3A 100%)', boxShadow: '0 0 16px rgba(88,196,246,0.35)' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="#58C4F6" strokeWidth="1.5" />
            <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="#F5E6A8" strokeWidth="1.5" />
          </svg>
        </div>
        <span className="font-bold text-white text-xl tracking-tight">HOLOCO</span>
      </div>
      <div className="hidden md:block text-white/30 text-xs tracking-widest uppercase">
        Explore · Discover · Forecast
      </div>
    </motion.nav>
  )
}