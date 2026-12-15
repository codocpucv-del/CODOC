import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  FileText,
  Images,
  Link2,
  Maximize2,
  X,
} from 'lucide-react';
import { useCodoc } from '../context/CodocContext';
import { EDITORIAL_EASE, EXIT_EASE, Reveal } from '../components/MotionPrimitives';
import { sanitizeHref, toSafeYoutubeEmbed } from '../utils/security';

function formatSpanishDate(iso: string): string {
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return iso;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return new Intl.DateTimeFormat('es-CL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function estimateReadingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 210));
}

export const NewsDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { db, isAdminAuthenticated, showToast } = useCodoc();

  const rawItem = db.news.find((n) => n.slug === slug);
  const item =
    rawItem && (rawItem.isPublished !== false || isAdminAuthenticated) ? rawItem : undefined;

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [primaryOrientation, setPrimaryOrientation] = useState<'portrait' | 'landscape' | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const gallery = useMemo(() => {
    if (!item) return [];
    const urls: string[] = [];
    if (item.imageUrl) urls.push(item.imageUrl);
    if (item.galleryUrls?.length) {
      for (const g of item.galleryUrls) {
        if (g && !urls.includes(g)) urls.push(g);
      }
    }
    return urls;
  }, [item]);

  const relatedNews = useMemo(() => {
    return db.news
      .filter((n) => n.slug !== slug && n.isPublished !== false)
      .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate))
      .slice(0, 4);
  }, [db.news, slug]);

  // Reinicia detección de orientación al cambiar de noticia
  useEffect(() => {
    setPrimaryOrientation(null);
    setLightboxIdx(null);
  }, [slug]);

  const openLightbox = (idx: number, triggerEl?: HTMLElement | null) => {
    triggerRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
    setLightboxIdx(idx);
  };

  const closeLightbox = () => {
    setLightboxIdx(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      showToast('Enlace de la noticia copiado al portapapeles');
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      showToast('No se pudo copiar el enlace automáticamente');
    }
  };

  useEffect(() => {
    document.title = item
      ? `${item.title} — CODOC · ILCL · PUCV`
      : '404 — Noticia no encontrada · CODOC · ILCL · PUCV';
  }, [item]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
        return;
      }
      if (e.key === 'ArrowRight' && gallery.length > 1) {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % gallery.length));
        return;
      }
      if (e.key === 'ArrowLeft' && gallery.length > 1) {
        setLightboxIdx((i) => (i === null ? null : (i - 1 + gallery.length) % gallery.length));
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, gallery.length]);

  if (!item) {
    return (
      <section className="py-16 bg-white border-b border-[#E0E3E8]">
        <div className="codoc-container">
          <div className="max-w-2xl border border-[#E0E3E8] border-t-[3px] border-t-[#A81916] bg-[#F5F4EF]/65 p-8 rounded-[4px]">
            <span className="font-mono-tech text-xs font-semibold text-[#A81916] uppercase tracking-[0.08em]">
              Error 404
            </span>
            <h1 className="text-2xl font-bold text-[#0A2647] mt-1 mb-3">Noticia no encontrada</h1>
            <p className="text-sm text-[#4B5768] mb-6">
              La publicación solicitada no existe o no se encuentra disponible públicamente.
            </p>
            <Link to="/noticias" className="btn-editorial btn-editorial-primary">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Volver a Noticias
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const embedUrl = toSafeYoutubeEmbed(item.youtubeUrl);
  const safePdfUrl = sanitizeHref(item.pdfUrl);
  const safeExternalUrl = sanitizeHref(item.externalUrl);
  const formattedDate = formatSpanishDate(item.publishedDate);
  const readingMinutes = estimateReadingMinutes(`${item.summary} ${item.body}`);
  const paragraphs = item.body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const isSinglePortrait = gallery.length === 1 && primaryOrientation === 'portrait';
  const hasMultiGallery = gallery.length >= 2;

  return (
    <>
      <article className="bg-white border-b border-[#E0E3E8]">
        {/* Banda editorial superior a ancho completo codoc-container */}
        <header className="bg-[#F5F4EF]/70 border-b border-[#E0E3E8] py-8 lg:py-11">
          <div className="codoc-container">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (window.history.length > 1) {
                      navigate(-1);
                    } else {
                      navigate('/noticias');
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 lg:px-3 py-2 lg:py-1.5 min-h-[40px] lg:min-h-[34px] text-xs font-semibold text-[#0A2647] bg-white border border-[#E0E3E8] rounded-[3px] hover:border-[#006EB6] hover:text-[#006EB6] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  Volver
                </button>
                <nav aria-label="Ruta de navegación" className="text-xs text-[#4B5768]">
                  <ol className="flex flex-wrap items-center gap-2">
                    <li>
                      <Link to="/" className="text-[#006EB6] hover:underline">
                        Inicio
                      </Link>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li>
                      <Link to="/noticias" className="text-[#006EB6] hover:underline">
                        Noticias
                      </Link>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li aria-current="page" className="text-[#17202E] font-medium truncate max-w-[42ch]">
                      {item.title}
                    </li>
                  </ol>
                </nav>
              </div>
            </div>

            <Reveal immediate>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-[0.07em] rounded-[2px] bg-[#0B6079] text-white">
                    {item.category}
                  </span>
                  <time
                    dateTime={item.publishedDate}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5768]"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#0B6079]" aria-hidden="true" />
                    {formattedDate}
                  </time>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#4B5768] tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#0B6079]" aria-hidden="true" />
                    {readingMinutes} min de lectura
                  </span>
                  {gallery.length > 1 && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#4B5768] tabular-nums">
                      <Images className="w-3.5 h-3.5 text-[#0B6079]" aria-hidden="true" />
                      {gallery.length} fotografías
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3.5 lg:px-3 py-2 lg:py-1.5 min-h-[40px] lg:min-h-[34px] text-xs font-semibold text-[#0A2647] bg-white border border-[#E0E3E8] rounded-[3px] hover:border-[#006EB6] hover:text-[#006EB6] transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#166534]" aria-hidden="true" />
                      Enlace copiado
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Copiar enlace
                    </>
                  )}
                </button>
              </div>

              <h1 className="text-[clamp(1.9rem,3.1vw,2.75rem)] font-bold text-[#0A2647] leading-[1.15] tracking-[-0.02em] max-w-[34ch] mb-4">
                {item.title}
              </h1>
              <p className="text-[1.08rem] sm:text-[1.15rem] text-[#334155] leading-relaxed max-w-[78ch]">
                {item.summary}
              </p>
            </Reveal>
          </div>
        </header>

        {/* Cuerpo principal 12 columnas: 8 cols contenido + 4 cols sidebar editorial */}
        <div className="codoc-container py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-start">
            {/* COLUMNA PRINCIPAL (8 columnas) */}
            <div className="lg:col-span-8 min-w-0 space-y-8">
              {/* CASO A: Galería múltiple (2+ fotos) — Díptico / Mosaico editorial respetando proporción real */}
              {hasMultiGallery && (
                <section aria-label="Fotografías de la noticia" className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    {/* Foto principal (respeta retrato sin recortar violentamente) */}
                    <button
                      type="button"
                      onClick={(e) => openLightbox(0, e.currentTarget)}
                      aria-label={`Ampliar fotografía principal de ${item.title}`}
                      className="sm:col-span-7 relative group border border-[#E0E3E8] bg-[#F5F4EF] p-2 rounded-[4px] overflow-hidden cursor-zoom-in text-left"
                    >
                      <div className="h-[360px] sm:h-[460px] w-full overflow-hidden bg-[#0A2647]/5 flex items-center justify-center rounded-[2px]">
                        <img
                          src={gallery[0]}
                          alt={item.title}
                          onLoad={(e) => {
                            const img = e.currentTarget;
                            setPrimaryOrientation(
                              img.naturalHeight > img.naturalWidth ? 'portrait' : 'landscape'
                            );
                          }}
                          className="w-full h-full object-contain transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
                        />
                      </div>
                      <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold bg-[#0A2647]/85 text-white rounded-[2px] opacity-90 group-hover:opacity-100">
                        <Maximize2 className="w-3 h-3" aria-hidden="true" />
                        Ver completa
                      </span>
                    </button>

                    {/* Columna derecha del mosaico: foto(s) complementaria(s) */}
                    <div
                      className={`sm:col-span-5 grid gap-3 ${
                        gallery.length >= 3 ? 'grid-rows-2' : 'grid-rows-1'
                      }`}
                    >
                      {gallery.slice(1, 3).map((imgSrc, subIdx) => {
                        const realIdx = subIdx + 1;
                        const remaining = gallery.length - 3;
                        const isLastWithMore = subIdx === 1 && remaining > 0;
                        return (
                          <button
                            key={`${imgSrc}-${realIdx}`}
                            type="button"
                            onClick={(e) => openLightbox(realIdx, e.currentTarget)}
                            aria-label={`Ampliar fotografía ${realIdx + 1} de ${gallery.length}`}
                            className="relative group border border-[#E0E3E8] bg-[#F5F4EF] p-2 rounded-[4px] overflow-hidden cursor-zoom-in text-left"
                          >
                            <div
                              className={`w-full overflow-hidden bg-[#0A2647]/5 flex items-center justify-center rounded-[2px] ${
                                gallery.length >= 3
                                  ? 'h-[214px]'
                                  : 'h-auto max-h-[340px] sm:h-[460px] sm:max-h-none'
                              }`}
                            >
                              <img
                                src={imgSrc}
                                alt={`${item.title} — fotografía ${realIdx + 1}`}
                                loading="lazy"
                                className="w-full h-full object-contain transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                              />
                            </div>
                            {isLastWithMore ? (
                              <span className="absolute inset-2 bg-[#071A33]/65 text-white font-bold text-sm flex items-center justify-center rounded-[2px]">
                                +{remaining} fotos más
                              </span>
                            ) : (
                              <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold bg-[#0A2647]/80 text-white rounded-[2px]">
                                {realIdx + 1}/{gallery.length}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <p className="text-xs text-[#4B5768]">
                    Haz clic en cualquier fotografía para abrirla en el visor a pantalla completa.
                  </p>
                </section>
              )}

              {/* CASO B: Una sola fotografía — Adaptativa (retrato lado a lado con texto / horizontal a todo ancho) */}
              {gallery.length === 1 && (
                isSinglePortrait ? (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
                    <div className="md:col-span-5">
                      <button
                        type="button"
                        onClick={(e) => openLightbox(0, e.currentTarget)}
                        aria-label={`Ampliar fotografía de ${item.title}`}
                        className="relative block w-full text-left border border-[#E0E3E8] bg-[#F5F4EF] p-2 rounded-[4px] cursor-zoom-in group"
                      >
                        <div className="w-full max-h-[540px] overflow-hidden bg-[#0A2647]/5 flex items-center justify-center rounded-[2px]">
                          <img
                            src={gallery[0]}
                            alt={item.title}
                            className="w-full h-auto max-h-[540px] object-contain transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
                          />
                        </div>
                        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold bg-[#0A2647]/85 text-white rounded-[2px]">
                          <Maximize2 className="w-3 h-3" aria-hidden="true" />
                          Ampliar
                        </span>
                      </button>
                    </div>

                    <div className="md:col-span-7 space-y-4 text-[1.03rem] leading-[1.82] text-[#17202E]">
                      {paragraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => openLightbox(0, e.currentTarget)}
                    aria-label={`Ampliar fotografía principal de ${item.title}`}
                    className="relative block w-full text-left border border-[#E0E3E8] bg-[#F5F4EF] p-2 rounded-[4px] cursor-zoom-in group"
                  >
                    <div className="w-full max-h-[540px] overflow-hidden bg-[#0A2647]/5 flex items-center justify-center rounded-[2px]">
                      <img
                        src={gallery[0]}
                        alt={item.title}
                        onLoad={(e) => {
                          const img = e.currentTarget;
                          setPrimaryOrientation(
                            img.naturalHeight > img.naturalWidth ? 'portrait' : 'landscape'
                          );
                        }}
                        className="w-full h-auto max-h-[540px] object-contain transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
                      />
                    </div>
                    <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold bg-[#0A2647]/85 text-white rounded-[2px]">
                      <Maximize2 className="w-3 h-3" aria-hidden="true" />
                      Ver en alta resolución
                    </span>
                  </button>
                )
              )}

              {/* Video embebido (privacy-enhanced youtube-nocookie) */}
              {embedUrl && (
                <div className="aspect-video border border-[#E0E3E8] rounded-[4px] overflow-hidden bg-[#0A2647]">
                  <iframe
                    src={embedUrl}
                    title={item.title}
                    className="w-full h-full"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    sandbox="allow-scripts allow-same-origin allow-presentation"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}

              {/* Cuerpo de texto principal (cuando no se mostró ya al lado de una foto vertical única) */}
              {!isSinglePortrait && (
                <div className="space-y-4 text-[1.05rem] leading-[1.82] text-[#17202E] max-w-[72ch]">
                  {paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              )}

              {/* Galería completa cuando hay 4 o más fotos */}
              {gallery.length > 3 && (
                <div className="pt-4 border-t border-[#E0E3E8]">
                  <h2 className="text-xs font-bold uppercase tracking-[0.09em] text-[#0A2647] mb-3 tabular-nums">
                    Todas las fotografías ({gallery.length})
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {gallery.map((imgSrc, idx) => (
                      <button
                        key={`${imgSrc}-${idx}`}
                        type="button"
                        onClick={(e) => openLightbox(idx, e.currentTarget)}
                        aria-label={`Abrir fotografía ${idx + 1} de ${gallery.length} en el visor`}
                        className="aspect-[4/3] overflow-hidden border border-[#E0E3E8] bg-[#F5F4EF] p-1 rounded-[3px] cursor-zoom-in group"
                      >
                        <img
                          src={imgSrc}
                          alt={`${item.title} — fotografía ${idx + 1}`}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Volver al listado */}
              <div className="pt-6 border-t border-[#E0E3E8] flex flex-wrap items-center justify-between gap-3">
                <Link to="/noticias" className="btn-editorial btn-editorial-outline">
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Volver a todas las noticias
                </Link>
                <Link to="/contacto" className="text-xs font-semibold text-[#006EB6] hover:underline">
                  ¿Consultas sobre esta actividad? Escríbenos →
                </Link>
              </div>
            </div>

            {/* BARRA LATERAL EDITORIAL STICKY (4 columnas) */}
            <aside aria-label="Detalles y noticias relacionadas" className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              {/* 1. Documentos y enlaces oficiales (si existen) */}
              {(safePdfUrl || safeExternalUrl) && (
                <div className="border border-[#E0E3E8] border-t-[3px] border-t-[#0B6079] bg-[#F5F4EF]/80 p-5 rounded-[4px] space-y-3">
                  <h2 className="text-xs font-bold uppercase tracking-[0.09em] text-[#0A2647]">
                    Material y enlaces de la actividad
                  </h2>
                  <div className="flex flex-col gap-2.5">
                    {safePdfUrl && (
                      <a
                        href={safePdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-editorial btn-editorial-teal text-sm w-full justify-center"
                      >
                        <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.pdfLabel || 'Descargar documento PDF'}</span>
                      </a>
                    )}
                    {safeExternalUrl && (
                      <a
                        href={safeExternalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-editorial btn-editorial-outline bg-white text-sm w-full justify-center"
                      >
                        Sitio oficial del evento
                        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* 2. Ficha editorial rápida */}
              <div className="border border-[#E0E3E8] border-t-[3px] border-t-[#0A2647] bg-white p-5 rounded-[4px]">
                <h2 className="text-xs font-bold uppercase tracking-[0.09em] text-[#0A2647] mb-3.5">
                  Ficha de la publicación
                </h2>
                <dl className="space-y-2.5 text-xs">
                  <div className="flex items-start justify-between gap-3 pb-2.5 border-b border-[#E0E3E8]">
                    <dt className="text-[#4B5768]">Categoría</dt>
                    <dd className="font-semibold text-[#0B6079] text-right">{item.category}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-3 pb-2.5 border-b border-[#E0E3E8]">
                    <dt className="text-[#4B5768]">Fecha</dt>
                    <dd className="font-semibold text-[#0A2647] text-right">{formattedDate}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-3 pb-2.5 border-b border-[#E0E3E8]">
                    <dt className="text-[#4B5768]">Grupo</dt>
                    <dd className="font-semibold text-[#0A2647] text-right">CODOC · ILCL · PUCV</dd>
                  </div>
                  {gallery.length > 0 && (
                    <div className="flex items-start justify-between gap-3">
                      <dt className="text-[#4B5768]">Registro visual</dt>
                      <dd className="font-semibold text-[#0A2647] text-right tabular-nums">
                        {gallery.length} {gallery.length === 1 ? 'fotografía' : 'fotografías'}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* 3. Otras noticias recientes */}
              {relatedNews.length > 0 && (
                <div className="border border-[#E0E3E8] bg-white p-5 rounded-[4px]">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h2 className="text-xs font-bold uppercase tracking-[0.09em] text-[#0A2647]">
                      Otras noticias recientes
                    </h2>
                    <Link
                      to="/noticias"
                      className="text-[11px] font-semibold text-[#006EB6] hover:underline inline-flex items-center gap-0.5"
                    >
                      Ver todas
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="divide-y divide-[#E0E3E8]">
                    {relatedNews.map((rel) => (
                      <Link
                        key={rel.id}
                        to={`/noticias/${rel.slug}`}
                        className="group py-3 first:pt-0 last:pb-0 flex items-start gap-3"
                      >
                        <div className="w-16 h-16 rounded-[3px] overflow-hidden border border-[#E0E3E8] bg-[#0A2647] shrink-0 flex items-center justify-center">
                          {rel.imageUrl ? (
                            <img
                              src={rel.imageUrl}
                              alt=""
                              loading="lazy"
                              style={{ objectPosition: rel.imagePosition || 'center 22%' }}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <img
                              src="./assets/codoc_logo.svg"
                              alt=""
                              className="w-9 h-9 object-contain opacity-90"
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="block text-[10px] font-bold uppercase tracking-[0.06em] text-[#0B6079]">
                            {rel.category} · {rel.publishedDate}
                          </span>
                          <p className="text-xs font-bold text-[#0A2647] leading-snug mt-0.5 line-clamp-2 group-hover:text-[#006EB6] transition-colors">
                            {rel.title}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </article>

      {/* Lightbox Modal Accesible con focus trap y navegación por teclado */}
      <AnimatePresence>
        {lightboxIdx !== null && gallery[lightboxIdx] && (
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[220] bg-[#071A33]/92 backdrop-blur-sm flex items-center justify-center p-4 overscroll-contain"
            role="dialog"
            aria-modal="true"
            aria-label={`Visor de fotografía ${lightboxIdx + 1} de ${gallery.length}`}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Cerrar visor"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            {gallery.length > 1 && (
              <>
                <span className="absolute top-6 left-6 font-mono-tech text-xs font-semibold text-white/85 bg-white/10 px-3 py-1 rounded-full tabular-nums">
                  {lightboxIdx + 1} / {gallery.length}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx - 1 + gallery.length) % gallery.length);
                  }}
                  aria-label="Foto anterior"
                  className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx + 1) % gallery.length);
                  }}
                  aria-label="Foto siguiente"
                  className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </>
            )}

            <AnimatePresence mode="wait">
              <motion.img
                key={gallery[lightboxIdx]}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  transition: { duration: 0.2, ease: EDITORIAL_EASE },
                }}
                exit={{
                  opacity: 0,
                  scale: 0.97,
                  transition: { duration: 0.12, ease: EXIT_EASE },
                }}
                onClick={(e) => e.stopPropagation()}
                src={gallery[lightboxIdx]}
                alt={`${item.title} — fotografía ${lightboxIdx + 1}`}
                className="max-h-[88vh] max-w-[92vw] object-contain rounded-[4px] shadow-[0_20px_50px_rgba(7,26,51,0.45)]"
              />
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
