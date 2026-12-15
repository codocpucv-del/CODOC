import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookmarkCheck, Slash } from 'lucide-react';
import { useCodoc } from '../context/CodocContext';
import { Reveal } from '../components/MotionPrimitives';

export const LinesPage: React.FC = () => {
  const { db } = useCodoc();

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
            <li aria-current="page">Líneas de investigación</li>
          </ol>
        </nav>

        <Reveal immediate>
          <h1 className="text-[clamp(1.9rem,3vw,2.6rem)] font-bold text-[#0A2647] mb-3">
            Líneas de investigación
          </h1>
          <p className="text-[1.03rem] text-[#4B5768] max-w-[70ch] mb-9">
            Ejes oficiales del grupo CODOC con{' '}
            <strong className="text-[#0B6079]">ejemplos discursivos</strong> y{' '}
            <strong className="text-[#A81916]">antiejemplos</strong> para distinguir usos gramaticales literales. Las líneas personales de cada integrante se detallan en su perfil de{' '}
            <Link to="/equipo" className="text-[#006EB6] font-medium hover:underline">
              Equipo
            </Link>
            .
          </p>
        </Reveal>

        <div className="space-y-8">
          {db.researchLines.map((line) => (
            <Reveal key={line.id}>
              <article className="border border-[#E0E3E8] border-t-[3px] border-t-[#0A2647] bg-white p-6 sm:p-8 rounded-[4px]">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <h2 className="text-2xl font-bold text-[#0A2647] leading-snug">
                    {line.title}
                  </h2>
                  <span className="inline-block px-2.5 py-0.5 text-[0.72rem] font-bold uppercase tracking-[0.07em] rounded-[2px] bg-[#E6F4F6] text-[#0B6079]">
                    {line.tag}
                  </span>
                </div>
                <p className="text-base text-[#4B5768] max-w-[74ch] mb-7">
                  {line.description}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Ejemplos discursivos — unificados en Teal de Corpus (#0B6079) */}
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.06em] text-[#0B6079] mb-3 flex items-center gap-2">
                      <BookmarkCheck className="w-4 h-4 text-[#0B6079]" aria-hidden="true" />
                      Ejemplos (uso discursivo)
                    </h3>
                    <div className="space-y-3">
                      {line.examples.map((ex, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-[3px] bg-[#E6F4F6]/65 border border-[#BCE1EA]"
                        >
                          <p className="font-mono-tech text-sm font-semibold text-[#0A2647] leading-relaxed">
                            {ex.quote}
                          </p>
                          <p className="text-sm text-[#334155] mt-1.5">{ex.explanation}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Antiejemplos no discursivos — Carmesí Rúbrica (#A81916) */}
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.06em] text-[#991B1B] mb-3 flex items-center gap-2">
                      <Slash className="w-4 h-4 text-[#A81916]" aria-hidden="true" />
                      Antiejemplos (uso no discursivo)
                    </h3>
                    <div className="space-y-3">
                      {line.antiexamples.map((anti, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-[3px] bg-[#FEF2F2] border border-[#FECACA]"
                        >
                          <p className="font-mono-tech text-sm font-semibold text-[#991B1B] leading-relaxed">
                            {anti.quote}
                          </p>
                          <p className="text-sm text-[#4B5768] mt-1.5">{anti.explanation}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 p-6 bg-[#F5F4EF] border border-[#E0E3E8] rounded-[4px] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#334155]">
              ¿Quieres explorar más ejemplos reales y antiejemplos anotados del corpus digital?
            </p>
            <Link to="/corpus" className="btn-editorial btn-editorial-teal shrink-0">
              Ir al Explorador KWIC
              <ArrowRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
