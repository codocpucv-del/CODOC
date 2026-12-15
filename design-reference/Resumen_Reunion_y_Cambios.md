# Resumen de Reunión CODOC y Lista Definitiva de Cambios

**Fuentes procesadas:** 6 audios completos transcritos con `gemini-3.5-transcribe` + tus notas de la reunión + archivos actualizados de Google Drive.

## 1. Cambios de Diseño e Identidad
- **Tipografía:** Cambiar a **Roboto** (igual que la PUCV).
- **Referencia visual principal:** **CENIA** (*Centro Nacional de Inteligencia Artificial de Chile*) por su orden limpio, portada no sobrecargada, carrusel de noticias arriba y bloques claros.
- **Header limpio:** Dejar solo **Logo CODOC + icono/escudo PUCV** al lado; **sacar** el texto `ILCL · PUCV`, **sacar** el logo duplicado de la PUCV y **no mostrar** `codoc.pucv@gmail.com`.
- **Footer:** Logos institucionales **a color** y un poco más grandes (ILCL + ANID 2026 sin duplicar escudo PUCV), más espacio para futuras redes sociales (Instagram / YouTube).

## 2. Cambios en la Portada (`Inicio`)
- **Sacar la caja del Fondecyt de Iniciación de la portada** (dejarlo en `/proyectos` para que el sitio muestre que CODOC trasciende un solo proyecto).
- **Banner principal más grande** con el **primer párrafo oficial** de *Quiénes somos* (del PDF de creación del grupo, ya subido en Drive).
- **Noticias arriba** (antes de Líneas de investigación) en **formato carrusel** con fotos reales (o imagen estándar con logo CODOC / portada PPT si no hay foto) + botón **"Ver todas las noticias"**.
- **Equipo en portada:** Los **5 integrantes en una sola fila** (solo foto compacta + nombre; al hacer clic abre su perfil detallado, sin textos largos ni correos en portada).

## 3. Cambios por Sección y Panel `/admin`
- **Quiénes somos:** Solo el primer párrafo oficial + foto (pensada para foto grupal de los 5 cuando se la tomen).
- **Líneas de investigación:** Solo líneas oficiales del grupo (usar **"lingüística de corpus y lingüística informatizada"**, NO "lingüística computacional") + bloque de **ejemplos y antiejemplos**. Las líneas personales van dentro del perfil de cada investigador.
- **Equipo y perfiles detallados:** Todas las biografías en **tercera persona**; subir fotos en **PNG y JPG**; debajo de la biografía mostrar **palabras clave / líneas personales** y **sus publicaciones con clic directo al link/DOI**. Roles: Hernán (Director/IR), Jorge y Vannia (Personal Técnico), Javier (Tesista Doctoral), Maximiliano (Tesista de Magíster).
- **Proyectos:** Solo proyectos vinculados a **CODOC** (Fondecyt 11260185 y 3230617; no proyectos externos de otros grupos).
- **Publicaciones y Tesis:** Incluir **tesis asociadas / dirigidas** como categoría propia; enlaces directos a DOI/Drive como opción principal + subida opcional de **PDFs** desde `/admin`.
- **Corpus y KWIC (cambios críticos):**
  - Público desde **3°–4° medio** hasta académicos.
  - 2 fichas de corpus (**YouTube** e **Instagram**), muestra representativa + aviso de contactar por formulario para pedir el corpus completo.
  - **Ética:** NO mostrar usuarios, canales ni títulos de noticias (solo fuente/plataforma y si es comentario o respuesta).
  - Cambiar columna central a **"Unidad de interés"**, separar filtros en **Fuente/Medio** y **Categoría funcional**, incluir **ejemplos y antiejemplos**, y soportar importación/descarga **CSV/Excel**.
- **Noticias:** Agregar **buscador** (título/año/palabra clave), categorías flexibles (sumar **Formación**, **Estancia de Investigación**, **Vinculación con el medio**), imagen estándar de respaldo con logo CODOC y soporte para **videos de YouTube embebidos**.
- **Contacto y `/admin`:** **No mostrar correo oficial** en el sitio (solo formulario amplio que guarda en `/admin` y envía notificación automática a `codoc.pucv@gmail.com`). Acceso a `/admin` simplificado con **una sola cuenta principal (`codoc.pucv@gmail.com`)** compartida por el equipo.
- **Trámite DSIC:** Alojamiento en PUCV con formularios **F-170** y **F-180** (Pedro Alfaro como responsable PUCV, Hernán contacto administrativo, Bruno responsable técnico).
