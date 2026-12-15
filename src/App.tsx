import React, { Suspense, lazy, useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CodocProvider } from './context/CodocContext';
import { Layout } from './components/Layout';
import { EDITORIAL_EASE, EXIT_EASE } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { LinesPage } from './pages/LinesPage';
import { TeamPage } from './pages/TeamPage';
import { MemberDetailPage } from './pages/MemberDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { PublicationsPage } from './pages/PublicationsPage';
import { CorpusKwicPage } from './pages/CorpusKwicPage';
import { NewsPage } from './pages/NewsPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

const AdminPage = lazy(() => import('./pages/AdminPage'));

export const ADMIN_SECRET_PATH = '/gestion-codoc-ilcl';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'CODOC — Comunicación Digital, Operadores y Conectores · PUCV',
  '/quienes-somos': 'Quiénes somos — CODOC · ILCL · PUCV',
  '/lineas': 'Líneas de investigación — CODOC · ILCL · PUCV',
  '/equipo': 'Equipo investigador — CODOC · ILCL · PUCV',
  '/proyectos': 'Proyectos Fondecyt — CODOC · ILCL · PUCV',
  '/publicaciones': 'Publicaciones y Tesis — CODOC · ILCL · PUCV',
  '/corpus': 'Corpus y explorador KWIC — CODOC · ILCL · PUCV',
  '/noticias': 'Noticias y actividades — CODOC · ILCL · PUCV',
  '/contacto': 'Contacto — CODOC · ILCL · PUCV',
  '/gestion-codoc-ilcl': 'Gestión Editorial — CODOC · PUCV',
};

const PageSkeleton: React.FC = () => (
  <div className="codoc-container py-14 space-y-4 animate-pulse" aria-busy="true">
    <div className="h-4 w-40 bg-[#E0E3E8] rounded" />
    <div className="h-9 w-80 bg-[#E0E3E8] rounded" />
    <div className="h-32 w-full bg-[#F5F4EF] border border-[#E0E3E8] rounded" />
  </div>
);

const KNOWN_STATIC_ROUTES = new Set([
  '/quienes-somos',
  '/lineas',
  '/equipo',
  '/proyectos',
  '/publicaciones',
  '/corpus',
  '/noticias',
  '/contacto',
  ADMIN_SECRET_PATH,
]);

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    // Si alguien ingresa a una ruta sin # (ej. /equipo o /ruta-invalida) cuando el servidor
    // responde con index.html, normaliza rutas válidas al HashRouter y envía las inválidas a /404.
    const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (rawPath !== '/' && rawPath !== '/index.html') {
      const isKnownDetail =
        rawPath.startsWith('/equipo/') || rawPath.startsWith('/noticias/');
      const targetHash =
        KNOWN_STATIC_ROUTES.has(rawPath) || isKnownDetail ? `#${rawPath}` : `#/404`;
      window.location.replace(`/${targetHash}`);
    }
  }, []);

  useEffect(() => {
    const base = '/' + (location.pathname.split('/')[1] ?? '');
    const isKnownRoute =
      location.pathname in ROUTE_TITLES ||
      location.pathname.startsWith('/equipo/') ||
      location.pathname.startsWith('/noticias/');
    document.title = isKnownRoute
      ? (ROUTE_TITLES[location.pathname] ??
        ROUTE_TITLES[base] ??
        'CODOC — Comunicación Digital, Operadores y Conectores · PUCV')
      : '404 — Página no encontrada · CODOC · ILCL · PUCV';
  }, [location.pathname]);

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }}
    >
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: { duration: 0.22, ease: EDITORIAL_EASE },
        }}
        exit={{
          opacity: 0,
          y: -4,
          transition: { duration: 0.13, ease: EXIT_EASE },
        }}
      >
        <Suspense fallback={<PageSkeleton />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/quienes-somos" element={<AboutPage />} />
            <Route path="/lineas" element={<LinesPage />} />
            <Route path="/equipo" element={<TeamPage />} />
            <Route path="/equipo/:slug" element={<MemberDetailPage />} />
            <Route path="/proyectos" element={<ProjectsPage />} />
            <Route path="/publicaciones" element={<PublicationsPage />} />
            <Route path="/corpus" element={<CorpusKwicPage />} />
            <Route path="/noticias" element={<NewsPage />} />
            <Route path="/noticias/:slug" element={<NewsDetailPage />} />
            <Route path="/contacto" element={<ContactPage />} />
            <Route path={ADMIN_SECRET_PATH} element={<AdminPage />} />
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CodocProvider>
        <HashRouter>
          <Layout>
            <AnimatedRoutes />
          </Layout>
        </HashRouter>
      </CodocProvider>
    </MotionConfig>
  );
}

export default App;
