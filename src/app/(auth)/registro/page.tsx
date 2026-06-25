'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export default function RegistroPage() {
  const router = useRouter()
  const [form, setForm] = useState({ full_name: '', email: '', password: '', phone: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error: err } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { full_name: form.full_name, phone: form.phone } },
    })
    if (err) setError(err.message)
    else router.push('/')
    setLoading(false)
  }

  return (
    <div className="max-w-sm mx-auto space-y-6 py-8">
      <div className="text-center">
        <div className="text-4xl mb-2">🇻🇪</div>
        <h1 className="text-xl font-bold text-white">Crear Cuenta</h1>
        <p className="text-sm text-slate-400 mt-1">Para reportar y coordinar</p>
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
        <Input
          label="Nombre completo"
          placeholder="Tu nombre completo"
          value={form.full_name}
          onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))}
        />
        <Input
          label="Correo electrónico"
          type="email"
          placeholder="tu@correo.com"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
        />
        <Input
          label="Teléfono (opcional)"
          type="tel"
          placeholder="+58 412 000 0000"
          value={form.phone}
          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
        />
        <Input
          label="Contraseña"
          type="password"
          placeholder="Mínimo 8 caracteres"
          value={form.password}
          onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
        />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <Button type="submit" loading={loading} size="lg" className="w-full">
          Crear Cuenta
        </Button>
      </form>

      <p className="text-center text-sm text-slate-500">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="text-red-400 hover:text-red-300">
          Inicia sesión
        </Link>
      </p>
    </div>
  )
}
