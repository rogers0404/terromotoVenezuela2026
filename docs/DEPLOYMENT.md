# Guía de Despliegue — Encuéntrame Venezuela
## Despliegue MVP en 72 horas

---

## REQUISITOS PREVIOS

- Node.js 20+
- Cuenta Supabase (supabase.com)
- Cuenta Vercel (vercel.com)
- API Key de OpenAI
- Cuenta Cloudflare (opcional, para CDN/WAF)

---

## PASO 1: Supabase (20 min)

```bash
# 1. Crear proyecto en supabase.com
# 2. Ir a SQL Editor y ejecutar migraciones en orden:
supabase/migrations/001_initial_schema.sql
supabase/migrations/002_seed_data.sql

# 3. Crear storage buckets:
# - photos (público)

# 4. Configurar Auth:
# Dashboard > Authentication > Settings
# - Email confirmations: OFF (emergencia, registros inmediatos)
# - JWT expiry: 604800 (7 días)

# 5. Copiar credenciales:
# Settings > API > URL y anon key
```

---

## PASO 2: Variables de Entorno

```bash
cp .env.example .env.local
# Editar .env.local con tus credenciales reales
```

---

## PASO 3: Desarrollo Local

```bash
npm install
npm run dev
# App disponible en http://localhost:3000
```

---

## PASO 4: Deploy en Vercel (10 min)

```bash
# Opción A: CLI
npm i -g vercel
vercel --prod

# Opción B: GitHub Integration
# 1. Push a GitHub
# 2. Conectar repo en vercel.com
# 3. Agregar variables de entorno en Vercel Dashboard
# 4. Deploy automático en cada push a main
```

### Variables requeridas en Vercel:
| Variable | Descripción |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon key pública |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (privada) |
| `OPENAI_API_KEY` | API key de OpenAI |
| `NEXT_PUBLIC_APP_URL` | URL de producción |

---

## PASO 5: Configurar Dominio

```bash
# En Vercel Dashboard > Domains
# Agregar dominio: encuentrame.ve

# En Cloudflare DNS:
# CNAME @ cname.vercel-dns.com (Proxied)
```

---

## PASO 6: Supabase Storage Policies

```sql
-- Permitir uploads autenticados
CREATE POLICY "auth_upload_photos" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'photos' AND auth.uid() IS NOT NULL);

-- Permitir lectura pública
CREATE POLICY "public_read_photos" ON storage.objects
FOR SELECT USING (bucket_id = 'photos');
```

---

## PASO 7: Verificación Post-Deploy

```bash
# Checklist MVP:
# [ ] Home page carga correctamente
# [ ] Formulario de desaparecidos funciona
# [ ] Subida de fotos operativa
# [ ] Mapa carga con datos de refugios
# [ ] Check-in seguro registra estado
# [ ] AI search responde consultas en español
# [ ] PWA instalable (Chrome: "Instalar app")
# [ ] Funciona en modo offline (desconectar internet y navegar)
```

---

## ESCALABILIDAD

Supabase free tier soporta:
- 500MB DB, 1GB storage, 2GB bandwidth
- Para emergencia > escalar a Pro ($25/mes): 8GB DB, 100GB storage

Vercel soporta:
- Unlimited serverless functions
- Global CDN edge network
- Auto-scaling sin configuración

Para >10,000 usuarios concurrentes:
1. Habilitar Supabase Pro + PgBouncer connection pooling
2. Activar Vercel Edge Functions para API routes críticas
3. Configurar Cloudflare Cache Rules para datos estáticos del mapa

---

## MONITOREO

```bash
# Vercel Analytics: vercel.com/analytics
# Supabase Dashboard: app.supabase.com > proyecto > reports
# Logs en tiempo real: vercel logs --follow
```

---

## ROLLBACK

```bash
vercel rollback [deployment-url]
```
