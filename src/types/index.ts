export type UserRole = 'ciudadano' | 'voluntario' | 'coordinador' | 'administrador'
export type PersonStatus = 'desaparecido' | 'encontrado' | 'reunificado' | 'fallecido'
export type CheckinStatus = 'seguro' | 'herido' | 'necesita_asistencia' | 'atrapado' | 'evacuado'
export type VolunteerStatus = 'disponible' | 'asignado' | 'inactivo'
export type MissionStatus = 'pendiente' | 'aceptada' | 'en_progreso' | 'completada' | 'rechazada'
export type LocationType = 'refugio' | 'hospital' | 'punto_medico' | 'distribucion_alimentos' | 'incidente'

export type VolunteerSkill =
  | 'Medicina'
  | 'Primeros Auxilios'
  | 'Búsqueda y Rescate'
  | 'Transporte'
  | 'Logística'
  | 'Distribución de Alimentos'
  | 'Traducción'
  | 'Apoyo Comunitario'

export interface Profile {
  id: string
  full_name: string
  phone?: string
  cedula?: string
  role: UserRole
  avatar_url?: string
  city?: string
  state?: string
  is_verified: boolean
  created_at: string
}

export interface MissingPerson {
  id: string
  reported_by?: string
  full_name: string
  age?: number
  gender?: string
  photo_urls?: string[]
  physical_description?: string
  last_seen_address?: string
  last_seen_at?: string
  missing_since: string
  status: PersonStatus
  medical_conditions?: string
  medications?: string
  emergency_contact_name?: string
  emergency_contact_phone?: string
  emergency_contact_relation?: string
  notes?: string
  matched_found_person_id?: string
  match_confidence?: number
  view_count: number
  created_at: string
  updated_at: string
}

export interface FoundPerson {
  id: string
  reported_by?: string
  approximate_name?: string
  approximate_age?: number
  gender?: string
  photo_urls?: string[]
  physical_description: string
  current_address: string
  shelter_name?: string
  health_status: CheckinStatus
  medical_notes?: string
  is_conscious: boolean
  is_reunited: boolean
  reunited_at?: string
  matched_missing_person_id?: string
  match_confidence?: number
  notes?: string
  created_at: string
}

export interface SafeCheckin {
  id: string
  user_id?: string
  reported_by?: string
  full_name?: string
  status: CheckinStatus
  address?: string
  message?: string
  is_self_report: boolean
  phone?: string
  created_at: string
}

export interface VolunteerProfile {
  id: string
  skills: VolunteerSkill[]
  status: VolunteerStatus
  current_address?: string
  transport?: string
  notes?: string
  missions_completed: number
  rating?: number
  profile?: Profile
}

export interface Mission {
  id: string
  title: string
  description: string
  address?: string
  required_skills?: VolunteerSkill[]
  priority: number
  status: MissionStatus
  assigned_to?: string
  created_by?: string
  accepted_at?: string
  completed_at?: string
  created_at: string
}

export interface EmergencyLocation {
  id: string
  name: string
  type: LocationType
  address?: string
  city?: string
  phone?: string
  capacity?: number
  current_occupancy?: number
  is_active: boolean
  notes?: string
  lat?: number
  lng?: number
}

export interface LastSeenReport {
  id: string
  missing_person_id: string
  reported_by?: string
  seen_at: string
  address?: string
  photo_urls?: string[]
  notes?: string
  is_verified: boolean
  created_at: string
}

export interface AIMatchResult {
  missing_person_id: string
  found_person_id: string
  confidence: number
  reasoning: string
}

export const CHECKIN_STATUS_LABELS: Record<CheckinStatus, string> = {
  seguro: 'Seguro/a',
  herido: 'Herido/a',
  necesita_asistencia: 'Necesita asistencia médica',
  atrapado: 'Atrapado/a',
  evacuado: 'Evacuado/a',
}

export const CHECKIN_STATUS_COLORS: Record<CheckinStatus, string> = {
  seguro: 'bg-green-500',
  herido: 'bg-yellow-500',
  necesita_asistencia: 'bg-orange-500',
  atrapado: 'bg-red-600',
  evacuado: 'bg-blue-500',
}

export const PERSON_STATUS_LABELS: Record<PersonStatus, string> = {
  desaparecido: 'Desaparecido/a',
  encontrado: 'Encontrado/a',
  reunificado: 'Reunificado/a',
  fallecido: 'Fallecido/a',
}

export const VOLUNTEER_SKILLS: VolunteerSkill[] = [
  'Medicina',
  'Primeros Auxilios',
  'Búsqueda y Rescate',
  'Transporte',
  'Logística',
  'Distribución de Alimentos',
  'Traducción',
  'Apoyo Comunitario',
]

export const LOCATION_TYPE_LABELS: Record<LocationType, string> = {
  refugio: 'Refugio',
  hospital: 'Hospital',
  punto_medico: 'Punto Médico',
  distribucion_alimentos: 'Distribución de Alimentos',
  incidente: 'Incidente',
}
