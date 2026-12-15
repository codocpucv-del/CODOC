---
name: "CODOC · ILCL · PUCV"
description: "Sistema visual editorial académico e instrumental interactivo de corpus lingüístico para el grupo CODOC (PUCV)."
colors:
  navy: "#0A2647"
  navy-deep: "#071A33"
  ilcl: "#006EB6"
  codoc-teal: "#0B6079"
  codoc-teal-hover: "#0E7896"
  codoc-green: "#3A9D58"
  crimson: "#A81916"
  pucv-blue: "#1F5B8E"
  pucv-burgundy: "#A84644"
  pucv-gold: "#B4926B"
  canvas: "#FFFFFF"
  porcelain: "#F5F4EF"
  surface-subtle: "#FAFBFD"
  hover-wash: "#F1F6FB"
  ink: "#17202E"
  ink-soft: "#4B5768"
  line: "#E0E3E8"
  field-border: "#8A96A8"
  tint-navy: "#E8EFF7"
  tint-teal: "#E6F4F6"
  tint-green: "#DCFCE7"
  tint-crimson: "#FEF2F2"
typography:
  display:
    fontFamily: "Roboto, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.4rem, 5.4vw, 4.9rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.032em"
  headline:
    fontFamily: "Roboto, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.15rem, 3.6vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.09
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Roboto, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Roboto, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.62
  label:
    fontFamily: "Roboto, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.07em"
  mono:
    fontFamily: "IBM Plex Mono, Consolas, monospace"
    fontSize: "0.82rem"
    fontWeight: 500
    lineHeight: 1.5
    fontFeature: "tnum"
rounded:
  xs: "2px"
  sm: "3px"
  md: "4px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section-y: "56px"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
  button-primary-hover:
    backgroundColor: "{colors.ilcl}"
    textColor: "{colors.canvas}"
  button-teal:
    backgroundColor: "{colors.codoc-teal}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
  button-teal-hover:
    backgroundColor: "{colors.codoc-teal-hover}"
    textColor: "{colors.canvas}"
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.navy}"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
  button-outline-hover:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.canvas}"
  button-subtle:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.navy}"
    rounded: "{rounded.sm}"
    padding: "7px 13px"
  button-subtle-hover:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.ilcl}"
  input-editorial:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "9px 12px"
  chip-unit:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.navy}"
    typography: "{typography.mono}"
    rounded: "{rounded.xs}"
    padding: "4px 10px"
  chip-unit-active:
    backgroundColor: "{colors.codoc-teal}"
    textColor: "{colors.canvas}"
    typography: "{typography.mono}"
    rounded: "{rounded.xs}"
    padding: "4px 10px"
  chip-antiexample:
    backgroundColor: "{colors.crimson}"
    textColor: "{colors.canvas}"
    typography: "{typography.mono}"
    rounded: "{rounded.xs}"
    padding: "2px 10px"
  card-editorial:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "32px"
  nav-link:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "8px 10px"
  nav-link-hover:
    backgroundColor: "{colors.hover-wash}"
    textColor: "{colors.ilcl}"
---

# Design System: CODOC · ILCL · PUCV

## Overview

**Creative North Star: "El Ateneo Lingüístico Digital"**

El sistema visual de CODOC articula la autoridad editorial de una monografía universitaria de la Pontificia Universidad Católica de Valparaíso con la precisión táctil de un instrumento vivo de lingüística de corpus. Las vistas respiran mediante franjas alternadas de lienzo blanco puro y porcelana cálida separadas por filetes arquitectónicos de un píxel, permitiendo que tanto estudiantes secundarios y universitarios como evaluadores académicos lean con claridad sin fatiga visual.

