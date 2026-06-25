-- ============================================================
-- ENCUÉNTRAME VENEZUELA — Database Schema
-- Supabase / PostgreSQL
-- ============================================================

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ============================================================
-- ENUMS
-- ============================================================

CREATE TYPE user_role AS ENUM ('ciudadano', 'voluntario', 'coordinador', 'administrador');
CREATE TYPE person_status AS ENUM ('desaparecido', 'encontrado', 'reunificado', 'fallecido');
CREATE TYPE checkin_status AS ENUM ('seguro', 'herido', 'necesita_asistencia', 'atrapado', 'evacuado');
CREATE TYPE volunteer_status AS ENUM ('disponible', 'asignado', 'inactivo');
CREATE TYPE mission_status AS ENUM ('pendiente', 'aceptada', 'en_progreso', 'completada', 'rechazada');
CREATE TYPE location_type AS ENUM ('refugio', 'hospital', 'punto_medico', 'distribucion_alimentos', 'incidente');

-- ============================================================
-- PROFILES (extends Supabase auth.users)
-- ============================================================

CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  phone TEXT,
  cedula TEXT UNIQUE,
  role user_role DEFAULT 'ciudadano',
  avatar_url TEXT,
  location GEOMETRY(Point, 4326),
  city TEXT,
  state TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- MISSING PERSONS
-- ============================================================

CREATE TABLE missing_persons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reported_by UUID REFERENCES profiles(id),
  full_name TEXT NOT NULL,
  age INTEGER,
  gender TEXT,
  photo_urls TEXT[],
  physical_description TEXT,
  last_seen_location GEOMETRY(Point, 4326),
  last_seen_address TEXT,
  last_seen_at TIMESTAMPTZ,
  missing_since TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  status person_status DEFAULT 'desaparecido',
  medical_conditions TEXT,
  medications TEXT,
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  emergency_contact_relation TEXT,
  notes TEXT,
  ai_embedding VECTOR(1536),
  matched_found_person_id UUID,
  match_confidence FLOAT,
  is_duplicate BOOLEAN DEFAULT FALSE,
  duplicate_of UUID,
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- FOUND PERSONS
-- ============================================================

CREATE TABLE found_persons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reported_by UUID REFERENCES profiles(id),
  approximate_name TEXT,
  approximate_age INTEGER,
  gender TEXT,
  photo_urls TEXT[],
  physical_description TEXT NOT NULL,
  current_location GEOMETRY(Point, 4326),
  current_address TEXT NOT NULL,
  shelter_name TEXT,
  health_status checkin_status DEFAULT 'seguro',
  medical_notes TEXT,
  is_conscious BOOLEAN DEFAULT TRUE,
  is_reunited BOOLEAN DEFAULT FALSE,
  reunited_at TIMESTAMPTZ,
  matched_missing_person_id UUID REFERENCES missing_persons(id),
  match_confidence FLOAT,
  ai_embedding VECTOR(1536),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add FK after both tables exist
ALTER TABLE missing_persons
  ADD CONSTRAINT fk_matched_found
  FOREIGN KEY (matched_found_person_id) REFERENCES found_persons(id);

-- ============================================================
-- LAST SEEN REPORTS (Avistamientos)
-- ============================================================

CREATE TABLE last_seen_reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  missing_person_id UUID REFERENCES missing_persons(id) ON DELETE CASCADE,
  reported_by UUID REFERENCES profiles(id),
  seen_at TIMESTAMPTZ NOT NULL,
  location GEOMETRY(Point, 4326),
  address TEXT,
  photo_urls TEXT[],
  notes TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- SAFE CHECK-INS
-- ============================================================

CREATE TABLE safe_checkins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  reported_by UUID REFERENCES profiles(id),
  full_name TEXT,
  status checkin_status NOT NULL,
  location GEOMETRY(Point, 4326),
  address TEXT,
  message TEXT,
  is_self_report BOOLEAN DEFAULT TRUE,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- VOLUNTEERS
-- ============================================================

