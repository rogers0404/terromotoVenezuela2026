'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { supabase } from '@/lib/supabase'
import { Input, Textarea } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { ImageUpload } from '@/components/ui/ImageUpload'
import { uploadMultipleImages } from '@/lib/storage'
import { getCurrentPosition } from '@/lib/utils'
import { ArrowLeft, CheckCircle } from 'lucide-react'

interface FormData {
  seen_at: string
  address: string
  notes: string
}

export default function AvistamientoPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [files, setFiles] = useState<File[]>([])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const { register, handleSubmit } = useForm<FormData>({
    defaultValues: { seen_at: new Date().toISOString().slice(0, 16) },
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      let photo_urls: string[] = []
      if (files.length) photo_urls = await uploadMultipleImages(files, 'photos', 'sightings')
      let location = null
      try {
        const pos = await getCurrentPosition()
        location = `POINT(${pos.coords.longitude} ${pos.coords.latitude})`
      } catch {}

      await supabase.from('last_seen_reports').insert({
        missing_person_id: id,
        reported_by: user?.id,
        seen_at: data.seen_at,
        address: data.address,
        notes: data.notes,
        photo_urls,
        location,
      })
      setSuccess(true)
    } catch {}
    setLoading(false)
  }

  if (success) {
    return (
      <div className="text-center space-y-4 py-12 max-w-sm mx-auto">
        <CheckCircle size={64} className="text-green-400 mx-auto" />
        <h2 className="text-xl font-bold text-white">¡Avistamiento registrado!</h2>
        <p className="text-slate-400 text-sm">Gracias. Tu reporte ayudará a la familia a encontrar a su ser querido.</p>
        <Button onClick={() => router.back()} variant="outline">Volver al perfil</Button>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={() => router.back()} className="text-slate-400 hover:text-white">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold text-white">Reportar Avistamiento</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <ImageUpload onFilesSelected={setFiles} maxFiles={2} />
        <Input label="Fecha y hora del avistamiento" type="datetime-local" {...register('seen_at')} />
        <Input label="Lugar donde lo/la vio *" placeholder="Dirección, barrio, refugio..." {...register('address')} />
        <Textarea label="Descripción del avistamiento" placeholder="Estado de la persona, con quién estaba, hacia dónde iba..." {...register('notes')} />
        <Button type="submit" loading={loading} className="w-full">Enviar Avistamiento</Button>
      </form>
    </div>
  )
}
