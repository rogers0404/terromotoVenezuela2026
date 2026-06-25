'use client'

import { useEffect, useRef, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { EmergencyLocation } from '@/types'
import { LOCATION_TYPE_LABELS } from '@/types'

const LOCATION_ICONS: Record<string, string> = {
  refugio: '🏠',
  hospital: '🏥',
  punto_medico: '⚕️',
  distribucion_alimentos: '🥫',
  incidente: '⚠️',
}

// Cumaná, Venezuela center
const DEFAULT_CENTER: [number, number] = [-63.4580, 10.4550]

export function EmergencyMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<unknown>(null)
  const [locations, setLocations] = useState<EmergencyLocation[]>([])
  const [activeLayer, setActiveLayer] = useState<string | null>(null)

  useEffect(() => {
    supabase
      .from('emergency_locations')
      .select('*')
      .eq('is_active', true)
      .then(({ data }) => setLocations(data || []))
  }, [])

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    // Dynamically import maplibre to avoid SSR issues
    import('maplibre-gl').then(({ default: maplibregl }) => {
      const map = new maplibregl.Map({
        container: mapRef.current!,
        style: {
          version: 8,
          sources: {
            osm: {
              type: 'raster',
              tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
              tileSize: 256,
              attribution: '© OpenStreetMap contributors',
            },
          },
          layers: [{ id: 'osm', type: 'raster', source: 'osm' }],
        },
        center: DEFAULT_CENTER,
        zoom: 13,
      })

      map.addControl(new maplibregl.NavigationControl(), 'top-right')
      map.addControl(
        new maplibregl.GeolocateControl({ positionOptions: { enableHighAccuracy: true }, trackUserLocation: true }),
        'top-right'
      )

      mapInstanceRef.current = map

      map.on('load', () => {
        // Add markers once map loads
        locations.forEach((loc) => {
          if (!loc.lat || !loc.lng) return
          const el = document.createElement('div')
          el.className = 'text-2xl cursor-pointer select-none'
          el.textContent = LOCATION_ICONS[loc.type] || '📍'

          new maplibregl.Marker({ element: el })
            .setLngLat([loc.lng, loc.lat])
            .setPopup(
              new maplibregl.Popup({ offset: 25 }).setHTML(
                `<div class="text-sm font-semibold">${loc.name}</div>
                 <div class="text-xs text-gray-500">${LOCATION_TYPE_LABELS[loc.type]}</div>
                 ${loc.address ? `<div class="text-xs">${loc.address}</div>` : ''}
                 ${loc.phone ? `<div class="text-xs">📞 ${loc.phone}</div>` : ''}
                 ${loc.capacity ? `<div class="text-xs">Capacidad: ${loc.current_occupancy}/${loc.capacity}</div>` : ''}`
              )
            )
            .addTo(map)
        })
      })
    })
  }, [locations])

  return (
    <div className="relative h-full w-full">
      {/* Layer filter */}
      <div className="absolute top-2 left-2 z-10 flex flex-wrap gap-1">
        {Object.entries(LOCATION_ICONS).map(([type, icon]) => (
          <button
            key={type}
            onClick={() => setActiveLayer(activeLayer === type ? null : type)}
            className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition-colors ${
              activeLayer === type || !activeLayer
                ? 'bg-slate-900/90 text-white border border-slate-700'
                : 'bg-slate-900/50 text-slate-500 border border-slate-800'
            }`}
          >
            {icon} {LOCATION_TYPE_LABELS[type as keyof typeof LOCATION_TYPE_LABELS]}
          </button>
        ))}
      </div>

      <div ref={mapRef} className="w-full h-full rounded-xl" />

      {/* Map stats overlay */}
      <div className="absolute bottom-4 left-2 z-10 bg-slate-900/90 rounded-lg p-2 text-xs text-slate-400 border border-slate-700">
        <p>{locations.filter((l) => l.type === 'refugio').length} refugios activos</p>
        <p>{locations.filter((l) => l.type === 'hospital').length} hospitales</p>
      </div>
    </div>
  )
}
