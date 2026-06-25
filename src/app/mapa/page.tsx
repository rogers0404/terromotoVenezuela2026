'use client'

import dynamic from 'next/dynamic'

const EmergencyMap = dynamic(
  () => import('@/components/map/EmergencyMap').then((m) => m.EmergencyMap),
  { ssr: false, loading: () => <div className="w-full h-full bg-slate-800 rounded-xl animate-pulse flex items-center justify-center text-slate-500">Cargando mapa...</div> }
)

export default function MapaPage() {
  return (
    <div className="space-y-2">
      <h1 className="text-xl font-bold text-white">Mapa de Emergencia</h1>
      <p className="text-sm text-slate-400">Refugios, hospitales, puntos de distribución y más.</p>
      <div className="h-[calc(100vh-200px)] w-full">
        <EmergencyMap />
      </div>
    </div>
  )
}
