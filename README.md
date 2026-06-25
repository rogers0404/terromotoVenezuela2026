# Encuéntrame Venezuela 🇻🇪

**Plataforma de emergencia humanitaria · Terremoto Venezuela · 24 Jun 2026**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-org/encuentrame-venezuela)

---

## ¿Qué es?

Plataforma web de respuesta de emergencia diseñada para ser desplegada en **72 horas** por un solo ingeniero. Ayuda a:

- 🔍 **Localizar personas desaparecidas** — Registro con fotos, descripción física, última ubicación
- ✅ **Confirmar que estás seguro** — Check-in de estado en tiempo real
- 👁️ **Reportar avistamientos** — Cualquier ciudadano puede aportar información
- 🤝 **Coordinar voluntarios** — Registro de habilidades y asignación de misiones
- 🗺️ **Mapa de emergencia** — Refugios, hospitales, distribución de alimentos
- 🤖 **IA de coincidencias** — Matching automático desaparecidos ↔ encontrados

---

## Stack

| Capa | Tecnología |
|------|-----------|
| Frontend | Next.js 16, React, TailwindCSS, TypeScript |
| Backend | Supabase (PostgreSQL + Realtime + Auth) |
| Storage | Supabase Storage |
| Mapas | MapLibre + OpenStreetMap |
| IA | OpenAI GPT-4o-mini |
| Hosting | Vercel (Serverless) |
| CDN/WAF | Cloudflare |
| Offline | PWA manifest + service worker |

---

## Inicio Rápido

```bash
# 1. Clonar
git clone https://github.com/your-org/encuentrame-venezuela
cd encuentrame-venezuela

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus credenciales

# 4. Ejecutar localmente
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

---

## Variables de Entorno

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_APP_URL=https://encuentrame.ve
```

---

## Base de Datos

Ejecutar migraciones en Supabase SQL Editor:

```bash
supabase/migrations/001_initial_schema.sql  # Schema completo + RLS
supabase/migrations/002_seed_data.sql       # Datos iniciales (refugios Venezuela)
```

---

## Deploy

```bash
# Vercel (recomendado)
npx vercel --prod

# O conectar repo en vercel.com para CI/CD automático
```

Ver [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) para guía completa.

---

## Documentación

| Documento | Descripción |
|-----------|-------------|
| [docs/PRD.md](docs/PRD.md) | Documento de Requisitos del Producto |
| [docs/API.md](docs/API.md) | Especificación REST API |
| [docs/USER_STORIES.md](docs/USER_STORIES.md) | Historias de usuario |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Guía de despliegue en producción |
| [supabase/migrations/](supabase/migrations/) | Schema de base de datos |
| [infrastructure/main.tf](infrastructure/main.tf) | Infrastructure as Code (Terraform) |
| [.github/workflows/deploy.yml](.github/workflows/deploy.yml) | CI/CD Pipeline |

---

## Estructura del Proyecto

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx            # Home — acciones principales
│   ├── desaparecidos/      # Módulo personas desaparecidas
│   ├── encontrados/        # Módulo personas encontradas
│   ├── checkin/            # Check-in seguro
│   ├── voluntarios/        # Sistema de voluntarios
│   ├── mapa/               # Mapa de emergencia
│   ├── coordinador/        # Dashboard coordinación
│   ├── (auth)/             # Login / Registro
│   └── api/                # API Routes
│       ├── missing/        # CRUD desaparecidos
│       ├── found/          # CRUD encontrados
│       ├── checkin/        # Check-ins
│       ├── volunteer/      # Voluntarios
│       ├── locations/      # Ubicaciones emergencia
│       └── ai/             # IA: search, match
├── components/
│   ├── ui/                 # Button, Input, Badge, Card, ImageUpload
│   ├── layout/             # Navbar, BottomNav, EmergencyBanner
│   ├── missing/            # MissingPersonCard, MissingPersonForm, AISearch
│   ├── found/              # FoundPersonForm
│   ├── checkin/            # CheckinForm
│   ├── volunteer/          # VolunteerForm
│   ├── map/                # EmergencyMap
│   └── dashboard/          # CoordinatorDashboard
├── lib/
│   ├── supabase.ts         # Cliente Supabase (browser)
│   ├── supabase-server.ts  # Cliente Supabase (server)
│   ├── ai.ts               # OpenAI: matching, search, duplicates
│   ├── storage.ts          # Upload de imágenes
│   └── utils.ts            # Utilidades
├── types/index.ts          # TypeScript types + constantes en español
└── store/index.ts          # Zustand (offline queue, profile)
```

---

## Roles de Usuario

| Rol | Permisos |
|-----|----------|
| Ciudadano | Ver todo, reportar, check-in |
| Voluntario | Todo lo anterior + perfil voluntario |
| Coordinador | Todo lo anterior + dashboard, crear misiones, agregar ubicaciones |
| Administrador | Acceso total + moderación |

---

## Licencia

MIT — Uso libre para respuesta de emergencia humanitaria.

---

*Construido con urgencia y amor por Venezuela 🇻🇪*
