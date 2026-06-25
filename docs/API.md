# API REST — Encuéntrame Venezuela

Base URL: `https://encuentrame.ve/api`

---

## Autenticación

Todos los endpoints protegidos requieren cookie de sesión Supabase (manejada automáticamente por el cliente).

---

## Personas Desaparecidas

### GET /api/missing
Lista personas desaparecidas.

**Query params:**
- `status` — desaparecido | encontrado | reunificado (default: desaparecido)
- `q` — búsqueda por nombre o lugar
- `page` — paginación (default: 1)

**Response:**
```json
{ "data": [MissingPerson], "count": 150 }
```

### POST /api/missing 🔒
Registrar persona desaparecida.

**Body:**
```json
{
  "full_name": "Carmen López",
  "age": 65,
  "gender": "Femenino",
  "physical_description": "Cabello blanco, 1.55m, usa lentes",
  "last_seen_address": "Calle Sucre, Cumaná",
  "last_seen_at": "2026-06-24T14:30:00Z",
  "medical_conditions": "Hipertensión",
  "medications": "Losartán 50mg",
  "emergency_contact_name": "Pedro López",
  "emergency_contact_phone": "+58 412 555 0000",
  "emergency_contact_relation": "Hijo",
  "photo_urls": ["https://..."]
}
```

### GET /api/missing/:id
Detalle de persona desaparecida + avistamientos.

### PATCH /api/missing/:id 🔒
Actualizar estado o información.

---

## Personas Encontradas

### GET /api/found
Lista personas encontradas no reunificadas.

### POST /api/found 🔒
Reportar persona encontrada.

**Body:**
```json
{
  "approximate_name": "Carmen",
  "approximate_age": 60,
  "gender": "Femenino",
  "physical_description": "Mujer mayor, cabello blanco...",
  "current_address": "Estadio Antonio Millán Petite",
  "shelter_name": "Refugio Estadio Cumaná",
  "health_status": "herido",
  "medical_notes": "Fractura leve en brazo derecho",
  "is_conscious": true,
  "photo_urls": ["https://..."]
}
```

---

## Check-in Seguro

### POST /api/checkin
Registrar estado de seguridad (sin autenticación requerida).

**Body:**
```json
{
  "full_name": "María García",
  "status": "seguro",
  "phone": "+58 412 555 0001",
  "message": "Estoy en casa de mi hermana en Maturín",
  "is_self_report": true
}
```

### GET /api/checkin?name=García
Buscar check-ins por nombre.

---

## Voluntarios

### GET /api/volunteer
Lista voluntarios disponibles.

### POST /api/volunteer 🔒
Registrarse como voluntario.

**Body:**
```json
{
  "skills": ["Medicina", "Primeros Auxilios"],
  "current_address": "Cumaná, Estado Sucre",
  "transport": "Vehículo propio",
  "notes": "Médico con 10 años de experiencia"
}
```

---

## Ubicaciones de Emergencia

### GET /api/locations?type=refugio
Lista refugios, hospitales, etc.

**Tipos:** refugio | hospital | punto_medico | distribucion_alimentos | incidente

### POST /api/locations 🔒 (Coordinador)
Agregar nueva ubicación de emergencia.

---

## IA

### POST /api/ai/search
Búsqueda en lenguaje natural.

**Body:**
```json
{ "query": "Busco a mi madre Carmen de 65 años que estaba en Cumaná" }
```

**Response:**
```json
{
  "extracted": { "name": "Carmen", "age": 65, "location": "Cumaná" },
  "results": [MissingPerson]
}
```

### POST /api/ai/match 🔒 (Coordinador)
Ejecutar matching automático desaparecidos ↔ encontrados.

**Response:**
```json
{
  "matches": [
    {
      "missing_person_id": "uuid",
      "found_person_id": "uuid",
      "confidence": 0.87,
      "reasoning": "Nombre similar, edad coincide, misma zona geográfica"
    }
  ]
}
```

---

## Códigos de Error

| Código | Descripción |
|--------|-------------|
| 400 | Datos inválidos |
| 401 | No autenticado |
| 403 | Sin permisos (RBAC) |
| 404 | Registro no encontrado |
| 429 | Rate limit excedido |
| 500 | Error interno del servidor |
