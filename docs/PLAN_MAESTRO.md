# Plan Maestro Definitivo — Plataforma Web CODOC · ILCL · PUCV

**Estado:** Cerrado y alineado al diseño aprobado (`codoc-prototipo-reunion.html`), decisiones de reunión y repositorio oficial.  
**Repositorio:** `https://github.com/codocpucv-del/CODOC.git`  
**Subdominio objetivo:** `https://codoc.pucv.cl`  
**Titularidad:** `codoc.pucv@gmail.com`  
**Plazo de ejecución:** 3 días corridos desde confirmación de pago e insumos finales

---

## 1. Resumen Ejecutivo de Decisiones

- **Diseño base:** Estética editorial académica de `codoc-prototipo-reunion.html` (`#FFFFFF` + `#F5F4EF`, Navy `#0A2647`, ILCL `#006EB6`, CODOC Teal `#0B6079`, CODOC Green `#3A9D58`, Carmesí `#A81916`), migrada a **Roboto** (tipografía oficial PUCV) + **IBM Plex Mono** y enriquecida con animaciones fluidas en **Framer Motion**.
- **Portada estilo CENIA:** Hero con primer párrafo oficial de *Quiénes somos* y foto de Campus Sausalito (sin caja de Fondecyt) → Carrusel de Noticias → Líneas de investigación del grupo (*lingüística de corpus y lingüística informatizada*) → Equipo 5 en línea → Cierre a KWIC y Contacto.
- **Header y Footer:** Header solo con **Logo CODOC + escudo PUCV** (sin texto `ILCL · PUCV`, sin duplicados, sin correo). Footer con **logos oficiales a color** (CODOC, ILCL 50 años, ANID 2026) y espacio para redes sociales.
- **Secciones y `/admin`:** Biografías en 3.ª persona con líneas personales y publicaciones vinculadas en cada perfil; ejemplos y antiejemplos en Líneas y KWIC; KWIC ético con columna «Unidad de interés», filtros separados (Fuente + Categoría) y CSV/Excel; Tesis asociadas y subida opcional de PDFs; Noticias con buscador, categorías flexibles y YouTube embed; Contacto solo formulario (notifica a `codoc.pucv@gmail.com`); `/admin` con cuenta única compartida y respaldo `.zip` completo.

---

## 2. Hoja de Ruta de Construcción (3 Días)

### Día 1 — Infraestructura, Base de Datos y Shell Editorial Animado
1. Inicializar proyecto **React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion** en este repositorio.
2. Configurar proyecto **Supabase** bajo `codoc.pucv@gmail.com` ejecutando `supabase/schema.sql` (tablas, RLS y buckets `media` y `documents`).
3. Implementar `Layout` principal: barra de progreso de lectura, Header sticky limpio (CODOC + escudo PUCV + subrayado animado `layoutId`), transiciones de ruta (`AnimatePresence`) y Footer con logos a color.
4. Construir **Portada (`/`)**, **Quiénes somos (`/quienes-somos`)** y **Líneas de investigación (`/lineas`)** con ejemplos y antiejemplos.

### Día 2 — Equipo, Proyectos, Publicaciones, KWIC, Noticias y `/admin`
1. Construir **Equipo (`/equipo` y `/equipo/:slug`)** con biografías en 3.ª persona, líneas personales y sus publicaciones con enlace directo.
2. Construir **Proyectos (`/proyectos`)** (Fondecyt `11260185` y `3230617`) y **Publicaciones y Tesis (`/publicaciones`)** con filtro lateral sticky, Copiar APA 7, Copiar BibTeX y visor/enlace DOI o PDF.
3. Construir **Corpus y Explorador KWIC (`/corpus`)** con 2 fichas (YouTube e Instagram), búsqueda, filtros independientes (Fuente y Categoría), inspector lateral animado y descarga CSV/Excel UTF-8 BOM.
4. Construir **Noticias (`/noticias` y `/noticias/:slug`)** (buscador, categorías flexibles, YouTube embed, respaldo logo CODOC) y **Contacto (`/contacto`)** con Edge Function de correo.
5. Implementar **Panel `/admin`** completo (login único `codoc.pucv@gmail.com`, CRUD de todas las tablas, subida PNG/JPG/PDF, importador CSV/Excel para KWIC y botón de respaldo total `.zip` con `JSZip`).
6. Cargar los datos reales del Drive (4 integrantes completos + ficha base de Vannia, 50+ publicaciones/tesis, 2 proyectos, 9 fotos reales de noticias y muestra inicial KWIC).

### Día 3 — QA, Manual de Usuario PDF y Entrega DSIC
1. Auditoría de diseño, fluidez de animaciones (`prefers-reduced-motion`), responsive móvil/tablet/desktop y contraste WCAG AA.
2. Pruebas de seguridad RLS, formularios, subida PNG/JPG/PDF, importación/exportación CSV Excel y descarga del respaldo `.zip`.
3. Configurar GitHub Action *keep-alive* cada 4 días para Supabase Free.
4. Generar **Manual de Usuario Ilustrado (PDF)** para el equipo CODOC (incluyendo paso a paso de restauración del respaldo `.zip`).
5. Compilar `dist/` final listo para DSIC PUCV (`F-170` / `F-180`) y coordinar puesta en línea + verificación de accesos con el equipo.

---

## 3. Pendientes Menores del Equipo (Cargables vía `/admin`)

- Reseña en 3.ª persona, foto y publicaciones de **Vannia Fernández**.
- Planilla definitiva (CSV/Excel) con ejemplos y antiejemplos reales para el laboratorio KWIC.
- Textos definitivos de noticias secundarias (las fotografías reales y la noticia AAHD ya están listas).
- Resolución DSIC de formularios `F-170` y `F-180`.
