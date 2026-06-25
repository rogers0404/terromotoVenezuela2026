import { CheckinForm } from '@/components/checkin/CheckinForm'

export default function CheckinPage() {
  return (
    <div className="max-w-lg mx-auto space-y-4">
      <div>
        <h1 className="text-xl font-bold text-white">Confirmar Estado</h1>
        <p className="text-sm text-slate-400 mt-1">
          Informa a tu familia y a los equipos de rescate que estás bien.
        </p>
      </div>
      <CheckinForm />
    </div>
  )
}
