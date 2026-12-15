import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Pause,
  Play,
  FileText,
} from 'lucide-react';
import type { NewsItem } from '../types/codoc';
import { TAP_TRANSITION } from './MotionPrimitives';

interface NewsCarouselProps {
  items: NewsItem[];
}

export const NewsCarousel: React.FC<NewsCarouselProps> = ({ items }) => {
  const prefersReduced = useReducedMotion();

  const autoplayPlugin = useRef(
    Autoplay({
      delay: 4600,
      playOnInit:
        typeof window !== 'undefined'
          ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches
          : true,
      stopOnInteraction: true,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      slidesToScroll: 1,
      dragFree: false,
    },
    [autoplayPlugin.current]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(items.length);
  const [isPlaying, setIsPlaying] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      autoplayPlugin.current.stop();
      setIsPlaying(false);
    }
  }, [prefersReduced]);

  const orderedNews = useMemo(() => {
    return [...items]
      .filter((n) => n.isPublished !== false)
      .sort((a, b) => {
        if (Boolean(b.isFeatured) !== Boolean(a.isFeatured)) {
          return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
        }
        return b.publishedDate.localeCompare(a.publishedDate);
      });
  }, [items]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setSnapCount(emblaApi.scrollSnapList().length);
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

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
    setIsPlaying(false);
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
    setIsPlaying(false);
  }, [emblaApi]);

  const scrollTo = useCallback(
    (idx: number) => {
      emblaApi?.scrollTo(idx);
      setIsPlaying(false);
    },
    [emblaApi]
  );

  const toggleAutoplay = () => {
    const plugin = autoplayPlugin.current;
    if (!plugin) return;
    if (isPlaying) {
      plugin.stop();
      setIsPlaying(false);
    } else {
      plugin.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="relative">
      {/* Encabezado y controles del carrusel */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <h2 className="text-[clamp(1.6rem,2.5vw,2.2rem)] font-bold text-[#0A2647] leading-tight">
          Noticias y actividades recientes
        </h2>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 bg-white border border-[#E0E3E8] rounded-full p-1.5 shadow-[0_4px_14px_rgba(10,38,71,0.06)]">
            <motion.button
              type="button"
              onClick={scrollPrev}
              whileHover={prefersReduced ? undefined : { scale: 1.06 }}
              whileTap={prefersReduced ? undefined : { scale: 0.94 }}
              transition={TAP_TRANSITION}
              aria-label="Noticia anterior"
              className="w-9 h-9 rounded-full bg-[#F5F4EF] hover:bg-[#0A2647] text-[#0A2647] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </motion.button>

            <span className="font-mono-tech text-xs font-semibold text-[#0A2647] px-2 tabular-nums">
              {String(selectedIndex + 1).padStart(2, '0')} / {String(snapCount).padStart(2, '0')}
            </span>

            <motion.button
              type="button"
              onClick={scrollNext}
              whileHover={prefersReduced ? undefined : { scale: 1.06 }}
              whileTap={prefersReduced ? undefined : { scale: 0.94 }}
              transition={TAP_TRANSITION}
              aria-label="Siguiente noticia"
              className="w-9 h-9 rounded-full bg-[#0A2647] hover:bg-[#006EB6] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>

            <span aria-hidden="true" className="h-5 w-px bg-[#E0E3E8] mx-0.5" />

            <motion.button
              type="button"
              onClick={toggleAutoplay}
              whileTap={prefersReduced ? undefined : { scale: 0.94 }}
              transition={TAP_TRANSITION}
              aria-label={isPlaying ? 'Pausar desplazamiento automático' : 'Reanudar desplazamiento automático'}
              title={isPlaying ? 'Pausar carrusel' : 'Reanudar carrusel'}
              className="w-9 h-9 rounded-full hover:bg-[#F1F6FB] text-[#4B5768] hover:text-[#0A2647] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </motion.button>
          </div>

          <Link to="/noticias" className="btn-editorial btn-editorial-outline py-2.5 text-sm">
            Ver todas las noticias
            <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Viewport continuo de Embla Carousel */}
      <div
        ref={emblaRef}
        className="overflow-hidden cursor-grab active:cursor-grabbing select-none"
      >
        <div className="flex -ml-6">
          {orderedNews.map((item) => (
            <div
              key={item.id}
              className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_50%] lg:flex-[0_0_33.3333%] pl-6"
            >
              <Link
                to={`/noticias/${item.slug}`}
                className="group bg-white border border-[#E0E3E8] rounded-[4px] overflow-hidden flex flex-col h-full transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#006EB6] hover:shadow-[0_16px_34px_rgba(10,38,71,0.10)]"
              >
                <div className="aspect-[16/10] bg-[#0A2647] overflow-hidden relative flex items-center justify-center">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      style={{ objectPosition: item.imagePosition || 'center 22%' }}
                      className="w-full h-full object-cover transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      draggable={false}
                    />
                  ) : (
                    <div className="w-full h-full bg-[#F5F4EF] flex items-center justify-center p-6">
                      <img
                        src="./assets/codoc_logo.svg"
                        alt="CODOC"
                        loading="lazy"
                        className="h-14 w-auto opacity-85"
                        draggable={false}
                      />
                    </div>
                  )}

                  {item.pdfUrl && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-[#0A2647]/90 text-white rounded-[2px] backdrop-blur-sm">
                      <FileText className="w-3 h-3" aria-hidden="true" />
                      PDF
                    </span>
                  )}
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="inline-block px-2 py-0.5 text-[0.72rem] font-bold uppercase tracking-[0.06em] rounded-[2px] bg-[#E6F4F6] text-[#0B6079]">
                        {item.category}
                      </span>
                      <time
                        dateTime={item.publishedDate}
                        className="inline-flex items-center gap-1 text-xs text-[#4B5768] tabular-nums"
                      >
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        {item.publishedDate}
                      </time>
                    </div>
                    <h3 className="text-lg font-bold leading-snug text-[#0A2647] group-hover:text-[#006EB6] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4B5768] mt-2 line-clamp-3">
                      {item.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#006EB6] mt-1">
                    Leer nota completa
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Indicadores accesibles (área táctil ≥32×32px, contraste ≥3:1) */}
      <div
        className="flex items-center justify-center gap-1 mt-6"
        role="group"
        aria-label="Indicadores del carrusel de noticias"
      >
        {Array.from({ length: snapCount }).map((_, idx) => {
          const isCurrent = selectedIndex === idx;
          return (
            <button
              key={idx}
              type="button"
              aria-current={isCurrent ? 'true' : undefined}
              aria-label={`Ir a noticia ${idx + 1} de ${snapCount}`}
              onClick={() => scrollTo(idx)}
              className="min-w-[40px] min-h-[40px] lg:min-w-[32px] lg:min-h-[32px] inline-flex items-center justify-center rounded-full cursor-pointer group"
            >
              <span
                aria-hidden="true"
                className={`block h-2 rounded-full transition-[background-color,transform] duration-200 ${
                  isCurrent
                    ? 'w-7 bg-[#0A2647]'
                    : 'w-2.5 bg-[#8A96A8] group-hover:bg-[#0B6079]'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};
