'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { uploadMultipleImages } from '@/lib/storage'
import { Input, Textarea, Select } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { ImageUpload } from '@/components/ui/ImageUpload'
import { getCurrentPosition } from '@/lib/utils'
import type { CheckinStatus } from '@/types'
import { CHECKIN_STATUS_LABELS } from '@/types'

const schema = z.object({
  approximate_name: z.string().optional(),
  approximate_age: z.coerce.number().min(0).max(120).optional(),
  gender: z.string().optional(),
  physical_description: z.string().min(10, 'Describa a la persona encontrada'),
  current_address: z.string().min(3, 'Ubicación actual requerida'),
  shelter_name: z.string().optional(),
  health_status: z.enum(['seguro', 'herido', 'necesita_asistencia', 'atrapado', 'evacuado'] as const),
  medical_notes: z.string().optional(),
  is_conscious: z.boolean().optional(),
  notes: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export function FoundPersonForm() {
  const router = useRouter()
  const [files, setFiles] = useState<File[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { health_status: 'seguro', is_conscious: true },
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    setError('')
    try {
      const { data: { user } } = await supabase.auth.getUser()
      let photo_urls: string[] = []
      if (files.length > 0) {
        photo_urls = await uploadMultipleImages(files, 'photos', 'found')
      }
      let location = null
      try {
        const pos = await getCurrentPosition()
        location = `POINT(${pos.coords.longitude} ${pos.coords.latitude})`
      } catch {}

      const { error: err } = await supabase.from('found_persons').insert({
        ...data,
        photo_urls,
        reported_by: user?.id,
        current_location: location,
      })
      if (err) throw err
      router.push('/encontrados?success=1')
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Error al registrar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="bg-blue-900/30 border border-blue-800 rounded-lg p-3 text-sm text-blue-300">
        📍 Reporte a una persona encontrada para ayudarla a reunirse con su familia.
      </div>

      <ImageUpload onFilesSelected={setFiles} maxFiles={3} />

      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Nombre (si se conoce)"
          placeholder="Nombre aproximado"
          className="col-span-2"
          {...register('approximate_name')}
        />
        <Input label="Edad aproximada" type="number" {...register('approximate_age')} />
        <Select
          label="Género"
          options={[
            { value: '', label: 'Seleccionar' },
            { value: 'Masculino', label: 'Masculino' },
            { value: 'Femenino', label: 'Femenino' },
            { value: 'Desconocido', label: 'Desconocido' },
          ]}
          {...register('gender')}
        />
      </div>

      <Textarea
        label="Descripción física *"
        placeholder="Características físicas, ropa, señas particulares..."
        error={errors.physical_description?.message}
        {...register('physical_description')}
      />

      <Input
        label="Ubicación actual *"
        placeholder="Refugio, hospital, dirección exacta..."
        error={errors.current_address?.message}
        {...register('current_address')}
      />

      <Input
        label="Nombre del refugio/hospital"
        placeholder="Nombre del lugar donde se encuentra"
        {...register('shelter_name')}
      />

      <Select
        label="Estado de salud"
        options={Object.entries(CHECKIN_STATUS_LABELS).map(([v, l]) => ({ value: v, label: l }))}
        {...register('health_status')}
      />

      <Textarea
        label="Notas médicas"
        placeholder="Estado de salud, heridas, necesidades urgentes..."
        {...register('medical_notes')}
      />

      <div className="flex items-center gap-2">
        <input type="checkbox" id="conscious" {...register('is_conscious')} className="rounded" />
        <label htmlFor="conscious" className="text-sm text-slate-300">La persona está consciente</label>
      </div>

      {error && <p className="text-sm text-red-400 bg-red-900/30 rounded p-3">{error}</p>}

      <Button type="submit" loading={loading} size="lg" className="w-full" variant="secondary">
        Reportar Persona Encontrada
      </Button>
    </form>
  )
}
