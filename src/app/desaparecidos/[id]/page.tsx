'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'
import type { MissingPerson, LastSeenReport } from '@/types'
import { PersonStatusBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { formatDate, timeAgo } from '@/lib/utils'
import { MapPin, Clock, Phone, ArrowLeft, Eye, Share2, AlertTriangle } from 'lucide-react'
import Link from 'next/link'

export default function MissingPersonDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [person, setPerson] = useState<MissingPerson & { last_seen_reports?: LastSeenReport[] } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('missing_persons')
      .select('*, last_seen_reports(*)')
      .eq('id', id)
      .single()
      .then(({ data }) => {
        setPerson(data)
        setLoading(false)
        // increment view
        supabase.rpc('increment_view_count', { person_id: id })
      })
  }, [id])

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: `Busco a ${person?.full_name}`,
        text: `Persona desaparecida: ${person?.full_name}. ${person?.physical_description || ''}`,
        url: window.location.href,
      })
    } else {
      await navigator.clipboard.writeText(window.location.href)
    }
  }

  if (loading) return <div className="animate-pulse bg-slate-800 rounded-xl h-96" />
  if (!person) return <div className="text-center py-12 text-slate-500">Registro no encontrado</div>

  return (
    <div className="max-w-lg mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={() => router.back()} className="text-slate-400 hover:text-white">
          <ArrowLeft size={20} />
        </button>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={handleShare}>
            <Share2 size={16} />
          </Button>
        </div>
      </div>

      {/* Photos */}
      {person.photo_urls && person.photo_urls.length > 0 && (
        <div className="flex gap-2 overflow-x-auto">
          {person.photo_urls.map((url, i) => (
            <div key={i} className="relative w-40 h-40 rounded-xl overflow-hidden shrink-0 border border-slate-700">
              <Image src={url} alt={person.full_name} fill className="object-cover" />
            </div>
          ))}
        </div>
      )}

      {/* Header */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h1 className="text-xl font-bold text-white">{person.full_name}</h1>
          <PersonStatusBadge status={person.status} />
        </div>

        {person.age && (
          <p className="text-slate-400">{person.age} años · {person.gender}</p>
        )}

        {person.physical_description && (
          <p className="text-sm text-slate-300">{person.physical_description}</p>
        )}

        <div className="flex flex-col gap-1.5 text-sm text-slate-400">
          {person.last_seen_address && (
            <span className="flex items-center gap-2">
              <MapPin size={14} className="shrink-0" />
              Último avistamiento: {person.last_seen_address}
            </span>
          )}
          {person.last_seen_at && (
            <span className="flex items-center gap-2">
              <Clock size={14} />
              {formatDate(person.last_seen_at)}
            </span>
          )}
          <span className="flex items-center gap-2">
            <Eye size={14} />
            {person.view_count} personas han visto este reporte
          </span>
        </div>
      </div>

      {/* Medical */}
      {(person.medical_conditions || person.medications) && (
        <div className="bg-orange-900/30 border border-orange-800 rounded-xl p-4">
          <p className="text-sm font-semibold text-orange-300 mb-2 flex items-center gap-2">
            <AlertTriangle size={16} /> Información Médica Importante
          </p>
          {person.medical_conditions && (
            <p className="text-sm text-orange-200">Condiciones: {person.medical_conditions}</p>
          )}
          {person.medications && (
            <p className="text-sm text-orange-200">Medicamentos: {person.medications}</p>
          )}
        </div>
      )}

      {/* Contact */}
      {person.emergency_contact_name && (
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <p className="text-sm font-semibold text-slate-300 mb-2">📞 Contacto de Emergencia</p>
          <p className="text-sm text-white">{person.emergency_contact_name}</p>
          {person.emergency_contact_relation && (
            <p className="text-xs text-slate-400">{person.emergency_contact_relation}</p>
          )}
          {person.emergency_contact_phone && (
            <a
              href={`tel:${person.emergency_contact_phone}`}
              className="flex items-center gap-2 text-red-400 text-sm mt-2 hover:text-red-300"
            >
              <Phone size={14} /> {person.emergency_contact_phone}
            </a>
          )}
        </div>
      )}

      {/* Last seen reports */}
      {person.last_seen_reports && person.last_seen_reports.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold text-slate-300">👁️ Avistamientos Reportados</p>
          {person.last_seen_reports.map((report) => (
            <div key={report.id} className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-sm">
              <p className="text-slate-300">{report.notes}</p>
              <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                <MapPin size={10} /> {report.address} · {timeAgo(report.seen_at)}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="grid grid-cols-2 gap-3 pb-4">
        <Button variant="outline" onClick={handleShare}>
          <Share2 size={16} /> Compartir
        </Button>
        <Link href={`/desaparecidos/${id}/avistamiento`}>
          <Button className="w-full">Reportar Avistamiento</Button>
        </Link>
      </div>
    </div>
  )
}