La estética es deliberadamente nítida, angular y táctil. Rechaza por completo los clichés de plantillas SaaS generadas por IA: quedan prohibidas las tarjetas tipo burbuja con radios inflados, los fondos oscuros neón, las mallas de gradientes decorativos sin anclaje semántico y las sombras grises borrosas en reposo. El movimiento existe para orientar la lectura y dramatizar la evidencia empírica —desde el subrayado elástico de navegación y el revelado óptico del Campus Sausalito hasta el escenario 3D vinculado al scroll que despliega el laboratorio KWIC sobre una cinta heráldica de la PUCV— siempre bajo la curva firma `cubic-bezier(0.22, 1, 0.36, 1)` y con respeto estricto a `prefers-reduced-motion`.

**Key Characteristics:**
- **Alternancia Editorial Blanco / Porcelana:** Ritmo vertical gobernado por superficies nítidas separadas por filetes estructurales de `1px` en lugar de cajas flotantes aisladas.
- **Geometría Angular de Precisión (`2px–4px`):** Esquinas rectas suavizadas mínimamente para evocar pliegos impresos y fichas lexicográficas, reservando la geometría circular exclusivamente a controles orbitales de carrusel y retorno superior.
- **Semántica Lingüística Bicolor:** Distinción inmediata entre unidades discursivas válidas en Teal de Corpus y usos no discursivos o antiejemplos (`*unidad`) en Carmesí Rúbrica.
- **Doble Registro Tipográfico Oficial:** `Roboto` como voz institucional exigida por la norma gráfica PUCV, emparejada con `IBM Plex Mono` y cifras tabulares para concordancias KWIC, códigos Fondecyt y metadatos técnicos.
- **Coreografía Óptica Calibrada:** Micro-interacciones con barrido especular diagonal, desplazamiento direccional de flechas (`+5px`) y narrativa cinética de scroll inspirada en dirección editorial contemporánea sin sacrificar legibilidad.

## Colors

La paleta equilibra gravedad institucional universitaria, codificación funcional para análisis del discurso y calidez de papel editorial, incorporando además el trío heráldico oficial del escudo PUCV para momentos narrativos destacados.

### Primary
- **Azul Rectoría** (`colors.navy`): Voz estructural dominante del sistema. Da cuerpo a todos los titulares (`h1`–`h4`), botones primarios institucionales, cabeceras de tablas divisorias (`2px`), retratos con monograma de respaldo y selección activa de filtros globales.
- **Azul ILCL** (`colors.ilcl`): Color de acción interactiva, enlaces textuales, estados hover sobre titulares/botones primarios y anillo universal de foco accesible (`:focus-visible` de `2px`).
- **Marino Nocturno** (`colors.navy-deep`): Superficie profunda exclusiva del pie de página institucional de tres columnas, coronada por un filete superior en Carmesí Rúbrica.

### Secondary
- **Teal de Corpus** (`colors.codoc-teal`, hover en `colors.codoc-teal-hover`): Identidad propia del laboratorio CODOC. Señaliza los CTAs científicos principales (*Explorar Corpus y KWIC*, *Descargar CSV*, *Formulario de Contacto*), los chips activos de unidades lingüísticas y las etiquetas de ejemplos válidos dentro de la tabla de concordancias.
- **Carmesí Rúbrica** (`colors.crimson`): Acento editorial de alta jerarquía y alerta lingüística. Se reserva para el subrayado activo del menú (`2px`), el borde superior del footer (`3px`), el arranque de la barra de progreso de lectura y el marcado inequívoco de antiejemplos (`*unidad`) y su filtro segmentado.
- **Verde Validación** (`colors.codoc-green`): Indicador semántico positivo utilizado en el filete izquierdo (`4px`) de notificaciones toast al copiar citas APA 7 / BibTeX o descargar muestras CSV.

### Tertiary
- **Azul Heráldico PUCV** (`colors.pucv-blue`): Segunda línea del titular cinético monumental y trazo principal de la cinta orgánica SVG vinculada al scroll.
- **Burdeo Heráldico PUCV** (`colors.pucv-burgundy`): Énfasis léxico en titulares cinéticos (*discursiva*) y contrapunto cálido en las miras arquitectónicas (`+`) y trazos heráldicos.
- **Dorado Heráldico PUCV** (`colors.pucv-gold`): Hilo secundario de la cinta SVG del escenario KWIC y acento de regla divisoria heráldica.

