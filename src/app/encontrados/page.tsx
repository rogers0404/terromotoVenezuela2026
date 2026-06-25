'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { FoundPerson } from '@/types'
import { CheckinStatusBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { timeAgo } from '@/lib/utils'
import Link from 'next/link'
import Image from 'next/image'
import { Plus, MapPin, Heart } from 'lucide-react'

export default function EncontradosPage() {
  const [persons, setPersons] = useState<FoundPerson[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('found_persons')
      .select('*')
      .eq('is_reunited', false)
      .order('created_at', { ascending: false })
      .limit(30)
      .then(({ data }) => { setPersons(data || []); setLoading(false) })
  }, [])

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">Personas Encontradas</h1>
        <Link href="/encontrados/nuevo">
          <Button size="sm"><Plus size={16} /> Reportar</Button>
        </Link>
      </div>

      <div className="bg-blue-900/30 border border-blue-800 rounded-lg p-3 text-sm text-blue-300">
        📍 Personas encontradas en refugios y hospitales. ¿Reconoces a alguien?
      </div>

      {loading ? (
        <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="bg-slate-800 rounded-xl h-28 animate-pulse" />)}</div>
      ) : (
        <div className="space-y-3">
          {persons.map((p) => {
            const photo = p.photo_urls?.[0]
            return (
              <div key={p.id} className="bg-slate-800 border border-slate-700 rounded-xl p-3 flex gap-3">
                <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-slate-700 shrink-0">
                  {photo ? (
                    <Image src={photo} alt="Persona encontrada" fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-3xl">👤</div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-white">{p.approximate_name || 'Nombre desconocido'}</p>
                    <CheckinStatusBadge status={p.health_status} />
                  </div>
                  {p.approximate_age && <p className="text-sm text-slate-400">~{p.approximate_age} años · {p.gender}</p>}
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                    <MapPin size={11} /> {p.current_address}
                  </p>
                  {p.shelter_name && <p className="text-xs text-slate-500">🏠 {p.shelter_name}</p>}
                  <p className="text-xs text-slate-600 mt-1">{timeAgo(p.created_at)}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {persons.length === 0 && !loading && (
        <div className="text-center py-12 text-slate-500">
          <Heart size={48} className="mx-auto mb-3 opacity-30" />
          <p>No hay personas encontradas sin identificar</p>
        </div>
      )}
    </div>
  )
}
