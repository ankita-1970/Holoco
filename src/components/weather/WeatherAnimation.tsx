'use client'
import { useMemo } from 'react'
import type { WeatherCondition } from '@/types'

function RainLayer() {
  const drops = useMemo(() => Array.from({ length: 80 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 1,
    duration: 0.6 + Math.random() * 0.4,
    opacity: 0.3 + Math.random() * 0.5,
  })), [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {drops.map(d => (
        <div
          key={d.id}
          className="absolute top-0 animate-rain"
          style={{
            left: `${d.left}%`,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.duration}s`,
            opacity: d.opacity,
            width: '1.5px',
            height: '15px',
            background: 'linear-gradient(to bottom, transparent, rgba(88,196,246,0.7))',
            borderRadius: '2px',
          }}
        />
      ))}
    </div>
  )
}

function SnowLayer() {
  const flakes = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 3 + Math.random() * 4,
    size: 3 + Math.random() * 5,
    opacity: 0.4 + Math.random() * 0.5,
  })), [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {flakes.map(f => (
        <div
          key={f.id}
          className="absolute top-0 rounded-full"
          style={{
            left: `${f.left}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            background: 'rgba(255,255,255,0.8)',
            opacity: f.opacity,
            animation: `snowfall ${f.duration}s linear ${f.delay}s infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes snowfall {
          0% { transform: translateY(-20px); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
      `}</style>
    </div>
  )
}

function SunLayer() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div
        className="absolute top-8 right-12 rounded-full animate-breathe"
        style={{
          width: '80px',
          height: '80px',
          background: 'radial-gradient(circle, rgba(255,200,50,0.4) 0%, transparent 70%)',
          boxShadow: '0 0 40px 20px rgba(255,200,50,0.2)',
        }}
      />
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="absolute top-12 right-16 animate-spin-slow"
          style={{
            width: '2px',
            height: '30px',
            background: 'linear-gradient(to bottom, rgba(255,200,50,0.5), transparent)',
            transformOrigin: 'bottom center',
            transform: `rotate(${i * 45}deg) translateY(-40px)`,
          }}
        />
      ))}
    </div>
  )
}

function NightLayer() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div
        className="absolute top-8 right-12"
        style={{
          width: '60px',
          height: '60px',
          background: 'radial-gradient(circle, rgba(245,230,168,0.25) 0%, transparent 70%)',
          borderRadius: '50%',
          boxShadow: '0 0 20px 10px rgba(245,230,168,0.1)',
        }}
      />
    </div>
  )
}

function LightningLayer() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0 animate-lightning"
        style={{ background: 'rgba(245,230,168,0.12)' }}
      />
    </div>
  )
}

function FogLayer() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[0, 1, 2].map(i => (
        <div
          key={i}
          className="absolute"
          style={{
            top: `${20 + i * 20}%`,
            left: '-10%',
            width: '120%',
            height: '60px',
            background: 'linear-gradient(to right, transparent, rgba(180,200,220,0.1), transparent)',
            animation: `fogDrift ${6 + i * 2}s ease-in-out ${i * 1.5}s infinite alternate`,
          }}
        />
      ))}
      <style>{`
        @keyframes fogDrift {
          from { transform: translateX(-5%); opacity: 0.5; }
          to { transform: translateX(5%); opacity: 1; }
        }
      `}</style>
    </div>
  )
}

function CloudLayer() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[
        { top: 15, size: 120, speed: 20 },
        { top: 8, size: 180, speed: 35 },
        { top: 25, size: 90, speed: 15 },
      ].map((c, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            top: `${c.top}%`,
            left: '-20%',
            width: `${c.size}px`,
            height: `${c.size / 2}px`,
            background: 'rgba(160,180,200,0.15)',
            filter: 'blur(20px)',
            animation: `cloudMove ${c.speed}s linear ${i * -7}s infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes cloudMove {
          from { transform: translateX(-20vw); }
          to { transform: translateX(120vw); }
        }
      `}</style>
    </div>
  )
}

export default function WeatherAnimation({
  condition,
  isActive,
}: {
  condition: WeatherCondition
  isActive: boolean
}) {
  if (!isActive) return null

  const bgGradients: Record<WeatherCondition, string> = {
    'clear': 'linear-gradient(180deg, rgba(255,180,50,0.08) 0%, transparent 60%)',
    'partly-cloudy': 'linear-gradient(180deg, rgba(88,196,246,0.06) 0%, transparent 60%)',
    'cloudy': 'linear-gradient(180deg, rgba(80,100,130,0.1) 0%, transparent 60%)',
    'overcast': 'linear-gradient(180deg, rgba(60,80,110,0.15) 0%, transparent 60%)',
    'fog': 'linear-gradient(180deg, rgba(140,160,180,0.12) 0%, transparent 60%)',
    'drizzle': 'linear-gradient(180deg, rgba(88,196,246,0.08) 0%, transparent 60%)',
    'rain': 'linear-gradient(180deg, rgba(40,80,140,0.12) 0%, transparent 60%)',
    'heavy-rain': 'linear-gradient(180deg, rgba(20,50,110,0.18) 0%, transparent 60%)',
    'snow': 'linear-gradient(180deg, rgba(200,220,255,0.1) 0%, transparent 60%)',
    'heavy-snow': 'linear-gradient(180deg, rgba(220,240,255,0.12) 0%, transparent 60%)',
    'thunderstorm': 'linear-gradient(180deg, rgba(20,30,60,0.2) 0%, transparent 60%)',
    'night-clear': 'linear-gradient(180deg, rgba(10,20,50,0.15) 0%, transparent 60%)',
    'night-cloudy': 'linear-gradient(180deg, rgba(20,30,60,0.12) 0%, transparent 60%)',
  }

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{ background: bgGradients[condition] }}
      />
      {(condition === 'rain' || condition === 'drizzle' || condition === 'heavy-rain') && <RainLayer />}
      {condition === 'thunderstorm' && <><RainLayer /><LightningLayer /></>}
      {(condition === 'snow' || condition === 'heavy-snow') && <SnowLayer />}
      {condition === 'clear' && <SunLayer />}
      {condition === 'night-clear' && <NightLayer />}
      {condition === 'fog' && <FogLayer />}
      {(condition === 'cloudy' || condition === 'overcast' || condition === 'night-cloudy') && <CloudLayer />}
      {condition === 'partly-cloudy' && <><SunLayer /><CloudLayer /></>}
    </div>
  )
}