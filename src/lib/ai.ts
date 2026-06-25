import OpenAI from 'openai'
import type { MissingPerson, FoundPerson, AIMatchResult } from '@/types'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

export async function matchPersons(
  missing: MissingPerson[],
  found: FoundPerson[]
): Promise<AIMatchResult[]> {
  if (!missing.length || !found.length) return []

  const prompt = `Eres un sistema de IA para una plataforma de emergencia en Venezuela tras un terremoto.
Analiza las personas desaparecidas y encontradas, y determina posibles coincidencias.

PERSONAS DESAPARECIDAS:
${missing.map((p, i) => `[${i}] ID:${p.id} Nombre:${p.full_name} Edad:${p.age} Descripción:${p.physical_description || 'N/A'} Última ubicación:${p.last_seen_address || 'N/A'}`).join('\n')}

PERSONAS ENCONTRADAS:
${found.map((p, i) => `[${i}] ID:${p.id} Nombre aprox:${p.approximate_name || 'desconocido'} Edad aprox:${p.approximate_age} Descripción:${p.physical_description} Ubicación:${p.current_address}`).join('\n')}

Responde en JSON con este formato exacto:
{"matches": [{"missing_id": "uuid", "found_id": "uuid", "confidence": 0.0-1.0, "reasoning": "explicación en español"}]}`

  const res = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
    temperature: 0.1,
  })

  const data = JSON.parse(res.choices[0].message.content || '{"matches":[]}')
  return (data.matches || []).map((m: { missing_id: string; found_id: string; confidence: number; reasoning: string }) => ({
    missing_person_id: m.missing_id,
    found_person_id: m.found_id,
    confidence: m.confidence,
    reasoning: m.reasoning,
  }))
}

export async function naturalLanguageSearch(query: string): Promise<{
  name?: string
  age?: number
  location?: string
  description?: string
  timeframe?: string
}> {
  const prompt = `Extrae información de búsqueda de esta consulta en español sobre una persona desaparecida en el terremoto de Venezuela.
  
Consulta: "${query}"

Responde en JSON: {"name": "nombre si se menciona", "age": número o null, "location": "lugar mencionado", "description": "características físicas", "timeframe": "cuándo fue visto"}`

  const res = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
    temperature: 0,
  })

  return JSON.parse(res.choices[0].message.content || '{}')
}

export async function detectDuplicates(
  newPerson: Partial<MissingPerson>,
  existing: MissingPerson[]
): Promise<{ is_duplicate: boolean; duplicate_of?: string; confidence: number }> {
  if (!existing.length) return { is_duplicate: false, confidence: 0 }

  const prompt = `¿Es esta persona un duplicado de alguna de las existentes?

NUEVA: ${JSON.stringify({ name: newPerson.full_name, age: newPerson.age, description: newPerson.physical_description, location: newPerson.last_seen_address })}

EXISTENTES: ${existing.slice(0, 10).map(p => `ID:${p.id} ${p.full_name} edad:${p.age} ${p.physical_description}`).join(' | ')}

JSON: {"is_duplicate": boolean, "duplicate_of": "uuid o null", "confidence": 0.0-1.0}`

  const res = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
    temperature: 0,
  })

  return JSON.parse(res.choices[0].message.content || '{"is_duplicate":false,"confidence":0}')
}

export async function prioritizeCase(person: MissingPerson): Promise<number> {
  let score = 0
  if (person.medical_conditions) score += 30
  if (person.medications) score += 20
  const age = person.age || 0
  if (age < 12 || age > 70) score += 25
  return Math.min(score, 100)
}
