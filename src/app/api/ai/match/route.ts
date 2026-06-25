import { NextRequest, NextResponse } from 'next/server'
import { matchPersons } from '@/lib/ai'
import { createSupabaseServerClient } from '@/lib/supabase-server'

export async function POST(_: NextRequest) {
  const supabase = await createSupabaseServerClient()

  const [{ data: missing }, { data: found }] = await Promise.all([
    supabase.from('missing_persons').select('*').eq('status', 'desaparecido').is('matched_found_person_id', null).limit(30),
    supabase.from('found_persons').select('*').eq('is_reunited', false).is('matched_missing_person_id', null).limit(30),
  ])

  if (!missing?.length || !found?.length) {
    return NextResponse.json({ message: 'No hay registros para comparar', matches: [] })
  }

  const matches = await matchPersons(missing, found)

  // Persist high-confidence matches
  for (const match of matches) {
    if (match.confidence >= 0.7) {
      await Promise.all([
        supabase.from('missing_persons').update({
          matched_found_person_id: match.found_person_id,
          match_confidence: match.confidence,
        }).eq('id', match.missing_person_id),
        supabase.from('found_persons').update({
          matched_missing_person_id: match.missing_person_id,
          match_confidence: match.confidence,
        }).eq('id', match.found_person_id),
      ])
    }
  }

  return NextResponse.json({ matches })
}
