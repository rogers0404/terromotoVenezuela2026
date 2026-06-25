import { CoordinatorDashboard } from '@/components/dashboard/CoordinatorDashboard'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'

export default async function CoordinadorPage() {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (!profile || !['coordinador', 'administrador'].includes(profile.role)) {
    redirect('/')
  }

  return (
    <div className="max-w-3xl mx-auto">
      <CoordinatorDashboard />
    </div>
  )
}
