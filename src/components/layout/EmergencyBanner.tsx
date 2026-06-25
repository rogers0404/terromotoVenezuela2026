import Link from 'next/link'
import { AlertTriangle } from 'lucide-react'

export function EmergencyBanner() {
  return (
    <div className="bg-red-900/80 border-b border-red-800 px-4 py-2">
      <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-red-200">
        <AlertTriangle size={16} className="text-red-400 shrink-0" />
        <span>
          <strong>Emergencia activa</strong> · Terremoto Venezuela 24 Jun 2026 ·{' '}
          <Link href="/mapa" className="underline hover:text-white">
            Ver mapa de emergencia
          </Link>
        </span>
      </div>
    </div>
  )
}