### Neutral
- **Lienzo Blanco** (`colors.canvas`): Fondo base de lectura, interior de tarjetas, campos de formulario, placa portadora de logos oficiales en el footer y filas impares/en reposo.
- **Porcelana Editorial** (`colors.porcelain`): Superficie cálida alternada para secciones de portada (Noticias, Equipo), barras de herramientas KWIC, rieles laterales de filtros y botones sutiles.
- **Papel Técnico** (`colors.surface-subtle`): Franja inferior de paginación y recuento en tablas de datos; complementada por **Aguada Cobalto** (`colors.hover-wash`) para el hover suave de filas KWIC y enlaces de navegación.
- **Tinta Principal** (`colors.ink`) y **Tinta Secundaria** (`colors.ink-soft`): Par de lectura de alto contraste; la tinta principal sostiene párrafos y contextos derechos KWIC, mientras la secundaria atiende contextos izquierdos, pies de foto, conteos y migas de pan.
- **Filete Editorial** (`colors.line`) y **Borde de Campo** (`colors.field-border`): Trazos estructurales de `1px` para divisiones de sección, grillas colapsadas y contornos de inputs en reposo.
- **Tintes Semánticos** (`colors.tint-navy`, `colors.tint-teal`, `colors.tint-green`, `colors.tint-crimson`): Lavados luminosos para etiquetas de líneas de investigación, resaltado de fila KWIC seleccionada y selección nativa de texto (`::selection`).

### Named Rules
**The Rubric Restraint Rule.** Carmesí Rúbrica (`colors.crimson`) jamás se utiliza como fondo de secciones grandes ni en botones genéricos: su aparición está restringida a trazos de rúbrica (`2px–3px`) y a la marcación científica de antiejemplos (`*unidad`).

**The Full-Color Crest Plaque Rule.** Los logotipos institucionales (CODOC, ILCL 50 años y ANID) nunca se re-colorean en monocromo blanco sobre fondos oscuros; sobre el footer Marino Nocturno deben descansar dentro de una placa blanca nítida (`colors.canvas`) que preserve sus colores oficiales.

**The Heraldic Stage Rule.** El trío heráldico (`colors.pucv-blue`, `colors.pucv-burgundy`, `colors.pucv-gold`) pertenece exclusivamente a las piezas narrativas y divisorias arquitectónicas de marca PUCV, sin mezclarse con los estados semánticos de la tabla KWIC.

## Typography

**Display Font:** Roboto (con respaldo `Segoe UI, system-ui, -apple-system, sans-serif`)
**Body Font:** Roboto (con respaldo `Segoe UI, system-ui, -apple-system, sans-serif`)
**Label/Mono Font:** IBM Plex Mono (con respaldo `Consolas, monospace`)

**Character:** `Roboto` cumple el mandato normativo institucional de la PUCV pero adquiere porte editorial mediante pesos firmes (`700`), tracking negativo controlado (`-0.02em` a `-0.032em`) e interlineados cerrados en titulares frente a cuerpos aireados (`1.62–1.72`). `IBM Plex Mono` introduce rigor empírico de laboratorio en cuanto aparece un dato de corpus, un marcador discursivo o un contador.

