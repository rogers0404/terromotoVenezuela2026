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

const schema = z.object({
  full_name: z.string().min(2, 'Nombre requerido'),
  age: z.coerce.number().min(0).max(120).optional(),
  gender: z.string().optional(),
  physical_description: z.string().optional(),
  last_seen_address: z.string().optional(),
  last_seen_at: z.string().optional(),
  medical_conditions: z.string().optional(),
  medications: z.string().optional(),
  emergency_contact_name: z.string().optional(),
  emergency_contact_phone: z.string().optional(),
  emergency_contact_relation: z.string().optional(),
  notes: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export function MissingPersonForm() {
  const router = useRouter()
  const [files, setFiles] = useState<File[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    setError('')
    try {
      const { data: { user } } = await supabase.auth.getUser()

      let photo_urls: string[] = []
      if (files.length > 0) {
        photo_urls = await uploadMultipleImages(files, 'photos', 'missing')
      }

      let location = null
      try {
        const pos = await getCurrentPosition()
        location = `POINT(${pos.coords.longitude} ${pos.coords.latitude})`
      } catch {}

      const { data: record, error: err } = await supabase
        .from('missing_persons')
        .insert({
          ...data,
          photo_urls,
          reported_by: user?.id,
          last_seen_location: location,
        })
        .select()
        .single()

      if (err) throw err
      router.push(`/desaparecidos/${record.id}`)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Error al registrar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="bg-red-900/30 border border-red-800 rounded-lg p-3 text-sm text-red-300">
        ⚠️ Complete los datos disponibles. Cuanta más información, mayores posibilidades de encontrar a su ser querido.
      </div>

      <ImageUpload onFilesSelected={setFiles} maxFiles={3} />

      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Nombre completo *"
          placeholder="Nombre y apellidos"
          error={errors.full_name?.message}
          className="col-span-2"
          {...register('full_name')}
        />
        <Input
          label="Edad"
          type="number"
          placeholder="Años"
          {...register('age')}
        />
        <Select
          label="Género"
          options={[
            { value: '', label: 'Seleccionar' },
            { value: 'Masculino', label: 'Masculino' },
            { value: 'Femenino', label: 'Femenino' },
            { value: 'Otro', label: 'Otro' },
          ]}
          {...register('gender')}
        />
      </div>

      <Textarea
        label="Descripción física"
        placeholder="Estatura, color de cabello, ropa que vestía, señas particulares..."
        {...register('physical_description')}
      />

      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Última ubicación conocida"
          placeholder="Dirección, barrio, municipio"
          className="col-span-2"
          {...register('last_seen_address')}
        />
        <Input
          label="Fecha/hora última vez visto"
          type="datetime-local"
          className="col-span-2"
          {...register('last_seen_at')}
        />
      </div>

      <div className="border-t border-slate-700 pt-4 space-y-3">
        <h3 className="text-sm font-semibold text-slate-300">⚕️ Información Médica</h3>
        <Textarea
          label="Condiciones médicas"
          placeholder="Enfermedades crónicas, alergias..."
          {...register('medical_conditions')}
        />
        <Input
          label="Medicamentos"
          placeholder="Medicamentos que toma regularmente"
          {...register('medications')}
        />
      </div>

      <div className="border-t border-slate-700 pt-4 space-y-3">
        <h3 className="text-sm font-semibold text-slate-300">📞 Contacto de Emergencia</h3>
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Nombre"
            placeholder="Nombre del contacto"
            {...register('emergency_contact_name')}
          />
          <Input
            label="Parentesco"
            placeholder="Madre, padre, hijo..."
            {...register('emergency_contact_relation')}
          />
          <Input
            label="Teléfono"
            type="tel"
            placeholder="+58 412 000 0000"
            className="col-span-2"
            {...register('emergency_contact_phone')}
          />
        </div>
      </div>

      <Textarea
        label="Notas adicionales"
        placeholder="Cualquier información relevante..."
        {...register('notes')}
      />

      {error && <p className="text-sm text-red-400 bg-red-900/30 rounded p-3">{error}</p>}

      <Button type="submit" loading={loading} size="lg" className="w-full">
        Registrar Persona Desaparecida
      </Button>
    </form>
  )
}
