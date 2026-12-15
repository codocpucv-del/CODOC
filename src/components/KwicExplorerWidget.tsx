import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Copy, Download, RotateCcw, Search, X } from 'lucide-react';
import { useCodoc } from '../context/CodocContext';
import { EXIT_EASE, SNAPPY_EASE, SPRING_PILL } from './MotionPrimitives';
import { escapeCsvCell } from '../utils/security';

interface KwicExplorerWidgetProps {
  pageSize?: number;
  toggleGroupId?: string;
  embedded?: boolean;
}

export const KwicExplorerWidget: React.FC<KwicExplorerWidgetProps> = ({
  pageSize = 12,
  toggleGroupId = 'kwicTypeToggle',
  embedded = false,
}) => {
  const { db, showToast } = useCodoc();
  const [query, setQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState('Todas');
  const [categoryFilter, setCategoryFilter] = useState('Todas');
  const [exampleMode, setExampleMode] = useState<'all' | 'examples' | 'anti'>('all');
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string>(db.kwicEntries[0]?.id ?? '');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const sources = useMemo(
    () => ['Todas', ...Array.from(new Set(db.kwicEntries.map((k) => k.sourcePlatform)))],
    [db.kwicEntries]
  );

  // Desacopla "Antiejemplo (no discursivo)" del selector de categoría funcional para evitar colisiones con el conmutador
  const categories = useMemo(
    () => [
      'Todas',
      ...Array.from(
        new Set(
          db.kwicEntries
            .filter((k) => !k.isAntiexample)
            .map((k) => k.functionalCategory)
        )
      ),
    ],
    [db.kwicEntries]
  );

  const quickUnits = useMemo(() => {
    const counts = new Map<string, number>();
    for (const k of db.kwicEntries) {
      const clean = k.interestUnit.replace(/^\*/, '');
      counts.set(clean, (counts.get(clean) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([unit]) => unit);
  }, [db.kwicEntries]);

  // Base sin exampleMode para conteos dinámicos reales en el conmutador
  const baseFiltered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return db.kwicEntries.filter((row) => {
      if (sourceFilter !== 'Todas' && row.sourcePlatform !== sourceFilter) return false;
      if (categoryFilter !== 'Todas' && !row.isAntiexample && row.functionalCategory !== categoryFilter) {
        return false;
      }
      if (categoryFilter !== 'Todas' && row.isAntiexample) return false;
      if (!q) return true;
      return (
        row.interestUnit.toLowerCase().includes(q) ||
        row.leftContext.toLowerCase().includes(q) ||
        row.rightContext.toLowerCase().includes(q) ||
        row.pragmaticFunction.toLowerCase().includes(q)
      );
    });
  }, [db.kwicEntries, query, sourceFilter, categoryFilter]);

  const modeCounts = useMemo(() => {
    const examples = baseFiltered.filter((r) => !r.isAntiexample).length;
    const anti = baseFiltered.filter((r) => r.isAntiexample).length;
    return { all: baseFiltered.length, examples, anti };
  }, [baseFiltered]);

  const filtered = useMemo(() => {
    if (exampleMode === 'examples') return baseFiltered.filter((r) => !r.isAntiexample);
    if (exampleMode === 'anti') return baseFiltered.filter((r) => r.isAntiexample);
    return baseFiltered;
  }, [baseFiltered, exampleMode]);

  const hasActiveFilters =
    query.trim() !== '' ||
    sourceFilter !== 'Todas' ||
    categoryFilter !== 'Todas' ||
    exampleMode !== 'all';

  const resetFilters = () => {
    setQuery('');
    setSourceFilter('Todas');
    setCategoryFilter('Todas');
    setExampleMode('all');
    setPage(1);
  };

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visibleRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  // Nunca hace fallback a db.kwicEntries[0] cuando filtered está vacío
  const activeEntry =
    filtered.length === 0
      ? null
      : (visibleRows.find((item) => item.id === selectedId) ?? visibleRows[0] ?? filtered[0] ?? null);

  const handleRowKeyDown = (e: React.KeyboardEvent<HTMLTableRowElement>, rowIdx: number) => {
    if (!visibleRows.length) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedId(visibleRows[rowIdx].id);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = (rowIdx + 1) % visibleRows.length;
      setSelectedId(visibleRows[nextIdx].id);
      const nextRow = e.currentTarget.parentElement?.children[nextIdx] as HTMLElement | undefined;
      nextRow?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIdx = (rowIdx - 1 + visibleRows.length) % visibleRows.length;
      setSelectedId(visibleRows[prevIdx].id);
      const prevRow = e.currentTarget.parentElement?.children[prevIdx] as HTMLElement | undefined;
      prevRow?.focus();
    }
  };

  const copyCitedExample = async () => {
    if (!activeEntry) return;
    const label = activeEntry.isAntiexample
      ? 'Antiejemplo (no discursivo)'
      : activeEntry.functionalCategory;
    const text = `«${activeEntry.leftContext} [${activeEntry.interestUnit}] ${activeEntry.rightContext}» (${activeEntry.sourcePlatform} · ${activeEntry.interactionType} — ${label}, Corpus CODOC PUCV).`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(activeEntry.id);
      window.setTimeout(() => setCopiedId((curr) => (curr === activeEntry.id ? null : curr)), 2000);
      showToast('Ejemplo citado copiado al portapapeles');
    } catch {
      showToast('No se pudo copiar automáticamente');
    }
  };

  const downloadCsvExcel = () => {
    if (filtered.length === 0) return;
    const headers = [
      'Fuente',
      'Intervencion',
      'Contexto_Izquierdo',
      'Unidad_de_Interes',
      'Contexto_Derecho',
      'Categoria_Funcional',
      'Posicion_Sintactica',
      'Funcion_Pragmatica',
      'Antiejemplo',
    ];
    const rows = filtered.map((r) =>
      [
        escapeCsvCell(r.sourcePlatform),
        escapeCsvCell(r.interactionType),
        escapeCsvCell(r.leftContext),
        escapeCsvCell(r.interestUnit),
        escapeCsvCell(r.rightContext),
        escapeCsvCell(r.functionalCategory),
        escapeCsvCell(r.syntacticPosition),
        escapeCsvCell(r.pragmaticFunction),
        r.isAntiexample ? 'SI' : 'NO',
      ].join(';')
    );
    const csvContent = '\uFEFF' + [headers.join(';'), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `codoc-kwic-muestra-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`CSV compatible con Excel descargado (${filtered.length} concordancias)`);
  };

  return (
    <div
      className={
        embedded
          ? 'bg-white overflow-hidden'
          : 'border border-[#E0E3E8] bg-white rounded-[4px] overflow-hidden shadow-[0_8px_28px_rgba(10,38,71,0.06)]'
      }
    >
      {/* Toolbar */}
      <div className="p-3.5 sm:p-4 bg-[#F5F4EF] border-b border-[#E0E3E8] flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 justify-between">
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap sm:items-center gap-2.5 flex-1">
          <div className="relative w-full sm:min-w-[230px] sm:flex-1 sm:max-w-sm">
            <Search
              className="w-4 h-4 text-[#4B5768] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              aria-label="Buscar unidad de interés o contexto"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Buscar unidad de interés o contexto…"
              className="field-editorial w-full pl-9 pr-8"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setPage(1);
                }}
                aria-label="Limpiar búsqueda"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-[2px] text-[#4B5768] hover:text-[#0A2647] hover:bg-[#E8EFF7] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <select
            aria-label="Filtrar por fuente"
            value={sourceFilter}
            onChange={(e) => {
              setSourceFilter(e.target.value);
              setPage(1);
            }}
            className="field-editorial w-full sm:w-auto"
          >
            {sources.map((s) => (
              <option key={s} value={s}>
                Fuente: {s}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar por categoría funcional"
            value={categoryFilter}
            onChange={(e) => {
              const val = e.target.value;
              setCategoryFilter(val);
              if (val !== 'Todas' && exampleMode === 'anti') {
                setExampleMode('all');
              }
              setPage(1);
            }}
            className="field-editorial w-full sm:w-auto"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                Categoría: {c}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-semibold text-[#0A2647] bg-white border border-[#CBD5E1] hover:border-[#006EB6] hover:text-[#006EB6] rounded-[3px] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Limpiar
            </button>
          )}
        </div>

        <button
          type="button"
          disabled={filtered.length === 0}
          onClick={downloadCsvExcel}
          className="btn-editorial btn-editorial-outline text-xs py-2.5 w-full sm:w-auto justify-center tabular-nums disabled:opacity-45 disabled:pointer-events-none"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          Exportar CSV ({filtered.length})
        </button>
      </div>

      {/* Quick-filter chips + Animated Examples/Anti-examples segmented control */}
      <div className="px-4 py-2.5 bg-[#FCFBF9] border-b border-[#E0E3E8] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Unidades frecuentes">
          <span className="text-[0.72rem] font-bold uppercase tracking-[0.06em] text-[#4B5768] mr-1">
            Unidades:
          </span>
          <button
            type="button"
            aria-pressed={query === ''}
            onClick={() => {
              setQuery('');
              setPage(1);
            }}
            className={`px-3 sm:px-2.5 py-1.5 min-h-[38px] lg:min-h-[32px] rounded-[2px] font-mono-tech text-xs border transition-colors cursor-pointer ${
              query === ''
                ? 'bg-[#0A2647] text-white border-[#0A2647]'
                : 'bg-white text-[#0A2647] border-[#E0E3E8] hover:border-[#0B6079]'
            }`}
          >
            Todas
          </button>
          {quickUnits.map((u) => {
            const pressed = query.toLowerCase() === u.toLowerCase();
            return (
              <button
                key={u}
                type="button"
                aria-pressed={pressed}
                onClick={() => {
                  setQuery(u);
                  setPage(1);
                }}
                className={`px-3 sm:px-2.5 py-1.5 min-h-[38px] lg:min-h-[32px] rounded-[2px] font-mono-tech text-xs border transition-colors cursor-pointer ${
                  pressed
                    ? 'bg-[#0B6079] text-white border-[#0B6079]'
                    : 'bg-white text-[#0A2647] border-[#E0E3E8] hover:border-[#0B6079]'
                }`}
              >
                {u}
              </button>
            );
          })}
        </div>

        <div
          className="inline-flex bg-[#EEF2F6] p-0.5 rounded-[3px] border border-[#E0E3E8]"
          role="group"
          aria-label="Filtrar por tipo de ejemplo"
        >
          {(
            [
              ['all', `Todos (${modeCounts.all})`],
              ['examples', `Ejemplos (${modeCounts.examples})`],
              ['anti', `Antiejemplos (${modeCounts.anti})`],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              aria-pressed={exampleMode === mode}
              onClick={() => {
                setExampleMode(mode);
                if (mode === 'anti' && categoryFilter !== 'Todas') {
                  setCategoryFilter('Todas');
                }
                setPage(1);
              }}
              className={`relative px-2.5 py-1.5 min-h-[38px] lg:min-h-[32px] text-xs font-semibold rounded-[2px] transition-colors cursor-pointer tabular-nums ${
                exampleMode === mode ? 'text-white' : 'text-[#4B5768] hover:text-[#0A2647]'
              }`}
            >
              {exampleMode === mode && (
                <motion.span
                  layoutId={toggleGroupId}
                  transition={SPRING_PILL}
                  className={`absolute inset-0 rounded-[2px] ${
                    mode === 'anti' ? 'bg-[#A81916]' : 'bg-[#0A2647]'
                  }`}
                />
              )}
              <span className="relative z-10">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Split Table + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_0.85fr]">
        <div className="lg:border-r border-[#E0E3E8] flex flex-col justify-between">
          {/* Vista móvil (<768px): fichas KWIC apiladas y táctiles sin scroll horizontal incómodo */}
          <div className="md:hidden divide-y divide-[#E0E3E8]" role="list" aria-label="Concordancias KWIC">
            {visibleRows.length === 0 ? (
              <div className="py-10 px-4 text-center text-sm text-[#4B5768]">
                <p className="mb-3">
                  No hay concordancias que coincidan con los filtros seleccionados.
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="btn-editorial btn-editorial-outline text-xs py-2"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Restablecer filtros
                  </button>
                )}
              </div>
            ) : (
              visibleRows.map((row) => {
                const isSelected = activeEntry?.id === row.id;
                return (
                  <button
                    key={row.id}
                    type="button"
                    role="listitem"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(row.id)}
                    className={`w-full text-left p-4 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#E6F4F6] border-l-[3px] border-l-[#0B6079]'
                        : 'bg-white hover:bg-[#F5F4EF]/60'
                    }`}
                  >
                    <p className="font-mono-tech text-[0.82rem] leading-relaxed text-[#17202E]">
                      <span className="text-[#4B5768]">{row.leftContext}</span>{' '}
                      <span
                        className={`inline-block px-2 py-0.5 rounded-[2px] font-semibold text-white mx-0.5 ${
                          row.isAntiexample
                            ? 'bg-[#A81916]'
                            : isSelected
                              ? 'bg-[#0A2647]'
                              : 'bg-[#0B6079]'
                        }`}
                      >
                        {row.interestUnit}
                      </span>{' '}
                      <span>{row.rightContext}</span>
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 mt-2 text-[11px] text-[#4B5768]">
                      <span>
                        {row.sourcePlatform} · {row.interactionType}
                      </span>
                      <span className="font-semibold text-[#0B6079]">
                        {isSelected ? 'Seleccionada ↓' : 'Ver análisis'}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Vista tablet y escritorio (>=768px): tabla KWIC canónica sin cambios */}
          <div className="hidden md:block overflow-x-auto">
          <table
            className="w-full border-collapse font-mono-tech text-[0.82rem]"
            aria-label="Tabla interactiva de concordancias KWIC"
          >
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E0E3E8] font-sans text-[0.72rem] uppercase tracking-[0.06em] text-[#4B5768]">
                <th scope="col" className="py-2.5 px-3 text-right">
                  Contexto izquierdo
                </th>
                <th scope="col" className="py-2.5 px-3 text-center">
                  Unidad de interés
                </th>
                <th scope="col" className="py-2.5 px-3 text-left">
                  Contexto derecho
                </th>
                <th scope="col" className="py-2.5 px-3 text-left">
                  Fuente
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="py-10 px-4 text-center font-sans text-sm text-[#4B5768]"
                  >
                    <p className="mb-3">
                      No hay concordancias que coincidan con los filtros seleccionados.
                    </p>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="btn-editorial btn-editorial-outline text-xs py-2"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        Restablecer filtros
                      </button>
                    )}
                  </td>
                </tr>
              ) : (
                visibleRows.map((row, rowIdx) => {
                  const isSelected = activeEntry?.id === row.id;
                  return (
                    <tr
                      key={row.id}
                      tabIndex={0}
                      aria-selected={isSelected}
                      onClick={() => setSelectedId(row.id)}
                      onKeyDown={(e) => handleRowKeyDown(e, rowIdx)}
                      className={`border-b border-[#E0E3E8] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#006EB6] ${
                        isSelected ? 'bg-[#E6F4F6]' : 'hover:bg-[#F1F6FB]'
                      }`}
                    >
                      <td className="py-3 px-3 text-right text-[#4B5768] w-[34%]">
                        {row.leftContext}
                      </td>
                      <td className="py-3 px-2 text-center whitespace-nowrap">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-[2px] font-semibold text-white transition-transform duration-150 ${
                            row.isAntiexample
                              ? 'bg-[#A81916]'
                              : isSelected
                                ? 'bg-[#0A2647] scale-105'
                                : 'bg-[#0B6079]'
                          }`}
                        >
                          {row.interestUnit}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-left text-[#17202E] w-[38%]">
                        {row.rightContext}
                      </td>
                      <td className="py-3 px-3 text-left font-sans text-xs text-[#4B5768] whitespace-nowrap">
                        {row.sourcePlatform} · {row.interactionType}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
          </div>

          <div className="px-4 py-2.5 bg-[#FAFBFD] border-t border-[#E0E3E8] flex items-center justify-between text-xs text-[#4B5768]">
            <span className="tabular-nums" aria-live="polite">
              Mostrando {visibleRows.length} de {filtered.length} concordancias
            </span>
            {totalPages > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="min-w-[38px] min-h-[38px] lg:min-w-[32px] lg:min-h-[32px] inline-flex items-center justify-center border border-[#8A96A8] rounded-[3px] bg-white text-[#0A2647] hover:border-[#006EB6] disabled:opacity-40 cursor-pointer"
                  aria-label="Página anterior"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="tabular-nums px-1.5 font-semibold text-[#0A2647]">
                  {safePage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="min-w-[38px] min-h-[38px] lg:min-w-[32px] lg:min-h-[32px] inline-flex items-center justify-center border border-[#8A96A8] rounded-[3px] bg-white text-[#0A2647] hover:border-[#006EB6] disabled:opacity-40 cursor-pointer"
                  aria-label="Página siguiente"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Animated Inspector — autosuficiente y sincronizado con aria-live */}
        <div
          className="p-5 bg-[#FAFBFD] border-t lg:border-t-0 border-[#E0E3E8]"
          aria-live="polite"
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="inline-block px-2 py-0.5 text-[0.72rem] font-bold uppercase tracking-[0.08em] rounded-[2px] bg-[#E6F4F6] text-[#0B6079]">
              Inspector lingüístico
            </span>
            {activeEntry && (
              <button
                type="button"
                onClick={copyCitedExample}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[38px] lg:min-h-[32px] text-xs font-semibold text-[#006EB6] hover:bg-[#E8EFF7] rounded-[3px] transition-colors cursor-pointer"
              >
                {copiedId === activeEntry.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#3A9D58]" aria-hidden="true" />
                    <span className="text-[#166534]">Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copiar ejemplo
                  </>
                )}
              </button>
            )}
          </div>

          <AnimatePresence mode="wait">
            {activeEntry ? (
              <motion.div
                key={activeEntry.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.15, ease: SNAPPY_EASE },
                }}
                exit={{
                  opacity: 0,
                  y: -3,
                  transition: { duration: 0.08, ease: EXIT_EASE },
                }}
              >
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <h3 className="font-mono-tech text-xl font-bold text-[#0A2647]">
                    «{activeEntry.interestUnit}»
                  </h3>
                  <span className="font-mono-tech px-2 py-0.5 text-[0.72rem] font-semibold rounded-[2px] bg-[#E8EFF7] text-[#0A2647]">
                    {activeEntry.corpusCode}
                  </span>
                  {activeEntry.isAntiexample && (
                    <span className="px-2 py-0.5 text-[0.72rem] font-bold uppercase rounded-[2px] bg-[#FEF2F2] text-[#A81916] border border-[#FECACA]">
                      Antiejemplo
                    </span>
                  )}
                </div>

                {/* Enunciado ensamblado completo para autosuficiencia del panel */}
                <p className="font-mono-tech text-xs leading-relaxed p-3 mb-3 bg-white border border-[#E0E3E8] rounded-[3px] text-[#17202E]">
                  «{activeEntry.leftContext}{' '}
                  <strong
                    className={`px-1.5 py-0.5 rounded-[2px] text-white ${
                      activeEntry.isAntiexample ? 'bg-[#A81916]' : 'bg-[#0B6079]'
                    }`}
                  >
                    {activeEntry.interestUnit}
                  </strong>{' '}
                  {activeEntry.rightContext}»
                </p>

                <dl className="divide-y divide-[#E0E3E8] text-sm">
                  <div className="py-2.5">
                    <dt className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-[#4B5768]">
                      Categoría funcional
                    </dt>
                    <dd className="text-[#0A2647] font-medium mt-0.5">
                      {activeEntry.functionalCategory}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-[#4B5768]">
                      Fuente y tipo de intervención
                    </dt>
                    <dd className="text-[#0A2647] mt-0.5">
                      {activeEntry.sourcePlatform} — {activeEntry.interactionType}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-[#4B5768]">
                      Posición sintáctica
                    </dt>
                    <dd className="text-[#0A2647] mt-0.5">{activeEntry.syntacticPosition}</dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-[#4B5768]">
                      Función pragmático-discursiva
                    </dt>
                    <dd className="text-[#0A2647] mt-0.5">{activeEntry.pragmaticFunction}</dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-[#4B5768]">
                      Observación / Fijación
                    </dt>
                    <dd className="text-[#4B5768] mt-0.5">{activeEntry.fixationNote}</dd>
                  </div>
                </dl>
              </motion.div>
            ) : (
              <motion.div
                key="kwic-empty-inspector"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-8 px-4 text-center bg-white border border-[#E0E3E8] rounded-[3px]"
              >
                <p className="text-sm text-[#4B5768] mb-3">
                  Sin concordancia seleccionada para los filtros actuales.
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="btn-editorial btn-editorial-subtle text-xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Limpiar filtros
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
