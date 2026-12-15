# Arquitectura Técnica — CODOC · ILCL · PUCV

**Objetivo:** Operación a **$0 mensual**, propiedad total del grupo (`codoc.pucv@gmail.com`), compatible con alojamiento estático **DSIC PUCV** (`codoc.pucv.cl`) y preparado para crecer en una fase futura con corpus lingüísticos completos (ej. Cloudflare R2).

---

## 1. Stack Tecnológico

| Capa | Tecnología | Motivo |
| :--- | :--- | :--- |
| **Frontend** | **React 19 + TypeScript + Vite** | Compila a HTML/CSS/JS estático (`dist/`), ideal para hosting SFTP DSIC PUCV sin requerir Node.js en el servidor. |
| **Estilos** | **Tailwind CSS v4 + CSS Custom Properties** | Tokens exactos de `docs/DESIGN.md` (`#0A2647`, `#006EB6`, `#0B6079`, `#3A9D58`, `#A81916`, `#F5F4EF`). |
| **Animaciones** | **Framer Motion** | Progreso de lectura, `layoutId` en navegación, transiciones de rutas, carrusel fluido y micro-interacciones accesibles (`MotionConfig reducedMotion="user"`). |
| **Enrutamiento** | **React Router** (`HashRouter` o `BrowserRouter` con `.htaccess` fallback según DSIC) | Navegación limpia entre todas las secciones y `/admin`. |
| **Base de datos & Auth** | **Supabase Free (PostgreSQL + Auth + RLS)** | Cuenta titular `codoc.pucv@gmail.com`. Acceso `/admin` con sesión única del equipo. |
| **Storage** | **Supabase Storage (`1 GB` gratuito, máx. `50 MB`/archivo)** | Buckets públicos `media` (PNG/JPG/WebP) y `documents` (PDFs opcionales de ponencias/tesis). Enlaces DOI/Drive se priorizan para cuidar cuota. |
| **Notificación de Contacto** | **Supabase Edge Function** + proveedor gratuito (Resend Free / SMTP) | Inserta en `contact_messages` y notifica a `codoc.pucv@gmail.com` sin exponer el correo en el frontend. |
| **Respaldo Total** | **JSZip** en `/admin` | Exporta un único `.zip` con `base_datos.json` (todas las tablas) + carpeta `archivos/` con imágenes y PDFs del Storage. |
| **Anti-pausa** | **GitHub Actions** (cron cada 4 días) | Realiza una consulta liviana de lectura a Supabase para evitar pausa por inactividad del plan gratuito. |

---

## 2. Seguridad y Privacidad

1. **Row Level Security (RLS)** habilitado en todas las tablas:
   - Lectura pública (`SELECT`) solo en tablas de contenido publicado.
   - `contact_messages`: `INSERT` público validado; `SELECT/UPDATE/DELETE` exclusivamente para usuario autenticado (`/admin`).
   - Escritura (`INSERT/UPDATE/DELETE`) en contenido y Storage exclusivamente para sesión autenticada.
2. **Anonimización de Corpus KWIC:** La tabla `kwic_entries` no posee columnas para usuario, canal ni título de noticia; solo almacena `source_platform`, `interaction_type`, `left_context`, `interest_unit`, `right_context`, `functional_category`, `syntactic_position`, `pragmatic_function`, `fixation_note` e `is_antiexample`.
3. **Protección de correo:** `codoc.pucv@gmail.com` nunca aparece en variables públicas `VITE_*` ni en el DOM renderizado; vive exclusivamente como secreto en la Edge Function de Supabase.

---

## 3. Despliegue en DSIC PUCV

- Formularios institucionales: **F-170** (dominio `codoc.pucv.cl`) y **F-180** (alojamiento).
- Responsable PUCV: **Pedro Alfaro** (Director ILCL). Contacto administrativo: **Dr. Hernán Robledo**. Responsable técnico: **Bruno Muñoz**.
- Entrega compilada: carpeta `dist/` optimizada + archivo `.htaccess` (si DSIC usa Apache para SPA fallback) o `HashRouter` como respaldo universal.
