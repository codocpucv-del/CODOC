import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowRight, Instagram, Youtube } from 'lucide-react';
import { useCodoc } from '../context/CodocContext';
import { sanitizeHref } from '../utils/security';
import {
  EDITORIAL_EASE,
  EXIT_EASE,
  SPRING_PILL,
  TAP_TRANSITION,
  ScrollProgressBar,
  ScrollToTopButton,
  getScrollBehavior,
} from './MotionPrimitives';

const PRIMARY_NAV_ITEMS = [
  { to: '/', label: 'Inicio' },
  { to: '/quienes-somos', label: 'Quiénes somos' },
  { to: '/lineas', label: 'Líneas' },
  { to: '/equipo', label: 'Equipo' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/publicaciones', label: 'Publicaciones' },
  { to: '/noticias', label: 'Noticias' },
];

const FEATURED_NAV_ITEMS = [
  { to: '/corpus', label: 'Corpus y KWIC', accent: 'teal' as const },
  { to: '/contacto', label: 'Contacto', accent: 'outline' as const },
];

const ALL_NAV_ITEMS = [
  ...PRIMARY_NAV_ITEMS.slice(0, 6),
  FEATURED_NAV_ITEMS[0],
  PRIMARY_NAV_ITEMS[6],
  FEATURED_NAV_ITEMS[1],
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const { db, toast } = useCodoc();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#17202E]">
      <a
        href="#contenido-principal"
        onClick={(e) => {
          e.preventDefault();
          const el = document.getElementById('contenido-principal');
          el?.focus();
          el?.scrollIntoView({ behavior: getScrollBehavior() });
        }}
        className="skip-link"
      >
        Saltar al contenido principal
      </a>

      <ScrollProgressBar />

      {/* Sticky Editorial Masthead — Solo Logo CODOC, escala GPU sin reflow de altura */}
      <header
        className={`sticky top-0 z-[90] bg-white/95 backdrop-blur-md border-b border-[#E0E3E8] transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_10px_28px_rgba(10,38,71,0.08)]' : ''
        }`}
      >
        <div className="codoc-container py-2.5 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center group shrink-0"
            aria-label="Inicio CODOC — Comunicación Digital, Operadores y Conectores"
          >
            <img
              src="./assets/codoc_logo.svg"
              alt="Logo CODOC"
              width={214}
              height={68}
              className={`h-[62px] sm:h-[68px] w-auto origin-left transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
                scrolled ? 'scale-[0.86]' : 'scale-100'
              }`}
            />
          </Link>

          {/* Desktop Navigation con jerarquía visual clara */}
          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-2.5 py-2 text-[0.9rem] rounded-[3px] transition-colors duration-150 ${
                    active
                      ? 'text-[#0A2647] font-bold'
                      : 'text-[#17202E] font-medium hover:text-[#006EB6] hover:bg-[#F1F6FB]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={SPRING_PILL}
                      className="absolute left-2.5 right-2.5 bottom-0.5 h-[2px] bg-[#A81916]"
                    />
                  )}
                </Link>
              );
            })}

            <span aria-hidden="true" className="h-5 w-px bg-[#E0E3E8] mx-1.5" />

            {FEATURED_NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-3 py-2 text-[0.9rem] rounded-[3px] transition-colors duration-150 ${
                    item.accent === 'teal'
                      ? active
                        ? 'bg-[#0B6079] text-white font-bold'
                        : 'bg-[#E6F4F6] text-[#0B6079] font-semibold hover:bg-[#0B6079] hover:text-white'
                      : active
                        ? 'text-[#0A2647] font-bold'
                        : 'text-[#17202E] font-medium hover:text-[#006EB6] hover:bg-[#F1F6FB]'
                  }`}
                >
                  {item.label}
                  {active && item.accent !== 'teal' && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={SPRING_PILL}
                      className="absolute left-3 right-3 bottom-0.5 h-[2px] bg-[#A81916]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Toggle */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            transition={TAP_TRANSITION}
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="lg:hidden inline-flex items-center gap-2.5 px-4 py-3 min-h-[46px] text-[0.95rem] font-semibold text-[#0A2647] bg-[#F5F4EF] border border-[#E0E3E8] rounded-lg cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
            Menú
          </motion.button>
        </div>

        {/* Mobile Drawer Overlay (GPU transform + opacity, sin layout thrashing de height) */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setMobileOpen(false)}
                className="lg:hidden fixed inset-0 top-[72px] bg-[#071A33]/35 backdrop-blur-[1px] z-[85]"
              />
              <motion.nav
                id="mobile-nav-drawer"
                aria-label="Navegación móvil"
                initial={{ opacity: 0, y: -8 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.2, ease: EDITORIAL_EASE },
                }}
                exit={{
                  opacity: 0,
                  y: -6,
                  transition: { duration: 0.13, ease: EXIT_EASE },
                }}
                className="lg:hidden absolute top-full inset-x-0 z-[95] border-t border-b border-[#E0E3E8] bg-white shadow-[0_14px_30px_rgba(10,38,71,0.12)] overscroll-contain max-h-[calc(100vh-80px)] overflow-y-auto"
              >
                <div className="codoc-container py-3 flex flex-col gap-1">
                  {ALL_NAV_ITEMS.map((item) => {
                    const active = isActive(item.to);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        aria-current={active ? 'page' : undefined}
                        className={`px-3.5 py-2.5 min-h-[44px] flex items-center text-sm rounded-[3px] border-l-2 transition-colors ${
                          active
                            ? 'bg-[#F5F4EF] border-[#A81916] text-[#0A2647] font-bold'
                            : item.to === '/corpus'
                              ? 'border-[#0B6079] bg-[#E6F4F6]/60 text-[#0B6079] font-semibold'
                              : 'border-transparent text-[#17202E] hover:bg-[#F1F6FB]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </motion.nav>
            </>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main id="contenido-principal" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      {/* Footer institucional oscuro de 3 columnas con logos A COLOR sobre placa blanca */}
      <footer className="mt-auto bg-[#071A33] text-[#CBD5E1] border-t-[3px] border-t-[#A81916]">
        <div className="codoc-container pt-10 lg:pt-12 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-9 pb-8 border-b border-white/12">
            {/* Columna 1: Identidad + Logos a color sobre placa blanca nítida */}
            <div className="sm:col-span-2 lg:col-span-5">
              <h2 className="text-white text-[1.18rem] font-bold tracking-tight mb-2.5">
                Grupo de Investigación CODOC
              </h2>
              <p className="text-sm leading-relaxed text-[#CBD5E1] mb-5 max-w-md">
                Comunicación Digital, Operadores y Conectores · Instituto de Literatura y Ciencias del Lenguaje (ILCL), Pontificia Universidad Católica de Valparaíso.
              </p>

              <div className="inline-flex flex-wrap items-center gap-4 sm:gap-5 bg-white px-4 py-3 rounded-[4px] shadow-[0_6px_18px_rgba(7,26,51,0.34)]">
                <img
                  src="./assets/codoc_logo.svg"
                  alt="CODOC"
                  loading="lazy"
                  className="h-9 sm:h-11 w-auto object-contain transition-transform duration-200 hover:-translate-y-0.5"
                />
                <span aria-hidden="true" className="hidden sm:block h-7 w-px bg-[#E0E3E8]" />
                <img
                  src="./assets/ilcl50_color.png"
                  alt="Instituto de Literatura y Ciencias del Lenguaje — 50 años PUCV"
                  loading="lazy"
                  className="h-9 sm:h-11 w-auto object-contain transition-transform duration-200 hover:-translate-y-0.5"
                />
                <span aria-hidden="true" className="hidden sm:block h-7 w-px bg-[#E0E3E8]" />
                <img
                  src="./assets/anid_color.svg"
                  alt="Agencia Nacional de Investigación y Desarrollo — ANID 2026"
                  loading="lazy"
                  className="h-9 sm:h-11 w-auto object-contain transition-transform duration-200 hover:-translate-y-0.5"
                />
              </div>
            </div>

            {/* Columna 2: Secciones */}
            <nav aria-label="Secciones del sitio" className="sm:col-span-1 lg:col-span-4">
              <h2 className="text-xs uppercase tracking-[0.11em] text-[#93C5FD] font-bold mb-3">
                Secciones
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/quienes-somos" className="text-[#E2E8F0] hover:text-white transition-colors">
                    Quiénes somos
                  </Link>
                </li>
                <li>
                  <Link to="/lineas" className="text-[#E2E8F0] hover:text-white transition-colors">
                    Líneas de investigación
                  </Link>
                </li>
                <li>
                  <Link to="/equipo" className="text-[#E2E8F0] hover:text-white transition-colors">
                    Equipo investigador
                  </Link>
                </li>
                <li>
                  <Link to="/proyectos" className="text-[#E2E8F0] hover:text-white transition-colors">
                    Proyectos Fondecyt
                  </Link>
                </li>
                <li>
                  <Link to="/publicaciones" className="text-[#E2E8F0] hover:text-white transition-colors">
                    Publicaciones (APA 7 / BibTeX)
                  </Link>
                </li>
                <li>
                  <Link to="/corpus" className="text-[#E2E8F0] hover:text-white transition-colors">
                    Corpus y concordancias KWIC
                  </Link>
                </li>
                <li>
                  <Link to="/noticias" className="text-[#E2E8F0] hover:text-white transition-colors">
                    Noticias y actividades
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Columna 3: Sede Institucional */}
            <div className="sm:col-span-1 lg:col-span-3">
              <h2 className="text-xs uppercase tracking-[0.11em] text-[#93C5FD] font-bold mb-3">
                Sede Institucional
              </h2>
              <p className="text-sm text-[#E2E8F0] leading-relaxed mb-4">
                Campus Sausalito
                <br />
                Av. El Bosque 1290, Viña del Mar, Chile
              </p>

              <Link
                to="/contacto"
                className="btn-editorial btn-editorial-teal text-xs py-2.5 px-4"
              >
                Formulario de Contacto
                <ArrowRight className="w-3.5 h-3.5 arrow-nudge" aria-hidden="true" />
              </Link>

              {(sanitizeHref(db.siteSettings.instagramUrl) ||
                sanitizeHref(db.siteSettings.youtubeUrl)) && (
                <div className="flex flex-wrap items-center gap-2 mt-4">
                  {sanitizeHref(db.siteSettings.instagramUrl) && (
                    <a
                      href={sanitizeHref(db.siteSettings.instagramUrl)!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-white bg-white/10 border border-white/20 rounded-[3px] hover:bg-white/20 transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                      Instagram
                    </a>
                  )}
                  {sanitizeHref(db.siteSettings.youtubeUrl) && (
                    <a
                      href={sanitizeHref(db.siteSettings.youtubeUrl)!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-white bg-white/10 border border-white/20 rounded-[3px] hover:bg-white/20 transition-colors"
                    >
                      <Youtube className="w-3.5 h-3.5" aria-hidden="true" />
                      YouTube
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#94A3B8]">
            <span>© 2026 Grupo de Investigación CODOC · ILCL · PUCV</span>
            <span>Campus Sausalito · Viña del Mar, Chile · Español</span>
          </div>
        </div>
      </footer>

      <ScrollToTopButton />

      {/* Animated Toast con sombra marina (Navy-Tinted Shadow Rule) */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="fixed left-4 right-4 sm:left-auto sm:right-5 bottom-20 z-[200] bg-[#0A2647] text-white px-4 py-3 border-l-4 border-[#3A9D58] rounded-[3px] text-sm shadow-[0_12px_30px_rgba(10,38,71,0.28)] sm:max-w-sm"
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
