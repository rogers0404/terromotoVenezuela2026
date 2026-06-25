import { NextRequest, NextResponse } from 'next/server'
import { naturalLanguageSearch } from '@/lib/ai'
import { createSupabaseServerClient } from '@/lib/supabase-server'

export async function POST(req: NextRequest) {
  const { query } = await req.json()
  if (!query) return NextResponse.json({ error: 'Query requerida' }, { status: 400 })

  const extracted = await naturalLanguageSearch(query)
  const supabase = await createSupabaseServerClient()

  let dbQuery = supabase
    .from('missing_persons')
    .select('*')
    .eq('status', 'desaparecido')
    .order('created_at', { ascending: false })
    .limit(20)

  if (extracted.name) {
    dbQuery = dbQuery.ilike('full_name', `%${extracted.name}%`)
  } else if (extracted.location) {
    dbQuery = dbQuery.ilike('last_seen_address', `%${extracted.location}%`)
  }

  const { data } = await dbQuery
  return NextResponse.json({ extracted, results: data || [] })
}