### Hierarchy
- **Display** (`700`, `clamp(2.4rem, 5.4vw, 4.9rem)`, `line-height: 1.06`, `letter-spacing: -0.032em`): Declaraciones cinéticas monumentales de dos líneas vinculadas al scroll en portada (*Forma, contexto / y función discursiva*).
- **Headline** (`700`, `clamp(2.15rem, 3.6vw, 3.25rem)` en Hero y `clamp(1.9rem, 3vw, 2.6rem)` en interiores, `line-height: 1.09–1.12`, `letter-spacing: -0.025em`): Titular principal `h1` de cada ruta en Azul Rectoría.
- **Title** (`700`, `clamp(1.6rem, 2.5vw, 2.2rem)`, `line-height: 1.18`, `letter-spacing: -0.02em`): Encabezados `h2` de sección acompañados en escritorio por una acción secundaria alineada a su línea base. Subtítulos de tarjeta `h3` operan entre `0.98rem` (Equipo) y `1.28rem` (Líneas).
- **Body** (`400`, `1rem` general y `1.03rem–1.06rem` en entradillas, `line-height: 1.62–1.72`): Prosa académica con ancho de lectura controlado entre `66ch` y `74ch`.
- **Label** (`700`, `0.72rem–0.75rem`, `letter-spacing: 0.06em–0.11em`, `uppercase`): Etiquetas de líneas de investigación, encabezados de columnas KWIC, rótulos de filtros y títulos de columna en el footer.
- **Mono** (`500–600`, `0.82rem` en celdas KWIC y `0.75rem` en chips/pies técnicos, `tabular-nums`): Concordancias alineadas alrededor de la unidad central, chips de unidades rápidas, paginadores (`01 / 05`), identificadores de plataforma (`YouTube`, `Instagram`) y códigos bibliográficos.

### Named Rules
**The Mono-For-Evidence Rule.** `IBM Plex Mono` se aplica únicamente a evidencia lingüística, unidades del corpus, contadores tabulares y metadatos técnicos; nunca a párrafos narrativos ni titulares editoriales.

**The Tabular Metrics Rule.** Todo año de publicación, conteo de filtros (`Artículo (14)`), índice de carrusel (`01 / 04`) y paginador de concordancias debe activar `font-variant-numeric: tabular-nums` para evitar saltos horizontales al filtrar en vivo.

## Layout

El sistema emplea un contenedor fluido amplio (`.codoc-container`) con ancho máximo de `1460px` (`--max-w`) y márgenes laterales elásticos `clamp(20px, 3vw, 44px)`, calibrado para aprovechar monitores académicos de escritorio —especialmente la vista dividida de concordancias KWIC— sin generar columnas de texto desbocadas gracias a los límites explícitos de `66ch–74ch` en prosa.

- **Ritmo Vertical por Bandas:** Las páginas se estructuran en secciones a ancho completo con relleno vertical de `56px` a `64px` (`py-14 lg:py-16`), divididas por `1px solid #E0E3E8` y alternando fondos `colors.canvas` y `colors.porcelain`.
- **Grillas Canónicas:**
  - **Hero Lado a Lado (`12 columnas`):** `6 + 6` en escritorio (`lg:grid-cols-12`, `items-stretch`, `gap-10 xl:gap-12`) igualando al píxel la altura de la columna editorial y el marco fotográfico del Campus Sausalito.
  - **Matriz Editorial Colapsada (Líneas de Investigación):** Grilla `md:grid-cols-2` sin huecos externos, rematada por un filete superior de `2px` en Azul Rectoría y divisores internos `1px` (`divide-x` / `divide-y`).
  - **Directorio 5 en Línea (Equipo en Portada):** `grid-cols-2 sm:grid-cols-3 lg:grid-cols-5` con `gap-5`, retratos `aspect-square` y `object-position` calibrado individualmente por investigador para preservar el encuadre facial.
  - **Riel de Filtros + Archivo (`/publicaciones`):** Layout asimétrico `lg:grid-cols-[270px_1fr]` con panel izquierdo fijo (`lg:sticky lg:top-24`) en porcelana.
  - **Mesa Dividida KWIC:** `lg:grid-cols-[1.55fr_0.85fr]` que mantiene simultáneamente a la vista la tabla de concordancias a la izquierda y el inspector morfosintáctico/pragmático a la derecha.
  - **Escenario Sticky de Scroll (`PucvRibbonExpandStage`):** En escritorio (`lg:block`, cuando no hay `reduced-motion`), pista de `185vh` con cámara sticky `top-[74px]` que expande progresivamente el laboratorio KWIC desde `scale(0.54)` con perspectiva 3D hasta el `100%` interactivo; en móvil y bajo `prefers-reduced-motion` colapsa limpiamente a un bloque estático directo.

