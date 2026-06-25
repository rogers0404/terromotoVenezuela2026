'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { VolunteerForm } from '@/components/volunteer/VolunteerForm'
import { Badge } from '@/components/ui/Badge'
import type { VolunteerProfile } from '@/types'
import { Users } from 'lucide-react'

export default function VoluntariosPage() {
  const [volunteers, setVolunteers] = useState<VolunteerProfile[]>([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<'register' | 'list'>('register')

  useEffect(() => {
    if (tab === 'list') {
      supabase
        .from('volunteer_profiles')
        .select('*, profiles(full_name, city)')
        .eq('status', 'disponible')
        .limit(20)
        .then(({ data }) => { setVolunteers(data || []); setLoading(false) })
    }
  }, [tab])

  return (
    <div className="max-w-lg mx-auto space-y-4">
      <h1 className="text-xl font-bold text-white">Voluntarios</h1>

      <div className="flex gap-2">
        {(['register', 'list'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === t ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {t === 'register' ? 'Registrarme' : 'Ver Voluntarios'}
          </button>
        ))}
      </div>

      {tab === 'register' ? (
        <VolunteerForm />
      ) : (
        <div className="space-y-3">
          {loading ? (
            <div className="space-y-2">{[1, 2, 3].map((i) => <div key={i} className="bg-slate-800 rounded-xl h-16 animate-pulse" />)}</div>
          ) : volunteers.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <Users size={48} className="mx-auto mb-3 opacity-30" />
              <p>No hay voluntarios disponibles</p>
            </div>
          ) : (
            volunteers.map((v) => (
              <div key={v.id} className="bg-slate-800 border border-slate-700 rounded-xl p-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-white">{(v.profile as { full_name?: string } | undefined)?.full_name || 'Voluntario'}</p>
                  <Badge variant="success">Disponible</Badge>
                </div>
                <p className="text-xs text-slate-500 mt-1">{(v.profile as { city?: string } | undefined)?.city}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {v.skills.map((s) => (
                    <span key={s} className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full">{s}</span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
