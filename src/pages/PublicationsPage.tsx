import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  FileText,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { useCodoc } from '../context/CodocContext';
import { sanitizeHref } from '../utils/security';
import {
  EDITORIAL_EASE,
  EXIT_EASE,
  SPRING_PILL,
  TAP_TRANSITION,
  Reveal,
  getScrollBehavior,
} from '../components/MotionPrimitives';
import type { PublicationType } from '../types/codoc';

const PUB_TYPES: Array<'Todas' | PublicationType> = [
  'Todas',
  'Artículo',
  'Capítulo',
  'Ponencia',
  'Póster',
  'Tesis asociada',
  'Seminario',
  'Reseña',
];

const PAGE_SIZE = 15;

export const PublicationsPage: React.FC = () => {
  const { db, showToast } = useCodoc();
  const [query, setQuery] = useState('');
  const [pubType, setPubType] = useState<'Todas' | PublicationType>('Todas');
  const [authorSlug, setAuthorSlug] = useState('Todos');
  const [year, setYear] = useState('Todos');
  const [page, setPage] = useState(1);
  const [openCitationId, setOpenCitationId] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const resultsTopRef = useRef<HTMLDivElement | null>(null);

  const years = useMemo(() => {
    const unique = Array.from(new Set(db.publications.map((p) => p.year))).sort((a, b) => b - a);
    return ['Todos', ...unique.map(String)];
  }, [db.publications]);

  // Faceta base sin pubType para que los conteos de cada chip reflejen los filtros activos de autor, año y búsqueda
  const baseWithoutType = useMemo(() => {
    const q = query.trim().toLowerCase();
    return db.publications.filter((pub) => {
      if (authorSlug !== 'Todos' && !pub.memberSlugs.includes(authorSlug)) return false;
      if (year !== 'Todos' && String(pub.year) !== year) return false;
      if (!q) return true;
      return (
        pub.title.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        String(pub.year).includes(q)
      );
    });
  }, [db.publications, query, authorSlug, year]);

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { Todas: baseWithoutType.length };
    for (const p of baseWithoutType) {
      counts[p.pubType] = (counts[p.pubType] ?? 0) + 1;
    }
    return counts;
  }, [baseWithoutType]);

  const filtered = useMemo(() => {
    return baseWithoutType
      .filter((pub) => pubType === 'Todas' || pub.pubType === pubType)
      .sort((a, b) => b.year - a.year);
  }, [baseWithoutType, pubType]);

  const hasActiveFilters =
    query.trim() !== '' || pubType !== 'Todas' || authorSlug !== 'Todos' || year !== 'Todos';

  const activeAuthorName = useMemo(
    () => db.teamMembers.find((m) => m.slug === authorSlug)?.fullName ?? authorSlug,
    [db.teamMembers, authorSlug]
  );

  const clearAllFilters = () => {
    setQuery('');
    setPubType('Todas');
    setAuthorSlug('Todos');
    setYear('Todos');
    setPage(1);
  };

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visiblePubs = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const scrollToResultsTop = () => {
    resultsTopRef.current?.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
  };

  const copyText = async (text: string, label: string, keyId: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(keyId);
      window.setTimeout(() => setCopiedKey((curr) => (curr === keyId ? null : curr)), 2000);
      showToast(`${label} copiado al portapapeles`);
    } catch {
      showToast(`No se pudo copiar automáticamente (${label})`);
    }
  };

  return (
    <section className="py-12 bg-white border-b border-[#E0E3E8]">
      <div className="codoc-container">
        <nav aria-label="Ruta de navegación" className="text-xs text-[#4B5768] mb-4">
          <ol className="flex items-center gap-2">
            <li>
              <Link to="/" className="text-[#006EB6] hover:underline">
                Inicio
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Publicaciones y Tesis</li>
          </ol>
        </nav>

        <Reveal immediate>
          <h1 className="text-[clamp(1.9rem,3vw,2.6rem)] font-bold text-[#0A2647] mb-3">
            Publicaciones y Tesis asociadas
          </h1>
          <p className="text-[1.02rem] text-[#4B5768] max-w-[74ch] mb-6">
            Archivo consolidado del equipo CODOC (<span className="tabular-nums">{db.publications.length}</span> registros): artículos indexados, capítulos, ponencias, pósters, seminarios y tesis dirigidas, con enlace DOI/repositorio, descarga PDF y copiado en APA 7 y BibTeX.
          </p>
        </Reveal>

        {/* Quick Category Chips — fuente única de filtrado por tipo con conteos cruzados dinámicos */}
        <div
          className="flex flex-wrap gap-1.5 mb-7"
          role="group"
          aria-label="Filtrar por tipo de documento"
        >
          {PUB_TYPES.map((t) => {
            const count = typeCounts[t] ?? 0;
            const globalHasType =
              t === 'Todas' || db.publications.some((p) => p.pubType === t);
            if (!globalHasType) return null;
            const active = pubType === t;
            return (
              <motion.button
                key={t}
                type="button"
                aria-pressed={active}
                whileTap={{ scale: 0.96 }}
                transition={TAP_TRANSITION}
                onClick={() => {
                  setPubType(t);
                  setPage(1);
                }}
                className={`relative px-3.5 py-2 min-h-[36px] text-xs font-semibold rounded-[3px] border transition-colors cursor-pointer tabular-nums ${
                  active
                    ? 'text-white border-[#0A2647]'
                    : count === 0
                      ? 'bg-[#FAFBFD] text-[#64748B] border-[#E0E3E8] opacity-65 hover:opacity-100'
                      : 'bg-[#F5F4EF] text-[#17202E] border-[#E0E3E8] hover:border-[#006EB6] hover:text-[#006EB6]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pubCategoryPill"
                    transition={SPRING_PILL}
                    className="absolute inset-0 bg-[#0A2647] rounded-[2px]"
                  />
                )}
                <span className="relative z-10">
                  {t} ({count})
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-8 items-start">
          {/* Sticky Editorial Filter Rail (sin select duplicado de Tipo de documento) */}
          <aside
            aria-label="Filtros de publicaciones"
            className="lg:sticky lg:top-24 border border-[#E0E3E8] bg-[#F5F4EF] p-5 rounded-[4px] space-y-4"
          >
            <div>
              <label
                htmlFor="pub-search"
                className="block text-[0.74rem] font-bold uppercase tracking-[0.08em] text-[#0A2647] mb-1.5"
              >
                Buscar
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#4B5768] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="pub-search"
                  name="q"
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Título, revista, autor…"
                  className="field-editorial w-full pl-9"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="pub-author"
                className="block text-[0.74rem] font-bold uppercase tracking-[0.08em] text-[#0A2647] mb-1.5"
              >
                Integrante
              </label>
              <select
                id="pub-author"
                name="author"
                value={authorSlug}
                onChange={(e) => {
                  setAuthorSlug(e.target.value);
                  setPage(1);
                }}
                className="field-editorial w-full"
              >
                <option value="Todos">Todos los integrantes</option>
                {db.teamMembers.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    {m.fullName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="pub-year"
                className="block text-[0.74rem] font-bold uppercase tracking-[0.08em] text-[#0A2647] mb-1.5"
              >
                Año
              </label>
              <select
                id="pub-year"
                name="year"
                value={year}
                onChange={(e) => {
                  setYear(e.target.value);
                  setPage(1);
                }}
                className="field-editorial w-full tabular-nums"
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              disabled={!hasActiveFilters}
              onClick={clearAllFilters}
              className="btn-editorial btn-editorial-subtle bg-white w-full justify-center disabled:opacity-45 disabled:pointer-events-none"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Limpiar filtros
            </button>
          </aside>

          {/* Results List */}
          <div ref={resultsTopRef} className="scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-2 border-b-[2px] border-b-[#0A2647] text-sm">
              <span className="font-semibold text-[#0A2647] tabular-nums" aria-live="polite">
                {filtered.length}{' '}
                {filtered.length === 1 ? 'registro encontrado' : 'registros encontrados'}
              </span>
              <span className="text-xs text-[#4B5768] tabular-nums">
                Página {safePage} de {totalPages}
              </span>
            </div>

            {/* Chips removibles de filtros activos */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-1.5 py-2.5 border-b border-[#E0E3E8]">
                <span className="text-xs font-semibold text-[#4B5768] mr-1">Activos:</span>
                {pubType !== 'Todas' && (
                  <button
                    type="button"
                    onClick={() => {
                      setPubType('Todas');
                      setPage(1);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-[#E8EFF7] text-[#0A2647] rounded-[3px] hover:bg-[#D5E4F4] cursor-pointer"
                  >
                    Tipo: {pubType}
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                )}
                {authorSlug !== 'Todos' && (
                  <button
                    type="button"
                    onClick={() => {
                      setAuthorSlug('Todos');
                      setPage(1);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-[#E8EFF7] text-[#0A2647] rounded-[3px] hover:bg-[#D5E4F4] cursor-pointer"
                  >
                    {activeAuthorName}
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                )}
                {year !== 'Todos' && (
                  <button
                    type="button"
                    onClick={() => {
                      setYear('Todos');
                      setPage(1);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-[#E8EFF7] text-[#0A2647] rounded-[3px] hover:bg-[#D5E4F4] cursor-pointer tabular-nums"
                  >
                    Año: {year}
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                )}
                {query.trim() && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setPage(1);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-[#E8EFF7] text-[#0A2647] rounded-[3px] hover:bg-[#D5E4F4] cursor-pointer"
                  >
                    «{query.trim()}»
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}

            {visiblePubs.length === 0 ? (
              <div className="p-8 text-center bg-[#F5F4EF] border border-[#E0E3E8] rounded-[4px] mt-4">
                <p className="text-sm text-[#4B5768] mb-3">
                  No se encontraron publicaciones con los criterios actuales.
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="btn-editorial btn-editorial-outline text-xs py-2"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Limpiar filtros
                  </button>
                )}
              </div>
            ) : (
              <div className="divide-y divide-[#E0E3E8]">
                {visiblePubs.map((pub, idx) => (
                  <motion.article
                    key={pub.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.24,
                      delay: Math.min(idx * 0.02, 0.14),
                      ease: EDITORIAL_EASE,
                    }}
                    className="py-5 pl-3 -ml-3 pr-2 transition-colors duration-150 border-l-2 border-l-transparent hover:border-l-[#006EB6] hover:bg-[#FAFBFD]"
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span
                        className={`px-2 py-0.5 text-[0.72rem] font-bold uppercase tracking-[0.06em] rounded-[2px] ${
                          pub.pubType === 'Tesis asociada'
                            ? 'bg-[#DCFCE7] text-[#166534]'
                            : pub.pubType === 'Artículo'
                              ? 'bg-[#E6F4F6] text-[#0B6079]'
                              : 'bg-[#E8EFF7] text-[#0A2647]'
                        }`}
                      >
                        {pub.pubType}
                      </span>
                      <span className="font-mono-tech text-xs font-semibold text-[#4B5768] tabular-nums">
                        {pub.yearLabel ?? pub.year}
                      </span>
                      {pub.awardNote && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[0.72rem] font-bold rounded-[2px] bg-[#F8F3ED] text-[#634C34] border border-[#D7C2A9]">
                          <Award className="w-3 h-3" aria-hidden="true" />
                          Distinción académica
                        </span>
                      )}
                    </div>

                    <h2 className="text-lg font-bold text-[#0A2647] leading-snug mb-1">
                      {pub.title}
                    </h2>
                    <p className="text-sm text-[#4B5768]">
                      {pub.authors} · <em className="text-[#334155]">{pub.venue}</em>
                    </p>
                    {pub.awardNote && (
                      <p className="text-xs text-[#634C34] mt-1 font-medium">{pub.awardNote}</p>
                    )}

                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      {sanitizeHref(pub.doiOrUrl) && (
                        <a
                          href={sanitizeHref(pub.doiOrUrl)!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-editorial btn-editorial-subtle bg-white"
                        >
                          DOI / Enlace
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {sanitizeHref(pub.pdfUrl) && (
                        <a
                          href={sanitizeHref(pub.pdfUrl)!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-editorial btn-editorial-subtle bg-white text-[#0B6079]"
                        >
                          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                          PDF
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => copyText(pub.apaCitation, 'Cita APA 7', `${pub.id}-apa`)}
                        className="btn-editorial btn-editorial-subtle"
                      >
                        {copiedKey === `${pub.id}-apa` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#3A9D58]" aria-hidden="true" />
                            APA 7 copiado
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            Copiar APA 7
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => copyText(pub.bibtex, 'BibTeX', `${pub.id}-bib`)}
                        className="btn-editorial btn-editorial-subtle"
                      >
                        {copiedKey === `${pub.id}-bib` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#3A9D58]" aria-hidden="true" />
                            BibTeX copiado
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            Copiar BibTeX
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        aria-expanded={openCitationId === pub.id}
                        onClick={() =>
                          setOpenCitationId((curr) => (curr === pub.id ? null : pub.id))
                        }
                        className="inline-flex items-center px-3 lg:px-2.5 py-2 lg:py-1.5 min-h-[40px] lg:min-h-[32px] text-xs font-semibold text-[#006EB6] hover:bg-[#E8EFF7] rounded-[3px] transition-colors cursor-pointer"
                      >
                        {openCitationId === pub.id ? 'Ocultar ficha' : 'Ver cita'}
                      </button>
                    </div>

                    <AnimatePresence>
                      {openCitationId === pub.id && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            transition: { duration: 0.18, ease: EDITORIAL_EASE },
                          }}
                          exit={{
                            opacity: 0,
                            y: -3,
                            transition: { duration: 0.12, ease: EXIT_EASE },
                          }}
                          className="mt-3 p-3.5 bg-[#FAFBFD] border border-[#E0E3E8] rounded-[3px] text-xs space-y-2"
                        >
                          <div>
                            <strong className="text-[#0A2647] block mb-0.5">
                              Referencia APA 7:
                            </strong>
                            <p className="text-[#334155] select-all">{pub.apaCitation}</p>
                          </div>
                          <div>
                            <strong className="text-[#0A2647] block mb-0.5">BibTeX:</strong>
                            <pre className="font-mono-tech text-[0.75rem] bg-white p-2 border border-[#E0E3E8] overflow-x-auto select-all">
                              {pub.bibtex}
                            </pre>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                ))}
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="mt-8 pt-4 border-t border-[#E0E3E8] flex items-center justify-between">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    scrollToResultsTop();
                  }}
                  className="btn-editorial btn-editorial-outline text-xs disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  Anterior
                </button>
                <span className="text-xs font-semibold text-[#4B5768] tabular-nums">
                  Página {safePage} de {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    scrollToResultsTop();
                  }}
                  className="btn-editorial btn-editorial-outline text-xs disabled:opacity-40"
                >
                  Siguiente
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
