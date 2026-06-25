import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase-server'

export async function GET(req: NextRequest) {
  const supabase = await createSupabaseServerClient()
  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status') || 'desaparecido'
  const q = searchParams.get('q')
  const page = parseInt(searchParams.get('page') || '1')
  const limit = 20

  let query = supabase
    .from('missing_persons')
    .select('*')
    .eq('status', status)
    .order('created_at', { ascending: false })
    .range((page - 1) * limit, page * limit - 1)

  if (q) {
    query = query.or(`full_name.ilike.%${q}%,last_seen_address.ilike.%${q}%,physical_description.ilike.%${q}%`)
  }

  const { data, error, count } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data, count })
}

export async function POST(req: NextRequest) {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  const body = await req.json()
  const { data, error } = await supabase
    .from('missing_persons')
    .insert({ ...body, reported_by: user.id })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  // Log audit
  await supabase.from('audit_logs').insert({
    user_id: user.id,
    action: 'INSERT',
    table_name: 'missing_persons',
    record_id: data.id,
    new_data: body,
  })

  return NextResponse.json(data, { status: 201 })
}
