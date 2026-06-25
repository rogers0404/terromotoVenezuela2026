'use client'

import Image from 'next/image'
import Link from 'next/link'
import type { MissingPerson } from '@/types'
import { PersonStatusBadge } from '@/components/ui/Badge'
import { timeAgo } from '@/lib/utils'
import { MapPin, Clock, Eye } from 'lucide-react'

interface MissingPersonCardProps {
  person: MissingPerson
}

export function MissingPersonCard({ person }: MissingPersonCardProps) {
  const photo = person.photo_urls?.[0]

  return (
    <Link href={`/desaparecidos/${person.id}`}>
      <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:border-red-700 transition-colors">
        <div className="flex gap-3 p-3">
          <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-slate-700 shrink-0">
            {photo ? (
              <Image src={photo} alt={person.full_name} fill className="object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-3xl">👤</div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-white truncate">{person.full_name}</h3>
              <PersonStatusBadge status={person.status} />
            </div>
            {person.age && (
              <p className="text-sm text-slate-400">{person.age} años · {person.gender}</p>
            )}
            {person.last_seen_address && (
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                <MapPin size={11} /> {person.last_seen_address}
              </p>
            )}
            <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-600">
              <span className="flex items-center gap-1">
                <Clock size={10} /> {timeAgo(person.missing_since)}
              </span>
              <span className="flex items-center gap-1">
                <Eye size={10} /> {person.view_count}
              </span>
            </div>
          </div>
        </div>
        {person.medical_conditions && (
          <div className="px-3 pb-2">
            <p className="text-xs text-orange-400 bg-orange-900/30 rounded px-2 py-1">
              ⚕️ {person.medical_conditions}
            </p>
          </div>
        )}
      </div>
    </Link>
  )
}
