import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUp, Maximize2, X } from 'lucide-react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EXIT_EASE: [number, number, number, number] = [0.4, 0, 1, 1];
export const SNAPPY_EASE: [number, number, number, number] = [0.2, 0.8, 0.2, 1];
export const SPRING_PILL = { type: 'spring' as const, stiffness: 420, damping: 34 };
export const TAP_TRANSITION = { duration: 0.14, ease: EDITORIAL_EASE };

export function getScrollBehavior(): ScrollBehavior {
  if (typeof window === 'undefined') return 'auto';
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

export const ScrollProgressBar: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: prefersReduced ? scrollYProgress : smoothScaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[120] pointer-events-none bg-gradient-to-r from-[#A81916] via-[#006EB6] to-[#0B6079]"
    />
  );
};

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Animación de entrada controlada por scroll, calibrada a ritmo editorial rápido
 * y completamente neutralizada bajo prefers-reduced-motion.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 18,
  className = '',
  immediate = false,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.34, delay, ease: EDITORIAL_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.42, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface EditorialImageStageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  captionLeft: string;
  captionRight: string;
  priority?: boolean;
}

/**
 * Lámina fotográfica editorial con Ken Burns ultra lento (18s):
 * - Marco arquitectónico 100% rígido y estable (sin cortina oscura ni seguimiento nervioso del cursor).
 * - Movimiento cinematográfico continuo y suave de 18s dentro de la ventana recortada.
 * - Control discreto «Ampliar vista» para abrir la fotografía a pantalla completa en un Lightbox.
 */
export const EditorialImageStage: React.FC<EditorialImageStageProps> = ({
  src,
  alt,
  width = 1440,
  height = 1082,
  captionLeft,
  captionRight,
  priority = true,
}) => {
  const prefersReduced = useReducedMotion();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!lightboxOpen) return;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        window.requestAnimationFrame(() => triggerBtnRef.current?.focus());
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  const closeLightbox = () => {
    setLightboxOpen(false);
    window.requestAnimationFrame(() => triggerBtnRef.current?.focus());
  };

  return (
    <>
      <figure className="m-0 w-full h-full flex flex-col border border-[#D8DFE8] hover:border-[#0A2647]/40 bg-white rounded-[3px] overflow-hidden shadow-[0_12px_32px_rgba(10,38,71,0.07)] hover:shadow-[0_18px_42px_rgba(10,38,71,0.11)] transition-[border-color,box-shadow] duration-300 group">
        {/* Ventana fotográfica con Ken Burns editorial ultra lento (18s) */}
        <div className="relative flex-1 min-h-[280px] overflow-hidden bg-[#0A2647]">
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            fetchPriority={priority ? 'high' : 'auto'}
            className={`w-full h-full object-cover object-[center_58%] block select-none ${
              prefersReduced ? '' : 'codoc-ken-burns'
            }`}
          />

          {/* Control discreto para inspeccionar la fotografía en pantalla completa */}
          <button
            ref={triggerBtnRef}
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Ampliar fotografía: ${alt}`}
            className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] text-xs font-semibold text-white bg-[#0A2647]/80 hover:bg-[#0A2647] backdrop-blur-md border border-white/20 rounded-[3px] opacity-0 group-hover:opacity-100 focus-visible:opacity-100 translate-y-1 group-hover:translate-y-0 focus-visible:translate-y-0 transition-[opacity,transform,background-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer shadow-[0_6px_18px_rgba(7,26,51,0.28)]"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            Ampliar vista
          </button>
        </div>

        {/* Pie de lámina editorial en Porcelana */}
        <figcaption className="relative px-4 py-3 bg-[#F5F4EF] border-t border-[#E0E3E8] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B5768] shrink-0">
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-[2px] bg-[#0B6079] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
          <span className="font-mono-tech uppercase tracking-[0.08em] text-[#0A2647] font-semibold">
            {captionLeft}
          </span>
          <span>{captionRight}</span>
        </figcaption>
      </figure>

      {/* Lightbox a pantalla completa */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            className="fixed inset-0 z-[220] bg-[#071A33]/92 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8 overscroll-contain"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Cerrar vista ampliada"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <motion.img
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                transition: { duration: 0.28, ease: EDITORIAL_EASE },
              }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, transition: { duration: 0.14, ease: EXIT_EASE } }
              }
              onClick={(e) => e.stopPropagation()}
              src={src}
              alt={alt}
              className="max-h-[82vh] max-w-[92vw] object-contain rounded-[3px] shadow-[0_24px_60px_rgba(7,26,51,0.5)] border border-white/15"
            />
            <p className="mt-3 text-xs text-[#CBD5E1] font-mono-tech tracking-[0.04em]">
              {captionLeft} · {captionRight}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export const ScrollToTopButton: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Volver arriba"
          onClick={() => window.scrollTo({ top: 0, behavior: getScrollBehavior() })}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.94 }}
          whileHover={prefersReduced ? undefined : { y: -2, scale: 1.05 }}
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          transition={TAP_TRANSITION}
          className="fixed right-5 bottom-6 z-[110] w-11 h-11 rounded-full bg-[#0A2647] hover:bg-[#006EB6] text-white shadow-[0_10px_26px_rgba(10,38,71,0.3)] border border-white/15 inline-flex items-center justify-center cursor-pointer transition-colors duration-150"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>{children}</>
);

export const StaggerGrid: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.06 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.36, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
