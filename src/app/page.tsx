'use client'
import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWeather } from '@/hooks/useWeather'
import SmartSearch from '@/components/search/SmartSearch'
import WeatherPanel from '@/components/weather/WeatherPanel'
import WeatherAnimation from '@/components/weather/WeatherAnimation'
import Navbar from '@/components/ui/Navbar'
import { WeatherSpeaker, buildWeatherNarration } from '@/lib/speech/synthesis'
import type { GeoLocation, MapStyle } from '@/types'

const KEY = 'SL1TAot8oniVFW3W8ihw'
const STYLES: Record<MapStyle, string> = {
  streets: `https://api.maptiler.com/maps/streets/style.json?key=${KEY}`,
  satellite: `https://api.maptiler.com/maps/hybrid/style.json?key=${KEY}`,
  terrain: `https://api.maptiler.com/maps/outdoor/style.json?key=${KEY}`,
}

export default function HomePage() {
  const [isMapReady, setIsMapReady] = useState(false)
  const [mapStyle, setMapStyle] = useState<MapStyle>('streets')
  const [isPanelOpen, setIsPanelOpen] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState<GeoLocation | null>(null)

  const mapRef = useRef<any>(null)
  const speakerRef = useRef<WeatherSpeaker | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const { weather, isLoading: isWeatherLoading, error: weatherError, loadWeather } = useWeather()

  useEffect(() => {
    speakerRef.current = new WeatherSpeaker()
    return () => speakerRef.current?.stop()
  }, [])

  useEffect(() => {
    if (!containerRef.current) return
    let mounted = true

    async function initMap() {
      await new Promise(resolve => setTimeout(resolve, 200))
      if (!mounted || !containerRef.current) return

      const ml = await import('maplibre-gl')
      await import('maplibre-gl/dist/maplibre-gl.css')
      if (!mounted || !containerRef.current) return

      const map = new ml.default.Map({
        container: containerRef.current,
        style: STYLES.streets,
        center: [0, 20],
        zoom: 2.5,
        pitch: 0,
        bearing: 0,
        antialias: true,
        attributionControl: false,
      })

      mapRef.current = map

      map.addControl(
        new ml.default.AttributionControl({ compact: true }),
        'bottom-left'
      )
      map.addControl(
        new ml.default.NavigationControl({ showCompass: true }),
        'bottom-right'
      )

      map.on('load', () => {
        if (!mounted) return
        setIsMapReady(true)
      })
    }

    initMap()

    return () => {
      mounted = false
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [])

  const handleLocationSelect = useCallback(async (location: GeoLocation) => {
    setSelectedLocation(location)
    setIsPanelOpen(true)
    speakerRef.current?.stop()
    setIsSpeaking(false)
    if (mapRef.current) {
      mapRef.current.flyTo({
        center: [location.lon, location.lat],
        zoom: 11,
        pitch: 45,
        bearing: 0,
        duration: 3000,
        essential: true,
      })
    }
    await loadWeather(location)
  }, [loadWeather])

  const handleMapStyleChange = useCallback((style: MapStyle) => {
    setMapStyle(style)
    if (mapRef.current) {
      mapRef.current.setStyle(STYLES[style])
    }
  }, [])

  const handleSpeak = useCallback(() => {
    if (!weather || !speakerRef.current) return
    if (isSpeaking) {
      speakerRef.current.stop()
      setIsSpeaking(false)
      return
    }
    const narration = buildWeatherNarration(weather)
    speakerRef.current.speak(
      narration,
      () => setIsSpeaking(false),
      () => setIsSpeaking(false)
    )
    setIsSpeaking(true)
  }, [weather, isSpeaking])

  const handleClosePanel = useCallback(() => {
    setIsPanelOpen(false)
    speakerRef.current?.stop()
    setIsSpeaking(false)
  }, [])

  const styleButtons: { id: MapStyle; label: string; icon: string }[] = [
    { id: 'streets', label: 'Streets', icon: '🗺️' },
    { id: 'satellite', label: 'Satellite', icon: '🛰️' },
    { id: 'terrain', label: 'Terrain', icon: '🏔️' },
  ]

  return (
    <main className="relative w-full h-screen overflow-hidden bg-deep-navy">

      {/* Map */}
      <div
        ref={containerRef}
        style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
        }}
      />

      {/* Weather animations */}
      {isPanelOpen && weather && !isWeatherLoading && (
        <WeatherAnimation
          condition={weather.current.condition}
          isActive={true}
        />
      )}

      {/* Navbar */}
      <Navbar />

      {/* Search */}
      {isMapReady && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="absolute top-16 left-4 right-4 z-20 flex justify-center"
          style={{ right: isPanelOpen ? '420px' : '16px' }}
        >
          <SmartSearch
            onLocationSelect={handleLocationSelect}
            isDisabled={isWeatherLoading}
          />
        </motion.div>
      )}

      {/* Map style buttons */}
      {isMapReady && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute left-4 bottom-16 z-20 flex flex-col gap-2"
        >
          {styleButtons.map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => handleMapStyleChange(id)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
                backdrop-blur-md border transition-all duration-200
                ${mapStyle === id
                  ? 'bg-sky-blue/30 border-sky-blue text-white'
                  : 'bg-black/50 border-white/20 text-white/70 hover:bg-white/10 hover:text-white'
                }
              `}
            >
              <span>{icon}</span>
              <span>{label}</span>
            </button>
          ))}
        </motion.div>
      )}

      {/* Weather panel */}
      <WeatherPanel
        weather={weather}
        isLoading={isWeatherLoading}
        onSpeak={handleSpeak}
        isSpeaking={isSpeaking}
        onClose={handleClosePanel}
      />

      {/* Error toast */}
      <AnimatePresence>
        {weatherError && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 px-4 py-3 rounded-2xl backdrop-blur-xl bg-red-950/80 border border-red-500/30 text-red-300 text-sm"
          >
            ⚠️ {weatherError}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Welcome hint */}
      <AnimatePresence>
        {isMapReady && !selectedLocation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 1 } }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
          >
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="text-white/30 text-sm tracking-widest uppercase"
            >
              Search a location to explore
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  )
}