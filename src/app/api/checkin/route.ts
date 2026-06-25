import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase-server'

export async function POST(req: NextRequest) {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  const body = await req.json()

  const { data, error } = await supabase
    .from('safe_checkins')
    .insert({ ...body, reported_by: user?.id, user_id: user?.id })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data, { status: 201 })
}

export async function GET(req: NextRequest) {
  const supabase = await createSupabaseServerClient()
  const { searchParams } = new URL(req.url)
  const name = searchParams.get('name')

  let query = supabase
    .from('safe_checkins')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50)

  if (name) query = query.ilike('full_name', `%${name}%`)

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data })
}
