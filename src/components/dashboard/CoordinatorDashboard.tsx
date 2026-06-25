'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Card, StatCard } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { timeAgo } from '@/lib/utils'
import { Users, Search, UserCheck, AlertTriangle, Activity, RefreshCw } from 'lucide-react'
import type { MissingPerson, FoundPerson, Mission } from '@/types'

interface Stats {
  missing: number
  found: number
  reunited: number
  checkins: number
  volunteers: number
  pendingMissions: number
}

export function CoordinatorDashboard() {
  const [stats, setStats] = useState<Stats>({ missing: 0, found: 0, reunited: 0, checkins: 0, volunteers: 0, pendingMissions: 0 })
  const [recentMissing, setRecentMissing] = useState<MissingPerson[]>([])
  const [pendingMissions, setPendingMissions] = useState<Mission[]>([])
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    setLoading(true)
    const [
      { count: missing },
      { count: found },
      { count: reunited },
      { count: checkins },
      { count: volunteers },
      { count: pendingCount },
      { data: recentData },
      { data: missionsData },
    ] = await Promise.all([
      supabase.from('missing_persons').select('*', { count: 'exact', head: true }).eq('status', 'desaparecido'),
      supabase.from('missing_persons').select('*', { count: 'exact', head: true }).eq('status', 'encontrado'),
      supabase.from('missing_persons').select('*', { count: 'exact', head: true }).eq('status', 'reunificado'),
      supabase.from('safe_checkins').select('*', { count: 'exact', head: true }),
      supabase.from('volunteer_profiles').select('*', { count: 'exact', head: true }).eq('status', 'disponible'),
      supabase.from('missions').select('*', { count: 'exact', head: true }).eq('status', 'pendiente'),
      supabase.from('missing_persons').select('*').eq('status', 'desaparecido').order('created_at', { ascending: false }).limit(5),
      supabase.from('missions').select('*').eq('status', 'pendiente').order('priority', { ascending: false }).limit(5),
    ])

    setStats({
      missing: missing || 0,
      found: found || 0,
      reunited: reunited || 0,
      checkins: checkins || 0,
      volunteers: volunteers || 0,
      pendingMissions: pendingCount || 0,
    })
    setRecentMissing(recentData || [])
    setPendingMissions(missionsData || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
    // Real-time updates
    const channel = supabase
      .channel('dashboard')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'missing_persons' }, fetchData)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'safe_checkins' }, fetchData)
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">Panel de Coordinación</h1>
        <Button onClick={fetchData} variant="ghost" size="sm" loading={loading}>
          <RefreshCw size={14} />
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <StatCard label="Desaparecidos" value={stats.missing} icon={<Search size={20} className="text-red-400" />} color="text-red-400" />
        <StatCard label="Encontrados" value={stats.found} icon={<UserCheck size={20} className="text-yellow-400" />} color="text-yellow-400" />
        <StatCard label="Reunificados" value={stats.reunited} icon={<Activity size={20} className="text-green-400" />} color="text-green-400" />
        <StatCard label="Check-ins" value={stats.checkins} icon={<Users size={20} className="text-blue-400" />} color="text-blue-400" />
        <StatCard label="Voluntarios" value={stats.volunteers} icon={<Users size={20} className="text-purple-400" />} color="text-purple-400" />
        <StatCard label="Misiones pend." value={stats.pendingMissions} icon={<AlertTriangle size={20} className="text-orange-400" />} color="text-orange-400" />
      </div>

      {/* AI Match trigger */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-white">🤖 IA de Coincidencias</p>
            <p className="text-xs text-slate-400 mt-0.5">Ejecutar matching automático de desaparecidos y encontrados</p>
          </div>
          <Button size="sm" onClick={async () => {
            await fetch('/api/ai/match', { method: 'POST' })
            fetchData()
          }}>
            Ejecutar
          </Button>
        </div>
      </Card>

      {/* Recent missing */}
      <div>
        <h2 className="text-sm font-semibold text-slate-300 mb-2">Desaparecidos Recientes</h2>
        <div className="space-y-2">
          {recentMissing.map((p) => (
            <Card key={p.id} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">{p.full_name}</p>
                <p className="text-xs text-slate-500">{p.last_seen_address} · {timeAgo(p.created_at)}</p>
              </div>
              {p.medical_conditions && (
                <Badge variant="warning">⚕️ Médico</Badge>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Pending missions */}
      {pendingMissions.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-slate-300 mb-2">Misiones Pendientes</h2>
          <div className="space-y-2">
            {pendingMissions.map((m) => (
              <Card key={m.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white">{m.title}</p>
                  <p className="text-xs text-slate-500">{m.address}</p>
                </div>
                <Badge variant={m.priority >= 4 ? 'danger' : 'warning'}>P{m.priority}</Badge>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