CREATE TABLE volunteer_profiles (
  id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  skills TEXT[] NOT NULL DEFAULT '{}',
  availability_start TIMESTAMPTZ,
  availability_end TIMESTAMPTZ,
  status volunteer_status DEFAULT 'disponible',
  current_location GEOMETRY(Point, 4326),
  current_address TEXT,
  transport TEXT,
  notes TEXT,
  missions_completed INTEGER DEFAULT 0,
  rating FLOAT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- MISSIONS (Volunteer Assignments)
-- ============================================================

CREATE TABLE missions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  location GEOMETRY(Point, 4326),
  address TEXT,
  required_skills TEXT[],
  priority INTEGER DEFAULT 3 CHECK (priority BETWEEN 1 AND 5),
  status mission_status DEFAULT 'pendiente',
  assigned_to UUID REFERENCES profiles(id),
  created_by UUID REFERENCES profiles(id),
  accepted_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- EMERGENCY LOCATIONS (Shelters, Hospitals, etc.)
-- ============================================================

CREATE TABLE emergency_locations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  type location_type NOT NULL,
  location GEOMETRY(Point, 4326) NOT NULL,
  address TEXT,
  city TEXT,
  phone TEXT,
  capacity INTEGER,
  current_occupancy INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  notes TEXT,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- EMERGENCY INCIDENTS
-- ============================================================

CREATE TABLE incidents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  location GEOMETRY(Point, 4326),
  address TEXT,
  severity INTEGER DEFAULT 3 CHECK (severity BETWEEN 1 AND 5),
  is_active BOOLEAN DEFAULT TRUE,
  reported_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- AUDIT LOGS
-- ============================================================

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  action TEXT NOT NULL,
  table_name TEXT NOT NULL,
  record_id UUID,
  old_data JSONB,
  new_data JSONB,
  ip_address INET,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ABUSE REPORTS
-- ============================================================

CREATE TABLE abuse_reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reported_by UUID REFERENCES profiles(id),
  table_name TEXT NOT NULL,
  record_id UUID NOT NULL,
  reason TEXT NOT NULL,
  resolved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX idx_missing_persons_status ON missing_persons(status);
CREATE INDEX idx_missing_persons_location ON missing_persons USING GIST(last_seen_location);
CREATE INDEX idx_missing_persons_name ON missing_persons USING GIN(to_tsvector('spanish', full_name));
CREATE INDEX idx_found_persons_location ON found_persons USING GIST(current_location);
CREATE INDEX idx_safe_checkins_user ON safe_checkins(user_id);
CREATE INDEX idx_last_seen_missing ON last_seen_reports(missing_person_id);
CREATE INDEX idx_volunteer_status ON volunteer_profiles(status);
CREATE INDEX idx_missions_status ON missions(status);
CREATE INDEX idx_emergency_locations_type ON emergency_locations(type);
CREATE INDEX idx_emergency_locations_location ON emergency_locations USING GIST(location);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE missing_persons ENABLE ROW LEVEL SECURITY;
ALTER TABLE found_persons ENABLE ROW LEVEL SECURITY;
ALTER TABLE last_seen_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE safe_checkins ENABLE ROW LEVEL SECURITY;
ALTER TABLE volunteer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE emergency_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE incidents ENABLE ROW LEVEL SECURITY;

-- Public read on emergency data
CREATE POLICY "public_read_missing" ON missing_persons FOR SELECT USING (true);
CREATE POLICY "public_read_found" ON found_persons FOR SELECT USING (true);
CREATE POLICY "public_read_locations" ON emergency_locations FOR SELECT USING (true);
CREATE POLICY "public_read_incidents" ON incidents FOR SELECT USING (true);
CREATE POLICY "public_read_last_seen" ON last_seen_reports FOR SELECT USING (true);

-- Authenticated insert
CREATE POLICY "auth_insert_missing" ON missing_persons FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_insert_found" ON found_persons FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_insert_last_seen" ON last_seen_reports FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_insert_checkin" ON safe_checkins FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- Own record update
CREATE POLICY "own_update_missing" ON missing_persons FOR UPDATE USING (reported_by = auth.uid());
CREATE POLICY "own_update_found" ON found_persons FOR UPDATE USING (reported_by = auth.uid());
CREATE POLICY "own_profile" ON profiles USING (id = auth.uid());

-- Volunteer profile
CREATE POLICY "volunteer_own" ON volunteer_profiles USING (id = auth.uid());
CREATE POLICY "volunteer_read" ON volunteer_profiles FOR SELECT USING (true);

-- Missions
CREATE POLICY "missions_read" ON missions FOR SELECT USING (true);
CREATE POLICY "missions_insert_coord" ON missions FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('coordinador', 'administrador'))
);

-- ============================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_profiles_updated BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_missing_updated BEFORE UPDATE ON missing_persons FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_found_updated BEFORE UPDATE ON found_persons FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_missions_updated BEFORE UPDATE ON missions FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name, role)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', 'Usuario'), 'ciudadano');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Full-text search function
CREATE OR REPLACE FUNCTION search_missing_persons(query TEXT)
RETURNS SETOF missing_persons AS $$
BEGIN
  RETURN QUERY
  SELECT * FROM missing_persons
  WHERE to_tsvector('spanish', full_name || ' ' || COALESCE(physical_description, '') || ' ' || COALESCE(last_seen_address, ''))
    @@ plainto_tsquery('spanish', query)
    AND status != 'reunificado'
  ORDER BY created_at DESC;
END;
$$ LANGUAGE plpgsql;

-- Increment view count
CREATE OR REPLACE FUNCTION increment_view_count(person_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE missing_persons SET view_count = view_count + 1 WHERE id = person_id;
END;
$$ LANGUAGE plpgsql;
