# Historias de Usuario — Encuéntrame Venezuela

## CIUDADANO

### US-01: Reportar persona desaparecida
**Como** ciudadano afectado por el terremoto,  
**quiero** reportar que un familiar desapareció,  
**para que** los equipos de rescate y otros ciudadanos puedan ayudar a encontrarlo.

**Criterios de aceptación:**
- Puedo subir hasta 3 fotos
- Puedo indicar última ubicación con texto o GPS
- Puedo indicar condiciones médicas y medicamentos
- Puedo agregar un contacto de emergencia
- El reporte queda visible inmediatamente para todos

---

### US-02: Buscar persona desaparecida
**Como** ciudadano buscando a un familiar,  
**quiero** buscar en el registro de desaparecidos,  
**para** saber si alguien reportó a mi ser querido.

**Criterios de aceptación:**
- Puedo buscar por nombre
- Puedo escribir en lenguaje natural ("mi mamá Carmen de Cumaná")
- La IA extrae los datos relevantes y busca automáticamente
- Veo fotos y descripción de cada persona

---

### US-03: Confirmar que estoy seguro
**Como** sobreviviente del terremoto,  
**quiero** informar mi estado actual,  
**para que** mi familia sepa que estoy bien.

**Criterios de aceptación:**
- Puedo seleccionar mi estado (Seguro, Herido, Atrapado, etc.)
- Puedo agregar un mensaje para mi familia
- No necesito cuenta para reportar mi estado
- Mi ubicación GPS se captura automáticamente si lo permito

---

### US-04: Reportar persona encontrada
**Como** ciudadano en un refugio,  
**quiero** reportar que encontré a una persona que no conozco,  
**para** ayudarla a reunirse con su familia.

**Criterios de aceptación:**
- Puedo subir fotos de la persona encontrada
- Puedo indicar su ubicación actual y estado de salud
- La IA compara automáticamente con los reportes de desaparecidos

---

### US-05: Reportar avistamiento
**Como** ciudadano que vio a alguien,  
**quiero** reportar un avistamiento de una persona desaparecida,  
**para** ayudar en su localización.

**Criterios de aceptación:**
- Puedo adjuntar el avistamiento a un reporte existente
- Puedo indicar cuándo y dónde lo vi
- Puedo agregar fotos y notas

---

## VOLUNTARIO

### US-06: Registrarse como voluntario
**Como** ciudadano con habilidades útiles,  
**quiero** registrarme como voluntario,  
**para** recibir asignaciones de los coordinadores.

**Criterios de aceptación:**
- Puedo seleccionar mis habilidades de una lista predefinida
- Puedo indicar mi transporte disponible
- Mi estado aparece como "Disponible" en el mapa

---

### US-07: Recibir y gestionar misiones
**Como** voluntario registrado,  
**quiero** recibir misiones asignadas por coordinadores,  
**para** saber dónde ir y qué hacer.

**Criterios de aceptación:**
- Veo las misiones asignadas a mí
- Puedo aceptar o rechazar cada misión
- Puedo marcar una misión como completada

---

## COORDINADOR

### US-08: Ver dashboard de emergencia
**Como** coordinador de emergencias,  
**quiero** ver estadísticas en tiempo real,  
**para** tomar decisiones informadas durante la crisis.

**Criterios de aceptación:**
- Veo contadores de: desaparecidos, encontrados, reunificados, check-ins, voluntarios
- Los datos se actualizan en tiempo real (Supabase Realtime)
- Puedo disparar el matching de IA manualmente

---

### US-09: Crear misiones para voluntarios
**Como** coordinador,  
**quiero** crear misiones y asignarlas a voluntarios,  
**para** organizar los esfuerzos de rescate.

**Criterios de aceptación:**
- Puedo crear misión con título, descripción, ubicación y habilidades requeridas
- Puedo asignar a un voluntario disponible
- El voluntario recibe notificación de la asignación

---

### US-10: Agregar ubicaciones de emergencia
**Como** coordinador,  
**quiero** agregar refugios, hospitales y puntos de distribución al mapa,  
**para** que los ciudadanos puedan encontrarlos.

**Criterios de aceptación:**
- Puedo agregar una ubicación con nombre, tipo, dirección y capacidad
- Aparece inmediatamente en el mapa público
- Puedo marcar una ubicación como inactiva

---

## ADMINISTRADOR

### US-11: Gestionar roles de usuario
**Como** administrador,  
**quiero** promover usuarios a roles de coordinador o voluntario,  
**para** darles acceso a funcionalidades avanzadas.

### US-12: Moderar contenido
**Como** administrador,  
**quiero** revisar y eliminar contenido inapropiado,  
**para** mantener la integridad de la plataforma.

**Criterios de aceptación:**
- Puedo ver reportes de abuso
- Puedo eliminar registros falsos o duplicados
- Las acciones quedan registradas en el audit log
