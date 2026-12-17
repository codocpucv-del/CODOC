import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { useCodoc } from '../context/CodocContext';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { KwicExplorerWidget } from '../components/KwicExplorerWidget';

export const CorpusKwicPage: React.FC = () => {
  const { db } = useCodoc();

  return (
    <PageTransition>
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
              <li aria-current="page">Corpus y concordancias KWIC</li>
            </ol>
          </nav>

          <Reveal immediate>
            <h1 className="text-[clamp(1.9rem,3vw,2.6rem)] font-bold text-[#0A2647] mb-3">
              Corpus y explorador KWIC
            </h1>
            <p className="text-[1.03rem] text-[#4B5768] max-w-[74ch] mb-8">
              Muestras anonimizadas de español digital con ejemplos y{' '}
              <strong className="text-[#A81916]">antiejemplos</strong> pensadas para investigación y talleres desde enseñanza media (3.° y 4.° medio) hasta postgrado.
            </p>
          </Reveal>

          {/* Fichas de Corpus */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {db.corpora.map((corp, idx) => (
              <Reveal key={corp.id} delay={idx * 0.06}>
                <article className="border border-[#E0E3E8] border-t-[3px] border-t-[#0B6079] bg-white p-6 rounded-[4px] h-full flex flex-col justify-between gap-4 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(10,38,71,0.06)]">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h2 className="text-xl font-bold text-[#0A2647]">{corp.name}</h2>
                      <span className="inline-block px-3 py-0.5 text-xs font-semibold tracking-[0.04em] rounded-full bg-[#E6F4F6] text-[#0B6079]">
                        {corp.code}
                      </span>
                    </div>
                    <p className="text-sm text-[#334155] leading-relaxed">{corp.description}</p>
                  </div>
                  <div className="p-3.5 bg-[#F5F4EF] border border-[#E0E3E8] rounded-[3px] text-xs text-[#4B5768] flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#0B6079] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{corp.ethicalNote}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Laboratorio KWIC Interactivo */}
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
              <div>
                <h2 className="text-[1.45rem] font-bold text-[#0A2647]">
                  Explorador por unidad de interés
                </h2>
                <p className="text-xs text-[#4B5768] mt-0.5">
                  Usa clic o las flechas del teclado (
                  <kbd className="px-1 border border-[#CBD5E1] rounded bg-[#F8FAFC]">↑</kbd>{' '}
                  <kbd className="px-1 border border-[#CBD5E1] rounded bg-[#F8FAFC]">↓</kbd>) para recorrer cada concordancia.
                </p>
              </div>
              <Link to="/contacto" className="btn-editorial btn-editorial-outline text-xs py-2">
                Solicitar corpus completo
                <ArrowRight className="w-3.5 h-3.5 arrow-nudge" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-1">
            <KwicExplorerWidget pageSize={12} toggleGroupId="corpusKwicToggle" />
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
