import { cn } from '@/lib/utils'
import type { PersonStatus, CheckinStatus } from '@/types'
import { PERSON_STATUS_LABELS, CHECKIN_STATUS_LABELS } from '@/types'

interface BadgeProps {
  className?: string
  children: React.ReactNode
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info'
}

export function Badge({ className, children, variant = 'default' }: BadgeProps) {
  const variants = {
    default: 'bg-slate-700 text-slate-300',
    success: 'bg-green-900/50 text-green-400 border border-green-800',
    warning: 'bg-yellow-900/50 text-yellow-400 border border-yellow-800',
    danger: 'bg-red-900/50 text-red-400 border border-red-800',
    info: 'bg-blue-900/50 text-blue-400 border border-blue-800',
  }
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium', variants[variant], className)}>
      {children}
    </span>
  )
}

export function PersonStatusBadge({ status }: { status: PersonStatus }) {
  const variants: Record<PersonStatus, BadgeProps['variant']> = {
    desaparecido: 'danger',
    encontrado: 'warning',
    reunificado: 'success',
    fallecido: 'default',
  }
  return <Badge variant={variants[status]}>{PERSON_STATUS_LABELS[status]}</Badge>
}

export function CheckinStatusBadge({ status }: { status: CheckinStatus }) {
  const variants: Record<CheckinStatus, BadgeProps['variant']> = {
    seguro: 'success',
    herido: 'warning',
    necesita_asistencia: 'warning',
    atrapado: 'danger',
    evacuado: 'info',
  }
  return <Badge variant={variants[status]}>{CHECKIN_STATUS_LABELS[status]}</Badge>
}
