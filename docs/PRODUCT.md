# Especificación de Producto — CODOC · ILCL · PUCV

**Estado:** Validado con el equipo CODOC (reunión completa transcrita + notas + insumos de Google Drive).  
**Dominio objetivo:** `https://codoc.pucv.cl`  
**Cuenta titular única:** `codoc.pucv@gmail.com`

---

## 1. Propósito y Audiencias

CODOC (*Comunicación Digital, Operadores y Conectores*) es un grupo de investigación dedicado al estudio del discurso digital en español desde la macrosintaxis, la pragmática, la lingüística de corpus y la lingüística informatizada.

La plataforma atiende a tres públicos clave:
1. **Estudiantes (desde 3.° y 4.° medio hasta pregrado y postgrado):** exploración didáctica de conectores, operadores, construcciones semilibres, ejemplos y antiejemplos en el laboratorio KWIC.
2. **Comunidad académica y evaluadores (PUCV, ANID, redes internacionales):** consulta de integrantes, proyectos CODOC, publicaciones, tesis asociadas y noticias de congresos.
3. **Equipo CODOC (`/admin`):** autogestión total de textos, fotos (PNG/JPG), PDFs opcionales, videos de YouTube, concordancias CSV/Excel y respaldo completo en `.zip`.

---

## 2. Reglas Transversales Acordadas en Reunión

- **Tipografía oficial PUCV:** **Roboto** en toda la interfaz + **IBM Plex Mono** exclusivamente para tablas KWIC, códigos y DOIs.
- **Header limpio:** Mostrar únicamente el **Logo CODOC** a escala protagonista (sin escudo PUCV ni texto `ILCL · PUCV` al costado y sin mostrar `codoc.pucv@gmail.com`).
- **Correo oculto al público:** Nunca exhibir `codoc.pucv@gmail.com` en header, footer, perfiles ni en Contacto (previene spam y mantiene imagen institucional). Toda consulta entra por el formulario de `/contacto`, se guarda en `/admin` y dispara notificación por correo.
- **Footer institucional:** Logos **a color** y con buen tamaño (**CODOC**, **ILCL 50 años** y **ANID 2026**, sin duplicar escudo PUCV porque ILCL ya lo incluye) + espacio listo para enlazar futuras redes sociales (Instagram / YouTube) desde `/admin`.
- **Terminología oficial:** Usar siempre **«lingüística de corpus y lingüística informatizada»** (nunca *lingüística computacional*).

---

## 3. Arquitectura de Información y Rutas

### 3.1 Portada (`/`) — Orden editorial inspirado en CENIA
1. **Hero institucional amplio:** Titular CODOC + **únicamente el primer párrafo oficial de *Quiénes somos*** (del documento de creación del grupo) + fotografía enmarcada de Campus Sausalito con sutil movimiento editorial. **Se retira la caja del Fondecyt de Iniciación de la portada** (pasa a `/proyectos`).
2. **Noticias recientes en Carrusel (arriba de Líneas):** Tarjetas con foto real de cada actividad (o imagen estándar de respaldo con logo CODOC / portada PPT) + controles anterior/siguiente + botón **«Ver todas las noticias»**.
3. **Líneas de investigación del grupo:** Resumen estructurado de las líneas oficiales de CODOC con acceso directo a `/lineas` (ejemplos y antiejemplos).
4. **Equipo CODOC en una sola fila (5 integrantes):** Foto compacta + nombre y rol (sin biografías largas ni correos en portada). Clic en cualquier integrante abre su perfil detallado `/equipo/:slug`.
5. **Banda de cierre:** Acceso directo al Explorador KWIC (`/corpus`) y al formulario de Contacto (`/contacto`).

### 3.2 Quiénes somos (`/quienes-somos`)
- Párrafo oficial único (editable desde `/admin`).
- Marco fotográfico pensado para la **foto grupal de los 5 integrantes** (usa Campus Sausalito mientras se sube la foto grupal).

### 3.3 Líneas de investigación (`/lineas`)
- Solo las líneas oficiales del grupo CODOC.
- Bloque didáctico de **Ejemplos (uso discursivo)** y **Antiejemplos (uso no discursivo)** claramente diferenciados.
- Las líneas / palabras clave personales de cada integrante viven dentro de su perfil en `/equipo/:slug`.

