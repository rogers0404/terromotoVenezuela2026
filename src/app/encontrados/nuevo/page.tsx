import { FoundPersonForm } from '@/components/found/FoundPersonForm'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NuevoEncontradoPage() {
  return (
    <div className="max-w-lg mx-auto space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/encontrados" className="text-slate-400 hover:text-white">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-xl font-bold text-white">Reportar Persona Encontrada</h1>
      </div>
      <FoundPersonForm />
    </div>
  )
}
