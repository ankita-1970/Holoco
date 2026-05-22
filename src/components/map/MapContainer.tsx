'use client'
import { useEffect, useRef, useCallback, forwardRef, useImperativeHandle, useState } from 'react'
import type { MapStyle, GeoLocation } from '@/types'

export interface MapHandle {
  flyTo: (location: GeoLocation) => void
  setStyle: (style: MapStyle) => void
}

const KEY = 'SL1TAot8oniVFW3W8ihw'

const STYLES: Record<MapStyle, string> = {
  streets: `https://api.maptiler.com/maps/streets/style.json?key=${KEY}`,
  satellite: `https://api.maptiler.com/maps/hybrid/style.json?key=${KEY}`,
  terrain: `https://api.maptiler.com/maps/outdoor/style.json?key=${KEY}`,
}

const MapContainer = forwardRef<MapHandle, { onMapReady: () => void }>(
  ({ onMapReady }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const mapRef = useRef<any>(null)
    const onMapReadyRef = useRef(onMapReady)
    const pendingStyleRef = useRef<MapStyle | null>(null)
    onMapReadyRef.current = onMapReady

    const flyTo = useCallback((location: GeoLocation) => {
      const map = mapRef.current
      if (!map) return
      map.flyTo({
        center: [location.lon, location.lat],
        zoom: 11,
        pitch: 45,
        bearing: 0,
        duration: 3000,
        essential: true,
      })
    }, [])

    const setStyle = useCallback((style: MapStyle) => {
      const map = mapRef.current
      if (!map) {
        pendingStyleRef.current = style
        return
      }
      try {
        map.setStyle(STYLES[style])
      } catch (e) {
        console.error('Style change error:', e)
      }
    }, [])

    useImperativeHandle(ref, () => ({ flyTo, setStyle }), [flyTo, setStyle])

    useEffect(() => {
      if (!containerRef.current) return
      let mounted = true

      async function initMap() {
        const maplibregl = (await import('maplibre-gl')).default
        await import('maplibre-gl/dist/maplibre-gl.css')
        if (!mounted || !containerRef.current) return

        if (mapRef.current) {
          mapRef.current.remove()
          mapRef.current = null
        }

        const map = new maplibregl.Map({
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
          new maplibregl.AttributionControl({ compact: true }),
          'bottom-left'
        )
        map.addControl(
          new maplibregl.NavigationControl({ showCompass: true }),
          'bottom-right'
        )

        map.on('load', () => {
          if (!mounted) return
          // Apply any pending style change
          if (pendingStyleRef.current) {
            map.setStyle(STYLES[pendingStyleRef.current])
            pendingStyleRef.current = null
          }
          onMapReadyRef.current()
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

    return (
      <div
        ref={containerRef}
        className="w-full h-full"
        aria-label="Interactive world map"
      />
    )
  }
)

MapContainer.displayName = 'MapContainer'
export default MapContainer