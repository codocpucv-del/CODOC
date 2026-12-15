# CODOC · Plataforma Web Oficial

Sitio web institucional, repositorio académico y laboratorio interactivo de concordancias KWIC del grupo de investigación **Comunicación Digital, Operadores y Conectores (CODOC)**, adscrito al Instituto de Literatura y Ciencias del Lenguaje (ILCL) de la Pontificia Universidad Católica de Valparaíso (PUCV).

- **Subdominio objetivo:** `https://codoc.pucv.cl` (alojamiento DSIC PUCV, formularios `F-170` y `F-180`)
- **Titularidad de cuentas (GitHub, Supabase, `/admin`):** `codoc.pucv@gmail.com`
- **Responsable administrativo / Dirección:** Dr. Hernán Robledo Nakagawa
- **Responsable técnico:** Bruno Muñoz (`bruno.munozinostroza@gmail.com`)

## Estructura del repositorio

```text
CODOC/
├── docs/
│   ├── PRODUCT.md          # Alcance funcional, secciones y reglas editoriales de la reunión
│   ├── DESIGN.md           # Sistema visual basado en codoc-prototipo-reunion + Roboto + animaciones
│   ├── ARCHITECTURE.md     # Arquitectura técnica $0 (Vite + React + Supabase + DSIC PUCV)
│   └── PLAN_MAESTRO.md     # Plan maestro definitivo de ejecución y entrega
├── supabase/
│   └── schema.sql          # Esquema PostgreSQL, políticas RLS y buckets de Storage
├── public/
│   └── assets/             # Recursos reales optimizados (logos oficiales, retratos, fotos de noticias)
└── design-reference/       # Referencia aprobada (codoc-prototipo-reunion.html) y resumen de reunión
```

## Documentación clave

1. [docs/PRODUCT.md](docs/PRODUCT.md) — Especificación completa de páginas, reglas éticas del corpus KWIC y panel `/admin`.
2. [docs/DESIGN.md](docs/DESIGN.md) — Tokens visuales fieles a `codoc-prototipo-reunion.html`, migración tipográfica a **Roboto** y coreografía de animaciones con **Framer Motion**.
3. [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Stack de producción, seguridad RLS, respaldo `.zip` y despliegue SFTP en DSIC.
4. [docs/PLAN_MAESTRO.md](docs/PLAN_MAESTRO.md) — Hoja de ruta de construcción en 3 días corridos y checklist de QA.
