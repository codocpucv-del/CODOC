import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Database,
  FolderKanban,
  Home,
  Mail,
  Newspaper,
  Users,
} from 'lucide-react';
import { Reveal } from '../components/MotionPrimitives';

const QUICK_ROUTES = [
  { to: '/quienes-somos', label: 'Quiénes somos', desc: 'Identidad del grupo ILCL · PUCV', icon: Compass },
  { to: '/lineas', label: 'Líneas de investigación', desc: 'Ejemplos y antiejemplos discursivos', icon: Compass },
  { to: '/equipo', label: 'Equipo investigador', desc: 'Dirección, personal técnico y tesistas', icon: Users },
  { to: '/proyectos', label: 'Proyectos Fondecyt', desc: 'Iniciación 11260185 y antecedentes', icon: FolderKanban },
  { to: '/publicaciones', label: 'Publicaciones y Tesis', desc: 'Artículos, capítulos y citas APA/BibTeX', icon: BookOpen },
  { to: '/corpus', label: 'Corpus y KWIC', desc: 'Explorador de concordancias digitales', icon: Database },
  { to: '/noticias', label: 'Noticias y actividades', desc: 'Congresos, seminarios y estancias', icon: Newspaper },
  { to: '/contacto', label: 'Contacto', desc: 'Solicitud de corpus y colaboración', icon: Mail },
];

export const NotFoundPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = '404 — Página no encontrada · CODOC · ILCL · PUCV';
  }, []);

  const attemptedPath = location.pathname && location.pathname !== '/404' ? location.pathname : null;

  return (
    <section className="py-16 lg:py-20 bg-white border-b border-[#E0E3E8]">
      <div className="codoc-container max-w-4xl">
        <Reveal immediate>
          <div className="border border-[#E0E3E8] border-t-[3px] border-t-[#A81916] bg-[#F5F4EF]/65 p-7 sm:p-10 rounded-[4px] mb-10">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded-[2px] bg-[#FEF2F2] border border-[#FECACA] text-[#A81916]">
                ERROR 404
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#4B5768]">
                Ruta no encontrada · CODOC · ILCL · PUCV
              </span>
            </div>

            <h1 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold text-[#0A2647] leading-tight mb-3">
              No encontramos la página que buscas
            </h1>
            <p className="text-base text-[#4B5768] max-w-[64ch] leading-relaxed mb-5">
              La dirección ingresada no existe, contiene un error tipográfico o corresponde a un recurso que fue movido dentro del portal del grupo CODOC.
            </p>

            {attemptedPath && (
              <p className="text-xs text-[#4B5768] mb-6">
                Ruta solicitada:{' '}
                <code className="font-mono-tech bg-white border border-[#E0E3E8] px-2 py-0.5 rounded-[2px] text-[#0A2647] break-all">
                  {attemptedPath}
                </code>
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <Link to="/" className="btn-editorial btn-editorial-primary">
                <Home className="w-4 h-4" aria-hidden="true" />
                Ir a la portada
              </Link>
              <button
                type="button"
                onClick={() => {
                  if (window.history.length > 1) {
                    navigate(-1);
                  } else {
                    navigate('/');
                  }
                }}
                className="btn-editorial btn-editorial-outline bg-white"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Volver atrás
              </button>
              <Link to="/corpus" className="btn-editorial btn-editorial-teal">
                <Database className="w-4 h-4" aria-hidden="true" />
                Explorador KWIC
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="text-xs font-bold uppercase tracking-[0.09em] text-[#4B5768] mb-4">
            Secciones disponibles del portal CODOC
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {QUICK_ROUTES.map(({ to, label, desc, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="group p-4 bg-white border border-[#E0E3E8] rounded-[4px] hover:border-[#006EB6] hover:bg-[#F5F4EF]/50 transition-colors flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <Icon className="w-4 h-4 text-[#0B6079]" aria-hidden="true" />
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#4B5768] group-hover:text-[#006EB6] group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm font-bold text-[#0A2647] group-hover:text-[#006EB6] transition-colors">
                    {label}
                  </p>
                  <p className="text-xs text-[#4B5768] mt-0.5 leading-snug">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
