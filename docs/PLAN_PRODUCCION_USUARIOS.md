# Plan de Mejoras y Puesta en Producción — CODOC · ILCL · PUCV

Plan integral de 6 fases para dejar la plataforma 100 % terminada para usuarios reales y el equipo editorial:

1. **Fase 1 — 100 % Datos y Archivos Reales del Drive:** Biografías exactas en 3.ª persona + ORCID/Scholar/ResearchGate/Academia reales, las **86 publicaciones/ponencias/pósters/tesis reales**, títulos exactos de Fondecyt `11260185` y `3230617`, las **9 fotos reales** de noticias (con soporte galería) y los **2 PDFs reales** (WOPATEC y UAB Barcelona).
2. **Fase 2 — Integración Real con Supabase:** Capa `src/services/codocApi.ts` conectada a las 9 tablas PostgreSQL + subida real a Storage (`media` PNG/JPG/WebP y `documents` PDF) + Edge Function `supabase/functions/notify-contact` para notificar a `codoc.pucv@gmail.com` sin exponer el correo + `supabase/seed.sql`.
3. **Fase 3 — Panel `/admin` CRUD Completo + `.ZIP` con Archivos:** Edición completa de *Portada/Quiénes somos (con subida de fotos)*, *Líneas + Ejemplos/Antiejemplos*, *Equipo completo*, *Proyectos*, *Publicaciones/Tesis (multi-autor + PDF)*, *Fichas de Corpus + KWIC (plantilla y validador CSV Excel)*, *Noticias (galería + PDF + YouTube)*, *Mensajes* y **Respaldo `.zip` incluyendo binarios de imágenes/PDFs + Restauración**.
4. **Fase 4 — UX, Animaciones y Laboratorio KWIC:** Chips rápidos de unidades e interruptor Ejemplos/Antiejemplos, navegación por teclado y copiado de cita en KWIC, paginación/contadores para las 86+ publicaciones, carrusel con dots y swipe móvil, galería Lightbox en noticias, skeletons editoriales y página 404.
5. **Fase 5 — Rendimiento (`< 240 kB`), SEO y Accesibilidad:** `React.lazy` para `/admin` y `JSZip`, `manualChunks`, títulos/OpenGraph dinámicos, `.htaccess` para DSIC Apache y validación anti-spam honeypot.
6. **Fase 6 — Manual de Usuario PDF y Entrega DSIC:** Generación de `docs/Manual_Usuario_CODOC_PUCV.pdf` ilustrado, QA completo en navegador y build final `dist/`.
