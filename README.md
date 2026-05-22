# HOLOCO — Interactive Weather Explorer

HOLOCO : what if you could just speak a city name and instantly see its weather come alive on a map? That curiosity turned into this project.

It's a weather exploration platform where you can search or speak any location on Earth, watch the map fly to it and see the current weather displayed through live animations like rain drops falling, lightning flashing, snow drifting, while the app reads the forecast out loud to you.

## Maps
HOLOCO gives you three ways to explore the world:
**Streets** : a clean dark-themed street map showing cities, roads and borders
**Satellite** : real aerial imagery of Earth, every building and coastline visible
**Terrain** : topographic view showing elevation, mountains, forests and landscape


## Live Demo
[holoco-beta.vercel.app] (https://holoco-beta.vercel.app)

## What it does
- Search any city by typing or speaking into the mic
- The map flies to your location in 3D
- Real-time weather loads instantly with condition-based animations
- Hourly and 7-day forecasts
- Click the speaker to hear the forecast read aloud
- Switch between Streets, Satellite and Terrain map views
- Detect your current location with one tap

## Tech Stack
- **Frontend** : Next.js 14, TypeScript, Tailwind CSS, Framer Motion
- **Map** : MapLibre GL JS + MapTiler
- **Weather** : Open-Meteo API (free, no key needed)
- **Search** : Photon Geocoding API
- **Voice** : Web Speech API + Speech Synthesis API
- **Deployed on** : Vercel

## About
Built by Ankita Pal, B.Tech CSE student at VIT Bhopal.
This project was built to explore the intersection of maps, weather data and voice interfaces. To see how far a browser based app can go without needing a backend.