## Elevation & Depth

El sistema es **plano en reposo por capas tonales y elevado por estado**. La jerarquía cotidiana proviene del contraste limpio entre Blanco y Porcelana y de los filetes `1px` (`colors.line`), no de tarjetas permanentemente flotantes. Cuando aparece una sombra, siempre está teñida con pigmento Azul Rectoría (`rgba(10, 38, 71, ...)`) o Azul ILCL (`rgba(0, 110, 182, ...)`) —jamás negro puro salvo sobre el footer nocturno— para simular luz natural sobre papel satinado.

### Shadow Vocabulary
- **Masthead Scroll** (`box-shadow: 0 10px 28px rgba(10, 38, 71, 0.08)`): Se activa en el encabezado sticky únicamente al superar `14px` de desplazamiento vertical, acompañado de `backdrop-filter: blur(12px)` sobre `rgba(255, 255, 255, 0.95)`.
- **KWIC Instrument Resting** (`box-shadow: 0 8px 28px rgba(10, 38, 71, 0.06)`): Sombra ambiental mínima reservada al contenedor del laboratorio KWIC y al mando circular del carrusel (`0 4px 14px rgba(10, 38, 71, 0.06)`).
- **Editorial Stage Resting & Hover** (`0 12px 32px rgba(10, 38, 71, 0.07)` → `0 18px 42px rgba(10, 38, 71, 0.11)`): Lámina fotográfica arquitectónica rígida sobre retícula con movimiento Ken Burns editorial ultra lento (`18s`, GPU-only, sin inclinación 3D ni seguimiento del cursor) y visor Lightbox a pantalla completa.
- **Card Hover Lift** (`box-shadow: 0 14px 30px rgba(10, 38, 71, 0.10)`): Respuesta al pasar el cursor sobre tarjetas de Equipo o Noticias junto con `translateY(-6px)` y cambio de borde a Azul ILCL.
- **Tinted CTA Glow** (`0 10px 24px rgba(0, 110, 182, 0.28)` para ILCL / `0 10px 26px rgba(11, 96, 121, 0.34)` para Teal): Resplandor direccional al elevar botones principales (`translateY(-2px)`).
- **Accessible Focus Ring** (`box-shadow: 0 0 0 3px rgba(0, 110, 182, 0.12)` en inputs y `outline: 2px solid #006EB6` con `outline-offset: 2px` global): Señal inequívoca de foco por teclado.

### Named Rules
**The Flat-At-Rest Rule.** Las tarjetas de contenido, filas y paneles laterales permanecen planos sobre su filete `1px` en reposo; la sombra y la traslación vertical aparecen solo como respuesta física a hover, scroll o foco, con la única excepción del marco fotográfico Hero y el instrumento KWIC.

**The Navy-Tinted Shadow Rule.** Sobre superficies claras, toda sombra debe teñirse con `rgba(10, 38, 71, α)` o el color del CTA activo; quedan prohibidas las sombras grises neutras (`rgba(0,0,0,α)`) sobre lienzo blanco o porcelana.

## Shapes

El lenguaje formal sustituye la redondez genérica de la web comercial por cortes rectos de inspiración editorial:
- **Micro-radio Técnico (`2px`, `rounded.xs`):** Badges internos de unidad KWIC, etiquetas de categoría en líneas de investigación, pastilla activa dentro de controles segmentados y ventana interior de fotografías enmarcadas.
- **Radio de Control Editorial (`3px`, `rounded.sm`):** Estándar universal para botones `.btn-editorial`, inputs y selectores `.field-editorial`, enlaces del menú superior, chips de tipo de publicación y notificaciones toast.
- **Radio de Contenedor (`4px`, `rounded.md`):** Tarjetas de integrantes, contenedor maestro del laboratorio KWIC, rieles de filtro, placa blanca de logotipos en el footer y paspartú exterior (`p-2 bg-white`) de `EditorialImageStage`.
- **Excepción Orbital (`9999px`, `rounded.pill`):** Reservada estrictamente a controles de transporte espacial (cápsula de mandos anterior/siguiente/pausa del carrusel de noticias y botón flotante *Volver arriba*).
- **Trazos de Acento Asimétricos:** Bordes superiores o izquierdos de mayor calibre comunican jerarquía sin encerrar cajas pesadas: `2px` superior en grillas de investigación (con barra animada `scaleX` en Teal al hacer hover), `3px` carmesí en barra de lectura y coronamiento del footer, y `4px` verde a la izquierda de los toasts.

