'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error: err } = await supabase.auth.signInWithPassword({ email, password })
    if (err) setError('Correo o contraseña incorrectos')
    else router.push('/')
    setLoading(false)
  }

  return (
    <div className="max-w-sm mx-auto space-y-6 py-8">
      <div className="text-center">
        <div className="text-4xl mb-2">🇻🇪</div>
        <h1 className="text-xl font-bold text-white">Iniciar Sesión</h1>
        <p className="text-sm text-slate-400 mt-1">Encuéntrame Venezuela</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <Input
          label="Correo electrónico"
          type="email"
          placeholder="tu@correo.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />
        <Input
          label="Contraseña"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <Button type="submit" loading={loading} size="lg" className="w-full">
          Entrar
        </Button>
      </form>

      <div className="text-center">
        <p className="text-sm text-slate-500">
          ¿No tienes cuenta?{' '}
          <Link href="/registro" className="text-red-400 hover:text-red-300">
            Regístrate aquí
          </Link>
        </p>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-xs text-slate-400 text-center">
        Puedes usar la plataforma sin cuenta para buscar personas y ver el mapa.
        Solo necesitas cuenta para reportar.
      </div>
    </div>
  )
}
