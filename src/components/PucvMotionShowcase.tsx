import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Database, Terminal } from 'lucide-react';
import { useCodoc } from '../context/CodocContext';
import { EDITORIAL_EASE, EXIT_EASE } from './MotionPrimitives';
import { KwicExplorerWidget } from './KwicExplorerWidget';

const LINGUISTIC_FUNCTIONS = [
  { word: 'discursiva', textClass: 'text-[#0B6079]', ruleClass: 'bg-[#A81916]' },
  { word: 'pragmática', textClass: 'text-[#006EB6]', ruleClass: 'bg-[#0B6079]' },
  { word: 'argumentativa', textClass: 'text-[#A81916]', ruleClass: 'bg-[#0A2647]' },
  { word: 'interactiva', textClass: 'text-[#1F5B8E]', ruleClass: 'bg-[#B4926B]' },
] as const;

/**
 * Reservado como componente vacío por compatibilidad de exportación:
 * la apertura editorial del Laboratorio KWIC vive integrada en PucvRibbonExpandStage.
 */
export const KineticScrollHeadline: React.FC = () => null;

/**
 * Escenario Editorial del Laboratorio KWIC en Portada:
 * - Retícula arquitectónica limpia sobre lienzo blanco.
 * - Rotador lingüístico en el titular ("discursiva / pragmática / argumentativa / interactiva")
 *   con rodillo vertical suave y subrayado adaptable al ancho de cada palabra (pausable en hover).
 * - Barra de instrumento en Marino Nocturno (#071A33) con códigos y conteos reales.
 * - Explorador KWIC a ancho completo inmediato.
 */
export const PucvRibbonExpandStage: React.FC = () => {
  const { db } = useCodoc();
  const prefersReduced = useReducedMotion();
  const [wordIdx, setWordIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || paused) return;
    const timer = window.setInterval(() => {
      setWordIdx((prev) => (prev + 1) % LINGUISTIC_FUNCTIONS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [prefersReduced, paused]);

  const currentTerm = LINGUISTIC_FUNCTIONS[prefersReduced ? 0 : wordIdx];

  const stats = useMemo(() => {
    const total = db.kwicEntries.length;
    const anti = db.kwicEntries.filter((e) => e.isAntiexample).length;
    const examples = total - anti;
    const codes = Array.from(new Set(db.kwicEntries.map((e) => e.corpusCode)));
    return { total, examples, anti, codes };
  }, [db.kwicEntries]);

  return (
    <section
      id="explorador-kwic-portada"
      className="relative bg-white bg-editorial-grid border-b border-[#E0E3E8] py-12 sm:py-16 lg:py-20 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent"
      />

      <div className="codoc-container relative z-10">
        {/* Cabecera editorial con rotador lingüístico */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-9">
          <div className="lg:col-span-7">
            <motion.h2
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="text-[clamp(1.85rem,3.3vw,2.85rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0A2647]"
            >
              Forma, contexto y función{' '}
              <span className="inline-flex align-bottom overflow-hidden pb-1.5 -mb-1.5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={currentTerm.word}
                    initial={prefersReduced ? { opacity: 1 } : { y: '95%', opacity: 0 }}
                    animate={{
                      y: '0%',
                      opacity: 1,
                      transition: { duration: 0.42, ease: EDITORIAL_EASE },
                    }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : {
                            y: '-95%',
                            opacity: 0,
                            transition: { duration: 0.24, ease: EXIT_EASE },
                          }
                    }
                    className={`relative inline-block ${currentTerm.textClass}`}
                  >
                    {currentTerm.word}
                    <motion.span
                      aria-hidden="true"
                      initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                      animate={{
                        scaleX: 1,
                        transition: { duration: 0.48, delay: 0.08, ease: EDITORIAL_EASE },
                      }}
                      className={`absolute left-0 right-0 -bottom-1 h-[3px] origin-left ${currentTerm.ruleClass}`}
                    />
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h2>

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.46, delay: 0.06, ease: EDITORIAL_EASE }}
              className="text-base text-[#4B5768] mt-3.5 max-w-[66ch] leading-relaxed"
            >
              Explora en vivo muestras anonimizadas de español digital que articulan{' '}
              <strong className="text-[#0A2647]">lingüística de corpus</strong> y{' '}
              <strong className="text-[#0B6079]">lingüística informatizada</strong> para investigación y aula.
            </motion.p>
          </div>

          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.46, delay: 0.12, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 flex flex-col sm:flex-row flex-wrap lg:justify-end items-stretch sm:items-center gap-3"
          >
            <Link to="/corpus" className="btn-editorial btn-editorial-primary text-sm justify-center">
              <Database className="w-4 h-4" aria-hidden="true" />
              Ver fichas de corpus
              <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
            </Link>
            <Link to="/contacto" className="btn-editorial btn-editorial-outline text-sm justify-center">
              Solicitar corpus completo
            </Link>
          </motion.div>
        </div>

        {/* Ventana del Instrumento KWIC */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 22, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.52, ease: EDITORIAL_EASE }}
          className="rounded-[4px] overflow-hidden border border-[#CBD5E1] shadow-[0_20px_50px_rgba(10,38,71,0.10)] bg-white"
        >
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
            className="h-[3px] w-full origin-left bg-gradient-to-r from-[#0A2647] via-[#0B6079] to-[#A81916]"
          />

          {/* Barra superior de instrumento lingüístico con códigos y conteos reales */}
          <div className="bg-[#071A33] text-white px-4 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 border-b border-[#0A2647]">
            <div className="inline-flex items-center gap-2.5">
              <Terminal className="w-3.5 h-3.5 text-[#78BDEC]" aria-hidden="true" />
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.08em] text-white">
                Laboratorio KWIC · CODOC
              </span>
              <span aria-hidden="true" className="hidden sm:inline-block h-3.5 w-px bg-white/20" />
              <div className="hidden sm:inline-flex items-center gap-1.5">
                {stats.codes.map((code) => (
                  <span
                    key={code}
                    className="font-mono-tech px-2 py-0.5 text-[0.72rem] font-semibold bg-white/10 text-[#E2E8F0] rounded-[2px]"
                  >
                    {code}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs tabular-nums">
              <span className="text-[#CBD5E1]">
                Muestra: <strong className="text-white">{stats.total}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#A7D9E6]">
                <span aria-hidden="true" className="w-2 h-2 rounded-[1px] bg-[#0B6079] ring-1 ring-[#62B6CD]" />
                {stats.examples} ejemplos
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#F2B1AF]">
                <span aria-hidden="true" className="w-2 h-2 rounded-[1px] bg-[#A81916] ring-1 ring-[#E06D6A]" />
                {stats.anti} antiejemplos
              </span>
            </div>
          </div>

          <KwicExplorerWidget pageSize={6} toggleGroupId="homeKwicToggle" embedded />
        </motion.div>
      </div>
    </section>
  );
};