## Components

Los componentes responden con precisión táctil e inmediata: micro-elevación controlada, barrido de luz diagonal y física de resorte rápida en indicadores compartidos.

### Buttons
- **Shape:** Esquinas editoriales firmes (`3px` de radio) con tipografía `0.92rem` en peso `600` y espacio interno `11px 20px` (`7px 13px` y `0.84rem` en la variante sutil).
- **Primary & Teal:** `button-primary` viste Azul Rectoría con texto blanco y vira a Azul ILCL en hover; `button-teal` viste Teal de Corpus para acciones empíricas/KWIC y se ilumina a `#0E7896`.
- **Hover / Focus / Active:** Elevación `translateY(-2px)`, barrido especular diagonal (`linear-gradient(110deg, ...)` que cruza de `-135%` a `135%` en `600ms`), empuje horizontal de iconos `.arrow-nudge` (`translateX(5px)` en `240ms`) y compresión táctil `scale(0.97)` en `:active`.
- **Outline, Subtle & Glass:** `button-outline` usa fondo blanco con borde `1px` Azul Rectoría e invierte a fondo marino lleno en hover; `button-subtle` descansa en Porcelana con borde `colors.line` y perfila borde/texto en Azul ILCL al pasar el cursor; `.btn-editorial-glass` sirve sobre fotografías oscuras con `backdrop-filter: blur(8px)`.

### Chips
- **Style:** Dos familias complementarias: chips monoespaciados de unidades KWIC (`2px` de radio, `IBM Plex Mono`, `0.75rem`, fondo blanco con borde `colors.line`) y chips tabulares de categorías de publicación (`3px` de radio, fondo Porcelana con conteo en vivo).
- **State:** En KWIC, el estado activo tiñe el chip en Teal de Corpus (`Todas` en Azul Rectoría); en Publicaciones y en el selector *Todos / Solo ejemplos / Solo antiejemplos*, una pastilla compartida de Framer Motion (`layoutId`, resorte `stiffness: 420, damping: 32`) se desliza detrás del rótulo activo, cambiando a Carmesí Rúbrica cuando se filtra *Solo antiejemplos*.

### Cards / Containers
- **Corner Style:** `4px` de radio en tarjetas independientes (Equipo, Noticias, Filtros) y `0px` en celdas de matriz colapsada (Líneas de investigación).
- **Background & Border:** Fondo `colors.canvas` delimitado por `1px solid #E0E3E8`. En `EditorialImageStage`, la fotografía lleva un paspartú blanco de `8px` (`p-2`) y pie de foto técnico bilateral.
- **Shadow & Motion Strategy:** Planas en reposo; en hover suben `-6px` (`-1.5` en escala Tailwind), cambian su filete a Azul ILCL, despliegan sombra marina suave y aplican zoom óptico `scale(1.05)` sobre el retrato en `500ms`.

### Inputs / Fields
- **Style:** Clase `.field-editorial` con radio de `3px`, borde `1px solid #CBD5E1`, fondo blanco, texto `0.9rem` (`padding: 9px 12px`, `pl-9` cuando aloja icono de lupa izquierdo) y cursor de texto (`caret-color`) en Azul ILCL.
- **Focus:** Transición en `160ms` que sustituye el borde gris por Azul ILCL y proyecta un halo concéntrico de `3px` (`rgba(0, 110, 182, 0.12)`).

