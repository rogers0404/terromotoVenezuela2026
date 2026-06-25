'use client'

import { useEffect, useState, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import { MissingPersonCard } from '@/components/missing/MissingPersonCard'
import { AISearch } from '@/components/missing/AISearch'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Input'
import Link from 'next/link'
import type { MissingPerson } from '@/types'
import { Plus, Search } from 'lucide-react'

export default function DesaparecidosPage() {
  const [persons, setPersons] = useState<MissingPerson[]>([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('desaparecido')
  const [page, setPage] = useState(1)

  const fetchPersons = useCallback(async () => {
    setLoading(true)
    let query = supabase
      .from('missing_persons')
      .select('*')
      .eq('status', status)
      .order('created_at', { ascending: false })
      .range((page - 1) * 20, page * 20 - 1)

    if (q) query = query.or(`full_name.ilike.%${q}%,last_seen_address.ilike.%${q}%`)

    const { data } = await query
    setPersons(data || [])
    setLoading(false)
  }, [q, status, page])

  useEffect(() => { fetchPersons() }, [fetchPersons])

  const handleAIResults = (extracted: { name?: string; location?: string }) => {
    if (extracted.name) setQ(extracted.name)
    else if (extracted.location) setQ(extracted.location)
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">Personas Desaparecidas</h1>
        <Link href="/desaparecidos/nuevo">
          <Button size="sm"><Plus size={16} /> Reportar</Button>
        </Link>
      </div>

      <AISearch onResults={handleAIResults} />

      <div className="flex gap-2">
        <div className="flex-1">
          <Input
            placeholder="Buscar por nombre o lugar..."
            value={q}
            onChange={(e) => { setQ(e.target.value); setPage(1) }}
          />
        </div>
        <Select
          options={[
            { value: 'desaparecido', label: 'Desaparecidos' },
            { value: 'encontrado', label: 'Encontrados' },
            { value: 'reunificado', label: 'Reunificados' },
          ]}
          value={status}
          onChange={(e) => { setStatus(e.target.value); setPage(1) }}
          className="w-36"
        />
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-slate-800 rounded-xl h-28 animate-pulse" />
          ))}
        </div>
      ) : persons.length === 0 ? (
        <div className="text-center py-12 text-slate-500">
          <Search size={48} className="mx-auto mb-3 opacity-30" />
          <p>No se encontraron registros</p>
          <Link href="/desaparecidos/nuevo">
            <Button variant="outline" className="mt-4">Reportar persona desaparecida</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {persons.map((p) => <MissingPersonCard key={p.id} person={p} />)}
        </div>
      )}

      {persons.length === 20 && (
        <Button variant="ghost" className="w-full" onClick={() => setPage((p) => p + 1)}>
          Cargar más
        </Button>
      )}
    </div>
  )
}
