'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { supabase } from '@/lib/supabase'
import { Input, Select, Textarea } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { CheckinStatusBadge } from '@/components/ui/Badge'
import { getCurrentPosition } from '@/lib/utils'
import { CHECKIN_STATUS_LABELS } from '@/types'
import type { CheckinStatus } from '@/types'
import { CheckCircle } from 'lucide-react'

const schema = z.object({
  full_name: z.string().min(2, 'Nombre requerido'),
  status: z.enum(['seguro', 'herido', 'necesita_asistencia', 'atrapado', 'evacuado'] as const),
  phone: z.string().optional(),
  message: z.string().optional(),
  is_self_report: z.boolean().default(true).optional(),
})

type FormData = z.infer<typeof schema>

export function CheckinForm() {
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [checkedIn, setCheckedIn] = useState<{ name: string; status: CheckinStatus } | null>(null)

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { status: 'seguro', is_self_report: true },
  })

  const status = watch('status') as CheckinStatus

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      let location = null
      try {
        const pos = await getCurrentPosition()
        location = `POINT(${pos.coords.longitude} ${pos.coords.latitude})`
      } catch {}

      const { error } = await supabase.from('safe_checkins').insert({
        ...data,
        user_id: user?.id,
        reported_by: user?.id,
        location,
      })
      if (error) throw error
      setCheckedIn({ name: data.full_name, status: data.status })
      setSuccess(true)
    } catch {}
    setLoading(false)
  }

  if (success && checkedIn) {
    return (
      <div className="text-center space-y-4 py-8">
        <div className="flex justify-center">
          <CheckCircle size={64} className="text-green-400" />
        </div>
        <h2 className="text-xl font-bold text-white">¡Registro exitoso!</h2>
        <p className="text-slate-400">
          <strong className="text-white">{checkedIn.name}</strong> ha sido registrado como:
        </p>
        <CheckinStatusBadge status={checkedIn.status} />
        <p className="text-sm text-slate-500">
          Tu familia puede encontrarte buscando tu nombre en la plataforma.
        </p>
        <Button onClick={() => setSuccess(false)} variant="outline">
          Registrar otra persona
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="flex gap-2">
        {(['seguro', 'herido', 'necesita_asistencia', 'atrapado', 'evacuado'] as CheckinStatus[]).map((s) => (
          <label
            key={s}
            className={`flex-1 flex flex-col items-center gap-1 p-2 rounded-lg border cursor-pointer transition-colors text-xs text-center ${
              status === s
                ? 'border-red-500 bg-red-900/30'
                : 'border-slate-700 bg-slate-800 hover:border-slate-600'
            }`}
          >
            <input type="radio" value={s} {...register('status')} className="hidden" />
            <span className="text-lg">
              {s === 'seguro' ? '✅' : s === 'herido' ? '🟡' : s === 'necesita_asistencia' ? '🔴' : s === 'atrapado' ? '🆘' : '🚌'}
            </span>
            <span className="text-slate-300 leading-tight">{CHECKIN_STATUS_LABELS[s]}</span>
          </label>
        ))}
      </div>

      <Input
        label="Nombre completo *"
        placeholder="Tu nombre completo"
        error={errors.full_name?.message}
        {...register('full_name')}
      />

      <Input
        label="Teléfono (opcional)"
        type="tel"
        placeholder="+58 412 000 0000"
        {...register('phone')}
      />

      <Textarea
        label="Mensaje para tu familia"
        placeholder="Estoy bien, me encuentro en..."
        {...register('message')}
      />

      <div className="flex items-center gap-2">
        <input type="checkbox" id="self" {...register('is_self_report')} className="rounded" />
        <label htmlFor="self" className="text-sm text-slate-300">
          Estoy reportando a otra persona (no a mí mismo)
        </label>
      </div>

      <Button type="submit" loading={loading} size="lg" className="w-full">
        Confirmar Estado
      </Button>
    </form>
  )
}
