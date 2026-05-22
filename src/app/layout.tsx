import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HOLOCO — Immersive Weather Explorer',
  description: 'Explore any location on Earth with interactive maps and real-time weather intelligence.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-deep-navy text-white overflow-hidden h-screen">
        {children}
      </body>
    </html>
  )
}