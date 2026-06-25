import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Search, UserCheck, ShieldCheck, Users, Map, AlertTriangle } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="space-y-6 max-w-lg mx-auto">
      {/* Hero */}
      <div className="text-center py-6 space-y-2">
        <div className="text-6xl">🇻🇪</div>
        <h1 className="text-2xl font-black text-white">Encuéntrame Venezuela</h1>
        <p className="text-slate-400 text-sm">
          Plataforma de emergencia humanitaria · Terremoto 24 Jun 2026
        </p>
      </div>

      {/* Emergency alert */}
      <div className="bg-red-900/40 border border-red-700 rounded-xl p-4 flex gap-3">
        <AlertTriangle className="text-red-400 shrink-0 mt-0.5" size={20} />
        <div>
          <p className="font-semibold text-red-300">Emergencia Activa</p>
          <p className="text-sm text-red-400 mt-0.5">
            Sismo de magnitud 7.2 afectó estados Sucre, Nueva Esparta y Anzoátegui.
            Esta plataforma está activa para ayudarte a encontrar a tus seres queridos.
          </p>
        </div>
      </div>

      {/* Primary actions */}
      <div className="grid grid-cols-2 gap-3">
        <Link href="/desaparecidos/nuevo" className="col-span-2">
          <Button size="lg" className="w-full gap-3 text-base">
            <Search size={20} />
            Reportar Persona Desaparecida
          </Button>
        </Link>
        <Link href="/checkin">
          <Button variant="secondary" size="lg" className="w-full gap-2">
            <ShieldCheck size={18} />
            Estoy Seguro/a
          </Button>
        </Link>
        <Link href="/encontrados/nuevo">
          <Button variant="outline" size="lg" className="w-full gap-2">
            <UserCheck size={18} />
            Encontré a Alguien
          </Button>
        </Link>
      </div>

      {/* Secondary links */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { href: '/desaparecidos', icon: Search, label: 'Buscar Personas' },
          { href: '/voluntarios', icon: Users, label: 'Ser Voluntario' },
          { href: '/mapa', icon: Map, label: 'Ver Mapa' },
        ].map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className="flex flex-col items-center gap-2 p-4 bg-slate-800 border border-slate-700 rounded-xl hover:border-slate-500 transition-colors"
          >
            <Icon size={24} className="text-slate-400" />
            <span className="text-xs text-slate-400 text-center">{label}</span>
          </Link>
        ))}
      </div>

      {/* Info */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 space-y-2">
        <p className="text-sm font-semibold text-slate-300">📱 Funciona sin internet</p>
        <p className="text-xs text-slate-500">
          Esta aplicación guarda datos localmente y sincroniza cuando recuperes la señal.
          Instálala en tu teléfono para acceso rápido sin conexión.
        </p>
      </div>

      {/* Emergency numbers */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
        <p className="text-sm font-semibold text-slate-300 mb-2">📞 Números de Emergencia</p>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div><span className="text-slate-500">Protección Civil:</span> <a href="tel:911" className="text-red-400 font-mono">911</a></div>
          <div><span className="text-slate-500">Bomberos:</span> <a href="tel:171" className="text-red-400 font-mono">171</a></div>
          <div><span className="text-slate-500">Policía:</span> <a href="tel:171" className="text-red-400 font-mono">171</a></div>
          <div><span className="text-slate-500">Cruz Roja:</span> <a href="tel:+582125616026" className="text-red-400 font-mono">+58 212</a></div>
        </div>
      </div>
    </div>
  )
}
