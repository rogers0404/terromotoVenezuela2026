import Link from 'next/link'
import { Search, UserCheck, ShieldCheck, Users, Map } from 'lucide-react'

const tabs = [
  { href: '/desaparecidos', icon: Search, label: 'Buscar' },
  { href: '/encontrados', icon: UserCheck, label: 'Encontrados' },
  { href: '/checkin', icon: ShieldCheck, label: 'Seguro' },
  { href: '/voluntarios', icon: Users, label: 'Voluntarios' },
  { href: '/mapa', icon: Map, label: 'Mapa' },
]

export function BottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-slate-900 border-t border-slate-800">
      <div className="flex">
        {tabs.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className="flex-1 flex flex-col items-center py-2 text-slate-500 hover:text-red-400 transition-colors"
          >
            <Icon size={20} />
            <span className="text-xs mt-0.5">{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}
