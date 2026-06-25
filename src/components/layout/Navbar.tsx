'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  Search,
  UserCheck,
  ShieldCheck,
  Users,
  Map,
  LayoutDashboard,
  Menu,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { useAppStore } from '@/store'

const navItems = [
  { href: '/desaparecidos', icon: Search, label: 'Desaparecidos' },
  { href: '/encontrados', icon: UserCheck, label: 'Encontrados' },
  { href: '/checkin', icon: ShieldCheck, label: 'Estoy Seguro' },
  { href: '/voluntarios', icon: Users, label: 'Voluntarios' },
  { href: '/mapa', icon: Map, label: 'Mapa' },
]

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const { profile } = useAppStore()

  return (
    <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-red-500 font-black text-lg">🇻🇪</span>
          <span className="font-bold text-white text-sm leading-tight">
            Encuéntrame<br />
            <span className="text-red-400 font-normal text-xs">Venezuela</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors',
                pathname.startsWith(href)
                  ? 'bg-red-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              )}
            >
              <Icon size={15} />
              {label}
            </Link>
          ))}
          {profile && ['coordinador', 'administrador'].includes(profile.role) && (
            <Link
              href="/coordinador"
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors',
                pathname.startsWith('/coordinador')
                  ? 'bg-red-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              )}
            >
              <LayoutDashboard size={15} />
              Dashboard
            </Link>
          )}
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-slate-400 p-2"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 px-4 py-2">
          {navItems.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-colors',
                pathname.startsWith(href)
                  ? 'bg-red-600 text-white'
                  : 'text-slate-400 hover:text-white'
              )}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
