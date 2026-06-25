'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { supabase } from '@/lib/supabase'
import { Input, Textarea } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { VOLUNTEER_SKILLS } from '@/types'
import type { VolunteerSkill } from '@/types'
import { CheckCircle } from 'lucide-react'

const schema = z.object({
  skills: z.array(z.string()).min(1, 'Selecciona al menos una habilidad'),
  transport: z.string().optional(),
  notes: z.string().optional(),
  current_address: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export function VolunteerForm() {
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedSkills, setSelectedSkills] = useState<VolunteerSkill[]>([])

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { skills: [] },
  })

  const toggleSkill = (skill: VolunteerSkill) => {
    const next = selectedSkills.includes(skill)
      ? selectedSkills.filter((s) => s !== skill)
      : [...selectedSkills, skill]
    setSelectedSkills(next)
    setValue('skills', next)
  }

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    setError('')
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Debes iniciar sesión para registrarte como voluntario')

      const { error: err } = await supabase.from('volunteer_profiles').upsert({
        id: user.id,
        skills: data.skills,
        transport: data.transport,
        notes: data.notes,
        current_address: data.current_address,
        status: 'disponible',
        updated_at: new Date().toISOString(),
      })
      if (err) throw err

      // Update profile role
      await supabase.from('profiles').update({ role: 'voluntario' }).eq('id', user.id)
      setSuccess(true)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Error al registrar')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="text-center space-y-4 py-8">
        <CheckCircle size={64} className="text-green-400 mx-auto" />
        <h2 className="text-xl font-bold text-white">¡Gracias por tu apoyo!</h2>
        <p className="text-slate-400">Estás registrado como voluntario. Recibirás asignaciones según tu disponibilidad y habilidades.</p>
        <Button onClick={() => setSuccess(false)} variant="outline">Ver mis asignaciones</Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <p className="text-sm font-medium text-slate-300">Habilidades *</p>
        <div className="grid grid-cols-2 gap-2">
          {VOLUNTEER_SKILLS.map((skill) => (
            <button
              key={skill}
              type="button"
              onClick={() => toggleSkill(skill)}
              className={`px-3 py-2 rounded-lg text-sm text-left transition-colors ${
                selectedSkills.includes(skill)
                  ? 'bg-red-600 text-white border border-red-500'
                  : 'bg-slate-800 text-slate-300 border border-slate-700 hover:border-slate-500'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
        {errors.skills && <p className="text-xs text-red-400">{errors.skills.message}</p>}
      </div>

      <Input
        label="Ubicación actual"
        placeholder="¿Dónde te encuentras ahora?"
        {...register('current_address')}
      />

      <Input
        label="Transporte disponible"
        placeholder="Vehículo propio, moto, ninguno..."
        {...register('transport')}
      />

      <Textarea
        label="Notas adicionales"
        placeholder="Experiencia, disponibilidad de horario..."
        {...register('notes')}
      />

      {error && <p className="text-sm text-red-400 bg-red-900/30 rounded p-3">{error}</p>}

      <Button type="submit" loading={loading} size="lg" className="w-full">
        Registrarme como Voluntario
      </Button>
    </form>
  )
}
