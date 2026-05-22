'use client'
import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGeocode } from '@/hooks/useGeocode'
import { useVoiceSearch } from '@/hooks/useVoiceSearch'
import { useGeolocation } from '@/hooks/useGeolocation'
import type { GeoLocation } from '@/types'

export default function SmartSearch({
  onLocationSelect,
  isDisabled,
}: {
  onLocationSelect: (location: GeoLocation) => void
  isDisabled?: boolean
}) {
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [selectedIdx, setSelectedIdx] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)

  const { results, isLoading: isSearching, search, clear } = useGeocode()
  const { isLoading: isGeolocating, getMyLocation } = useGeolocation()

  const handleVoiceResult = useCallback((transcript: string) => {
    setQuery(transcript)
    search(transcript)
  }, [search])

  const { isListening, isSupported: voiceSupported, error: voiceError, startListening, stopListening } =
    useVoiceSearch(handleVoiceResult)

  const handleSelect = useCallback((loc: GeoLocation) => {
    setQuery(loc.displayName)
    clear()
    setIsFocused(false)
    setSelectedIdx(-1)
    onLocationSelect(loc)
    inputRef.current?.blur()
  }, [clear, onLocationSelect])

  const handleMyLocation = useCallback(async () => {
    const loc = await getMyLocation()
    if (loc) handleSelect(loc)
  }, [getMyLocation, handleSelect])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIdx(i => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIdx(i => Math.max(i - 1, -1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (selectedIdx >= 0 && results[selectedIdx]) {
        handleSelect(results[selectedIdx])
      } else if (results.length > 0) {
        handleSelect(results[0])
      }
    } else if (e.key === 'Escape') {
      clear()
      setSelectedIdx(-1)
      inputRef.current?.blur()
    }
  }

  const showDropdown = isFocused && results.length > 0 && query.length >= 2

  return (
    <div className="relative w-full max-w-xl">
      <motion.div
        animate={{
          boxShadow: isFocused
            ? '0 0 0 2px rgba(88,196,246,0.4), 0 8px 32px rgba(0,0,0,0.4)'
            : '0 4px 20px rgba(0,0,0,0.3)',
        }}
        className={`flex items-center gap-2 px-4 py-3 rounded-2xl backdrop-blur-xl bg-deep-navy/80 border transition-colors duration-200 ${
          isFocused ? 'border-sky-blue/50' : 'border-white/10'
        }`}
      >
        {/* Search icon */}
        <svg
          className={`flex-shrink-0 transition-colors ${isFocused ? 'text-sky-blue' : 'text-white/30'}`}
          width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={isListening ? '' : query}
          onChange={e => {
            setQuery(e.target.value)
            setSelectedIdx(-1)
            search(e.target.value)
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          onKeyDown={handleKeyDown}
          placeholder={isListening ? 'Listening...' : 'Search any location...'}
          disabled={isDisabled || isListening}
          className="flex-1 bg-transparent text-white placeholder-white/30 text-sm outline-none min-w-0"
          autoComplete="off"
        />

        {/* Loading spinner */}
        {isSearching && (
          <div className="w-4 h-4 rounded-full border-2 border-sky-blue/30 border-t-sky-blue animate-spin flex-shrink-0" />
        )}

        {/* Clear button */}
        {query && !isListening && (
          <button
            onClick={() => {
              setQuery('')
              clear()
              setSelectedIdx(-1)
              inputRef.current?.focus()
            }}
            className="text-white/30 hover:text-white/60 transition-colors flex-shrink-0"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M1 1l12 12M13 1L1 13" />
            </svg>
          </button>
        )}

        {/* My location button */}
        <button
          onClick={handleMyLocation}
          disabled={isGeolocating}
          className="flex-shrink-0 text-white/40 hover:text-sky-blue transition-colors disabled:opacity-50"
          title="Use my location"
        >
          {isGeolocating ? (
            <div className="w-4 h-4 rounded-full border-2 border-sky-blue/30 border-t-sky-blue animate-spin" />
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
            </svg>
          )}
        </button>

        {/* Mic button */}
        {voiceSupported && (
          <button
            onClick={isListening ? stopListening : startListening}
            className={`flex-shrink-0 p-1.5 rounded-xl transition-all duration-200 ${
              isListening
                ? 'text-solar-orange bg-solar-orange/10 animate-pulse-slow'
                : 'text-white/40 hover:text-sky-blue'
            }`}
            title={isListening ? 'Stop listening' : 'Voice search'}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" fill={isListening ? 'currentColor' : 'none'} />
              <path d="M19 10v2a7 7 0 01-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="23" />
              <line x1="8" y1="23" x2="16" y2="23" />
            </svg>
          </button>
        )}
      </motion.div>

      {/* Listening indicator */}
      <AnimatePresence>
        {isListening && (
          <motion.div
            initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="absolute -bottom-8 left-0 right-0 flex justify-center"
          >
            <div className="flex items-center gap-2 text-solar-orange text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-solar-orange animate-pulse" />
              Listening — speak a city name
            </div>
          </motion.div>
        )}
        {voiceError && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute -bottom-8 left-0 right-0 flex justify-center"
          >
            <span className="text-red-400 text-xs">{voiceError}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dropdown results */}
      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute top-full left-0 right-0 mt-2 z-50 backdrop-blur-xl bg-deep-navy/95 border border-white/10 rounded-2xl overflow-hidden shadow-glass"
          >
            {results.map((loc, i) => (
              <button
                key={`${loc.lat}-${loc.lon}`}
                onMouseDown={() => handleSelect(loc)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left border-b border-white/5 last:border-0 transition-colors ${
                  i === selectedIdx ? 'bg-sky-blue/10' : 'hover:bg-white/5'
                }`}
              >
                <svg className="text-white/30 flex-shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <div className="flex-1 min-w-0">
                  <div className="text-white text-sm font-medium truncate">{loc.name}</div>
                  <div className="text-white/40 text-xs truncate">
                    {[loc.state, loc.country].filter(Boolean).join(', ')}
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}