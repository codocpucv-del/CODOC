import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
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

interface NewsPhotoCarouselProps {
  images: string[];
  title: string;
  onOpenLightbox: (idx: number, trigger?: HTMLElement | null) => void;
}

const NewsPhotoCarousel: React.FC<NewsPhotoCarouselProps> = ({
  images,
  title,
  onOpenLightbox,
}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [activeIdx, setActiveIdx] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIdx(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section aria-label={`Galería en carrusel de ${images.length} fotografías`} className="space-y-3">
      <div className="relative border border-[#E0E3E8] bg-[#F5F4EF] rounded-xl overflow-hidden shadow-[0_6px_22px_rgba(10,38,71,0.05)]">
        <div ref={emblaRef} className="overflow-hidden cursor-grab active:cursor-grabbing">
          <div className="flex">
            {images.map((src, idx) => (
              <div key={`${src}-${idx}`} className="min-w-0 flex-[0_0_100%] p-3 sm:p-4">
                <button
                  type="button"
                  onClick={(e) => onOpenLightbox(idx, e.currentTarget)}
                  aria-label={`Ampliar fotografía ${idx + 1} de ${images.length}`}
                  className="relative group block w-full h-[340px] sm:h-[460px] rounded-lg overflow-hidden bg-white border border-[#E0E3E8]/80 flex items-center justify-center cursor-zoom-in"
                >
                  <img
                    src={src}
                    alt={`${title} — fotografía ${idx + 1}`}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    draggable={false}
                    className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold bg-[#0A2647]/85 text-white rounded-md">
                    <Maximize2 className="w-3 h-3" aria-hidden="true" />
                    Ampliar
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Controles anterior / siguiente */}
        <button
          type="button"
          onClick={() => emblaApi?.scrollPrev()}
          aria-label="Fotografía anterior"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-[#0A2647] text-[#0A2647] hover:text-white border border-[#CBD5E1] shadow-md inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => emblaApi?.scrollNext()}
          aria-label="Fotografía siguiente"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-[#0A2647] text-[#0A2647] hover:text-white border border-[#CBD5E1] shadow-md inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Indicador numérico */}
        <span className="absolute top-5 left-5 px-2.5 py-1 text-xs font-semibold bg-[#0A2647]/85 text-white rounded-full tabular-nums">
          {activeIdx + 1} / {images.length}
        </span>
      </div>

      {/* Tira de miniaturas seleccionables */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
        {images.map((src, idx) => {
          const selected = idx === activeIdx;
          return (
            <button
              key={`thumb-${src}-${idx}`}
              type="button"
              onClick={() => emblaApi?.scrollTo(idx)}
              aria-label={`Ver fotografía ${idx + 1} de ${images.length}`}
              aria-current={selected ? 'true' : undefined}
              className={`relative shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer bg-[#F5F4EF] ${
                selected
                  ? 'border-[#0B6079] ring-2 ring-[#0B6079]/20 opacity-100'
                  : 'border-[#E0E3E8] opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </button>
          );
        })}
      </div>
    </section>
  );
};

export const NewsDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { db, isAdminAuthenticated, showToast } = useCodoc();

  const rawItem = db.news.find((n) => n.slug === slug);
  const item =
    rawItem && (rawItem.isPublished !== false || isAdminAuthenticated) ? rawItem : undefined;

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [pairRatios, setPairRatios] = useState<[number, number]>([0.85, 1.15]);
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

  useEffect(() => {
    setPairRatios([0.85, 1.15]);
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
          <div className="max-w-2xl border border-[#E0E3E8] border-t-[3px] border-t-[#A81916] bg-[#F5F4EF]/65 p-8 rounded-lg">
            <span className="text-xs font-bold text-[#A81916] uppercase tracking-[0.08em]">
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

  return (
    <>
      <article className="bg-white border-b border-[#E0E3E8]">
        {/* Banda editorial superior a ancho completo */}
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
                  className="inline-flex items-center gap-1.5 px-3.5 lg:px-3 py-2 lg:py-1.5 min-h-[40px] lg:min-h-[34px] text-xs font-semibold text-[#0A2647] bg-white border border-[#E0E3E8] rounded-md hover:border-[#006EB6] hover:text-[#006EB6] transition-colors cursor-pointer"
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
                  <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-[0.07em] rounded-md bg-[#0B6079] text-white">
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
                  className="inline-flex items-center gap-1.5 px-3.5 lg:px-3 py-2 lg:py-1.5 min-h-[40px] lg:min-h-[34px] text-xs font-semibold text-[#0A2647] bg-white border border-[#E0E3E8] rounded-md hover:border-[#006EB6] hover:text-[#006EB6] transition-colors cursor-pointer"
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
              {/* CASO 1: Una sola fotografía — pegada a la izquierda en tablet/PC con texto fluyendo a su derecha y luego debajo */}
              {gallery.length === 1 && (
                <div className="flow-root">
                  <figure className="mb-6 md:float-left md:w-[44%] md:max-w-[360px] md:mr-7 md:mb-5">
                    <button
                      type="button"
                      onClick={(e) => openLightbox(0, e.currentTarget)}
                      aria-label={`Ampliar fotografía de ${item.title}`}
                      className="relative block w-full text-left border border-[#E0E3E8] bg-[#F5F4EF] rounded-xl overflow-hidden shadow-[0_6px_20px_rgba(10,38,71,0.06)] cursor-zoom-in group"
                    >
                      <img
                        src={gallery[0]}
                        alt={item.title}
                        className="w-full h-auto max-h-[540px] object-cover block transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold bg-[#0A2647]/85 text-white rounded-md">
                        <Maximize2 className="w-3 h-3" aria-hidden="true" />
                        Ampliar
                      </span>
                    </button>
                  </figure>

                  <div className="space-y-4 text-[1.04rem] leading-[1.82] text-[#17202E]">
                    {paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>
              )}

              {/* CASO 2: Exactamente 2 fotografías — Fila justificada de altura idéntica (cero franjas grises ni recortes aunque se mezclen vertical + horizontal) */}
              {gallery.length === 2 && (
                <section aria-label="Fotografías de la noticia" className="space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-stretch gap-3">
                    {gallery.map((imgSrc, idx) => (
                      <button
                        key={`${imgSrc}-${idx}`}
                        type="button"
                        style={{ flex: `${pairRatios[idx]} 1 0%` }}
                        onClick={(e) => openLightbox(idx, e.currentTarget)}
                        aria-label={`Ampliar fotografía ${idx + 1} de 2`}
                        className="relative group block w-full sm:w-auto border border-[#E0E3E8] bg-[#F5F4EF] rounded-xl overflow-hidden shadow-[0_6px_20px_rgba(10,38,71,0.05)] cursor-zoom-in text-left"
                      >
                        <img
                          src={imgSrc}
                          alt={`${item.title} — fotografía ${idx + 1}`}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          onLoad={(e) => {
                            const { naturalWidth, naturalHeight } = e.currentTarget;
                            if (naturalWidth > 0 && naturalHeight > 0) {
                              const ar = Math.min(2.2, Math.max(0.45, naturalWidth / naturalHeight));
                              setPairRatios((prev) =>
                                idx === 0 ? [ar, prev[1]] : [prev[0], ar]
                              );
                            }
                          }}
                          className="w-full h-auto sm:h-full object-cover block transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                        />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold bg-[#0A2647]/85 text-white rounded-md opacity-90 group-hover:opacity-100">
                          <Maximize2 className="w-3 h-3" aria-hidden="true" />
                          {idx + 1}/2
                        </span>
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-[#4B5768]">
                    Haz clic en cualquier fotografía para abrirla a pantalla completa.
                  </p>
                </section>
              )}

              {/* CASO 3: 3 o más fotografías — Carrusel interactivo con miniaturas */}
              {gallery.length >= 3 && (
                <NewsPhotoCarousel
                  images={gallery}
                  title={item.title}
                  onOpenLightbox={openLightbox}
                />
              )}

              {/* Video embebido (privacy-enhanced youtube-nocookie) */}
              {embedUrl && (
                <div className="aspect-video border border-[#E0E3E8] rounded-xl overflow-hidden bg-[#0A2647]">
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

              {/* Cuerpo de texto principal (para 0, 2 o 3+ fotos) */}
              {gallery.length !== 1 && (
                <div className="space-y-4 text-[1.05rem] leading-[1.82] text-[#17202E] max-w-[72ch]">
                  {paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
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
              {(safePdfUrl || safeExternalUrl) && (
                <div className="border border-[#E0E3E8] border-t-[3px] border-t-[#0B6079] bg-[#F5F4EF]/80 p-5 rounded-xl space-y-3">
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

              <div className="border border-[#E0E3E8] border-t-[3px] border-t-[#0A2647] bg-white p-5 rounded-xl">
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

              {relatedNews.length > 0 && (
                <div className="border border-[#E0E3E8] bg-white p-5 rounded-xl">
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
                        <div className="w-16 h-16 rounded-lg overflow-hidden border border-[#E0E3E8] bg-[#0A2647] shrink-0 flex items-center justify-center">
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
                <span className="absolute top-6 left-6 text-xs font-semibold text-white/90 bg-white/15 px-3 py-1 rounded-full tabular-nums">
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
                className="max-h-[88vh] max-w-[92vw] object-contain rounded-lg shadow-[0_20px_50px_rgba(7,26,51,0.45)]"
              />
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