### Navigation
- **Masthead Sticky:** Barra superior `sticky top-0 z-[90]` en blanco translúcido (`95%` + `blur(12px)`) con borde inferior `1px`. A la izquierda exhibe únicamente el logotipo oficial CODOC a escala protagonista (`62px` de alto en reposo, compactándose suavemente a `52px` al hacer scroll), sin duplicar el escudo PUCV ni exponer accesos administrativos.
- **Enlaces y Subrayado Compartido:** Nueve rutas en `0.9rem`: en reposo usan peso `500` con lavado hover `#F1F6FB` y texto Azul ILCL; la ruta activa pasa a `700` en Azul Rectoría y recibe el subrayado elástico `layoutId="activeNavUnderline"` (`2px` de alto en Carmesí Rúbrica, `stiffness: 380, damping: 32`). En móvil (`<1024px`) colapsa a un botón `Menú` en Porcelana que despliega un cajón vertical con borde activo izquierdo carmesí.

### KWIC Concordance Explorer (Signature Component)
- **Estructura:** Instrumento insignia de CODOC con barra superior en Porcelana (buscador, selectores de Fuente y Categoría funcional, exportación CSV compatible con Excel con BOM UTF-8), sub-barra de unidades frecuentes + conmutador animado de antiejemplos, y cuerpo dividido `1.55fr / 0.85fr` navegable con flechas `ArrowUp` / `ArrowDown`.
- **Codificación Visual:** La tabla en `IBM Plex Mono` alinea el contexto izquierdo a la derecha en tinta suave, centra la **Unidad de interés** como badge sólido (`#0B6079` ejemplo válido, `#0A2647` con `scale(1.05)` al seleccionarse, `#A81916` si es antiejemplo `*unidad`) y despliega el contexto derecho en tinta principal, sincronizando al instante el panel derecho de inspección sintáctica y pragmática con opción de copiado citado.

## Do's and Don'ts

### Do:
- **Do** alternar secciones entre Lienzo Blanco (`#FFFFFF`) y Porcelana Editorial (`#F5F4EF`) separadas por filetes `1px solid #E0E3E8` para sostener el ritmo de lectura académica.
- **Do** mantener los radios dentro del rango angular `2px–4px` en toda la interfaz, reservando `9999px` exclusivamente a los mandos circulares del carrusel y al botón flotante *Volver arriba*.
- **Do** utilizar `IBM Plex Mono` con `tabular-nums` en toda concordancia KWIC, etiqueta de unidad lingüística, contador numérico y año de publicación.
- **Do** codificar siempre los ejemplos discursivos válidos con Teal de Corpus (`#0B6079`) y los antiejemplos precedidos por asterisco (`*unidad`) con Carmesí Rúbrica (`#A81916`).
- **Do** aplicar la curva firma `cubic-bezier(0.22, 1, 0.36, 1)` en revelados y transiciones editoriales, garantizando un camino limpio sin desplazamientos ni trampas de scroll cuando `prefers-reduced-motion: reduce` está activo.

### Don't:
- **Don't** introducir tarjetas con esquinas muy redondeadas (`12px–24px`), fondos oscuros tipo dashboard SaaS, ni gradientes decorativos ajenos a la barra de lectura de `3px` o a la cinta heráldica PUCV.
- **Don't** mostrar enlaces a `/admin`, correos electrónicos en texto plano ni duplicar el escudo PUCV en el encabezado superior o el pie de página público.
- **Don't** colocar los logotipos oficiales de CODOC, ILCL 50 años o ANID en versión monocroma invertida; deben conservar sus colores originales sobre superficie blanca.
- **Don't** usar sombras negras o grises neutras sobre superficies claras ni elevar tarjetas con sombra pesada cuando están en reposo.
- **Don't** emplear `IBM Plex Mono` en titulares o párrafos de lectura corrida, ni sustituir `Roboto` como familia tipográfica institucional del sitio.
