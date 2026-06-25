import { cn } from '@/lib/utils'

interface CardProps {
  className?: string
  children: React.ReactNode
  onClick?: () => void
}

export function Card({ className, children, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-slate-800 border border-slate-700 rounded-xl p-4',
        onClick && 'cursor-pointer hover:border-slate-500 transition-colors',
        className
      )}
    >
      {children}
    </div>
  )
}

export function StatCard({
  label,
  value,
  icon,
  color = 'text-white',
}: {
  label: string
  value: string | number
  icon: React.ReactNode
  color?: string
}) {
  return (
    <Card className="flex items-center gap-4">
      <div className="p-3 rounded-lg bg-slate-700">{icon}</div>
      <div>
        <p className="text-sm text-slate-400">{label}</p>
        <p className={cn('text-2xl font-bold', color)}>{value}</p>
      </div>
    </Card>
  )
}