### 3.4 Equipo (`/equipo` y `/equipo/:slug`)
- **Todas las biografías redactadas en tercera persona.**
- Roles oficiales:
  - **Dr. Hernán Robledo Nakagawa** — Director / Investigador Responsable
  - **Jorge Sandoval Cárcamo** — Personal Técnico
  - **Vannia Fernández** — Personal Técnico
  - **Javier Obreque Zamora** — Tesista Doctoral
  - **Maximiliano Elías Cordovez Fernández** — Tesista de Magíster
- **Perfil detallado (`/equipo/:slug`):** fotografía (soporte **PNG y JPG**), grado/rol, biografía en 3.ª persona, **palabras clave / líneas personales** bajo la biografía, enlaces académicos (ORCID, Google Scholar, ResearchGate, Academia) y **publicaciones del integrante con clic directo al enlace/DOI**.

### 3.5 Proyectos (`/proyectos`)
- Exclusivamente proyectos vinculados a **CODOC**:
  - **Fondecyt de Iniciación 11260185** (2026–2029, vigente)
  - **Fondecyt de Postdoctorado 3230617** (2023–2026, antecedente)
- Administrable desde `/admin` para sumar nuevos fondos del grupo.

### 3.6 Publicaciones y Tesis (`/publicaciones`)
- Layout editorial en 2 columnas con riel lateral de filtros (búsqueda, tipo, autor, año).
- Categorías: Artículo, Capítulo de libro, Ponencia / Congreso, **Tesis asociada / dirigida**, Seminario / Taller.
- Enlace externo (DOI / revista / Repositorio PUCV / Drive) como vía principal + subida opcional de **PDF** desde `/admin`.
- Botones **Copiar APA 7** y **Copiar BibTeX** con confirmación visual instantánea.

### 3.7 Corpus y Explorador KWIC (`/corpus`)
- **Dos fichas de corpus:** YouTube (Muestra) e Instagram (Muestra) + aviso claro para solicitar el corpus completo mediante el formulario de Contacto.
- **Regla ética estricta:** Mostrar únicamente **fuente/plataforma** y **tipo de intervención** (`Comentario` o `Respuesta`). Prohibido mostrar usuarios, canales o títulos de noticias.
- **Tabla KWIC interactiva:**
  - Columna central titulada **«Unidad de interés»** (abarca conectores, operadores y construcciones semilibres).
  - Buscador por texto + **dos filtros independientes**: **Fuente / Medio** y **Categoría funcional**.
  - Identificación visual inmediata de **ejemplos válidos** vs. **antiejemplos** (`*unidad`).
  - Panel **Inspector lingüístico** a la derecha al seleccionar cualquier fila.
  - Descarga e importación **CSV compatible con Excel** (UTF-8 con BOM).

### 3.8 Noticias (`/noticias` y `/noticias/:slug`)
- **Buscador** por título, año y palabra clave.
- **Categorías flexibles** editables: `Congreso`, `Formación`, `Estancia de Investigación`, `Vinculación con el medio`, `Seminario`, `Proyecto`, `Publicación`, `Corpus`.
- Soporte de fotos **PNG/JPG** + **imagen de respaldo con logo CODOC** cuando una noticia no tiene fotografía + **reproductor embebido de YouTube** mediante enlace.

### 3.9 Contacto (`/contacto`)
- Formulario amplio y limpio (Nombre, Correo, Institución/Colegio, Motivo — incluye «Solicitud de corpus completo» —, Mensaje).
- Sin correo electrónico visible en la página. Guarda el registro en `contact_messages` y notifica automáticamente a `codoc.pucv@gmail.com`.

### 3.10 Panel de Administración (`/admin`)
- Autenticación simplificada con una sola cuenta titular compartida (`codoc.pucv@gmail.com`).
- Edición completa de: *Portada y Quiénes somos*, *Líneas + Ejemplos/Antiejemplos*, *Equipo (PNG/JPG)*, *Proyectos*, *Publicaciones y Tesis (DOI/PDF)*, *Corpus y KWIC (importador CSV/Excel)*, *Noticias (fotos + YouTube)*, *Bandeja de Contacto*, *Redes Sociales* y **Respaldo total `.zip`** (BD en JSON + carpeta con imágenes y PDFs).
